from langflow.custom import CustomComponent
from langflow.inputs import HandleInput, StrInput, BoolInput, ListInput
from langflow.outputs import DataOutput
from langflow.schema import Data
from typing import List, Dict, Any
import asyncio
import hashlib

class DataIngestionOrchestrator(CustomComponent):
    display_name = "Data Ingestion Orchestrator"
    description = "Orchestrate data ingestion from multiple sources"
    icon = "cpu"
    
    inputs = [
        HandleInput(
            name="twelve_labs_data",
            display_name="Twelve Labs Data",
            input_types=["Data"],
            is_list=True
        ),
        HandleInput(
            name="firecrawl_data",
            display_name="Firecrawl Data",
            input_types=["Data"],
            is_list=True
        ),
        HandleInput(
            name="pdf_data",
            display_name="PDF Data",
            input_types=["Data"],
            is_list=True
        ),
        StrInput(
            name="ingestion_strategy",
            display_name="Ingestion Strategy",
            value="parallel",
            info="parallel or sequential processing"
        ),
        BoolInput(
            name="deduplicate",
            display_name="Deduplicate Content",
            value=True
        ),
        BoolInput(
            name="quality_filter",
            display_name="Apply Quality Filter",
            value=True,
            info="Filter out low-quality content"
        ),
        ListInput(
            name="priority_sources",
            display_name="Priority Sources",
            value=["nfpa.org", "nec.org", "official"],
            info="Sources to prioritize during processing"
        )
    ]
    
    outputs = [
        DataOutput(
            name="processed_data",
            display_name="Processed Data",
            method="orchestrate_ingestion"
        )
    ]
    
    def orchestrate_ingestion(self) -> List[Data]:
        """Orchestrate data ingestion from all sources"""
        all_data = []
        
        # Collect data from all sources
        if self.twelve_labs_data:
            all_data.extend(self.twelve_labs_data)
        if self.firecrawl_data:
            all_data.extend(self.firecrawl_data)
        if self.pdf_data:
            all_data.extend(self.pdf_data)
        
        # Process the data
        processed_data = self._process_data(all_data)
        
        # Apply quality filtering
        if self.quality_filter:
            processed_data = self._apply_quality_filter(processed_data)
        
        # Deduplicate if requested
        if self.deduplicate:
            processed_data = self._deduplicate_content(processed_data)
        
        # Prioritize content from trusted sources
        processed_data = self._prioritize_sources(processed_data)
        
        # Add processing metadata
        for data in processed_data:
            data.metadata.update({
                "processed_by": "DataIngestionOrchestrator",
                "processing_strategy": self.ingestion_strategy,
                "quality_filtered": self.quality_filter,
                "deduplicated": self.deduplicate
            })
        
        return processed_data
    
    def _process_data(self, data_list: List[Data]) -> List[Data]:
        """Process and standardize data from all sources"""
        processed = []
        
        for data in data_list:
            # Ensure all data has required metadata fields
            if not hasattr(data, 'metadata'):
                data.metadata = {}
            
            # Standardize content categories
            content_type = data.metadata.get('type', 'unknown')
            if content_type in ['video_transcript', 'video_visual', 'video_topics']:
                data.metadata['content_category'] = 'electrical_training_video'
            elif content_type in ['forum_qa', 'web_content']:
                data.metadata['content_category'] = 'electrical_community'
            elif content_type in ['pdf_content', 'pdf_table', 'pdf_diagram']:
                data.metadata['content_category'] = 'electrical_documentation'
            else:
                data.metadata['content_category'] = 'electrical_general'
            
            # Add content hash for deduplication
            content_hash = hashlib.md5(data.text.encode()).hexdigest()
            data.metadata['content_hash'] = content_hash
            
            # Estimate content quality score
            quality_score = self._calculate_quality_score(data)
            data.metadata['quality_score'] = quality_score
            
            processed.append(data)
        
        return processed
    
    def _calculate_quality_score(self, data: Data) -> float:
        """Calculate a quality score for the content"""
        score = 0.5  # Base score
        
        # Length factor (prefer substantial content)
        text_length = len(data.text)
        if text_length > 100:
            score += 0.1
        if text_length > 500:
            score += 0.1
        if text_length > 1000:
            score += 0.1
        
        # Source credibility
        source = data.metadata.get('source', '').lower()
        if any(trusted in source for trusted in ['nfpa.org', 'nec.org', 'ieee.org', 'osha.gov']):
            score += 0.3
        elif any(good in source for good in ['edu', 'gov', 'official']):
            score += 0.2
        
        # Content type bonuses
        content_type = data.metadata.get('type', '')
        if content_type == 'forum_qa':
            votes = data.metadata.get('votes', 0)
            if votes > 5:
                score += 0.1
            if votes > 10:
                score += 0.1
        
        # Electrical relevance keywords
        electrical_keywords = [
            'nec', 'electrical code', 'wiring', 'circuit', 'voltage', 'amperage',
            'grounding', 'gfci', 'afci', 'conduit', 'electrical safety', 'panel',
            'breaker', 'electrical installation', 'electrical inspection'
        ]
        
        text_lower = data.text.lower()
        keyword_matches = sum(1 for keyword in electrical_keywords if keyword in text_lower)
        score += min(keyword_matches * 0.05, 0.2)  # Max 0.2 bonus for keywords
        
        return min(score, 1.0)  # Cap at 1.0
    
    def _apply_quality_filter(self, data_list: List[Data]) -> List[Data]:
        """Filter out low-quality content"""
        quality_threshold = 0.4
        
        filtered = []
        for data in data_list:
            quality_score = data.metadata.get('quality_score', 0.5)
            
            # Always keep high-priority sources regardless of quality score
            source = data.metadata.get('source', '').lower()
            is_priority = any(priority in source for priority in self.priority_sources)
            
            if quality_score >= quality_threshold or is_priority:
                filtered.append(data)
        
        return filtered
    
    def _deduplicate_content(self, data_list: List[Data]) -> List[Data]:
        """Remove duplicate content based on content hash and similarity"""
        seen_hashes = set()
        deduplicated = []
        
        # Sort by quality score (highest first) to keep best version of duplicates
        sorted_data = sorted(data_list, key=lambda x: x.metadata.get('quality_score', 0), reverse=True)
        
        for data in sorted_data:
            content_hash = data.metadata.get('content_hash')
            
            if content_hash not in seen_hashes:
                seen_hashes.add(content_hash)
                deduplicated.append(data)
        
        return deduplicated
    
    def _prioritize_sources(self, data_list: List[Data]) -> List[Data]:
        """Sort data by source priority and quality"""
        def priority_score(data: Data) -> float:
            source = data.metadata.get('source', '').lower()
            quality = data.metadata.get('quality_score', 0.5)
            
            # Base priority on source
            priority = 0.5
            for i, priority_source in enumerate(self.priority_sources):
                if priority_source.lower() in source:
                    priority = 1.0 - (i * 0.1)  # First priority source gets 1.0, second gets 0.9, etc.
                    break
            
            # Combine priority and quality
            return (priority * 0.6) + (quality * 0.4)
        
        return sorted(data_list, key=priority_score, reverse=True)

