from langflow.custom import CustomComponent
from langflow.inputs import StrInput, HandleInput, BoolInput, ListInput
from langflow.outputs import StrOutput, DataOutput
from langflow.schema import Data
from typing import List, Dict, Any
import json

class MCPDataIngestionTool(CustomComponent):
    display_name = "MCP Data Ingestion Tool"
    description = "MCP-compatible tool for ingesting electrical content from multiple sources"
    icon = "database"
    
    inputs = [
        StrInput(
            name="tool_request",
            display_name="Tool Request",
            info="JSON request from MCP client with parameters"
        ),
        HandleInput(
            name="twelve_labs_component",
            display_name="Twelve Labs Component",
            input_types=["Data"],
            is_list=True
        ),
        HandleInput(
            name="firecrawl_component", 
            display_name="Firecrawl Component",
            input_types=["Data"],
            is_list=True
        ),
        HandleInput(
            name="pdf_processor_component",
            display_name="PDF Processor Component", 
            input_types=["Data"],
            is_list=True
        ),
        BoolInput(
            name="enable_quality_filtering",
            display_name="Enable Quality Filtering",
            value=True
        ),
        BoolInput(
            name="enable_deduplication",
            display_name="Enable Deduplication", 
            value=True
        ),
        ListInput(
            name="priority_sources",
            display_name="Priority Sources",
            value=["nfpa.org", "nec.org", "ieee.org"],
            info="High-priority sources for electrical content"
        )
    ]
    
    outputs = [
        StrOutput(
            name="tool_response",
            display_name="Tool Response",
            method="process_ingestion_request"
        ),
        DataOutput(
            name="processed_data",
            display_name="Processed Data",
            method="get_processed_data"
        )
    ]
    
    def process_ingestion_request(self) -> str:
        """Process MCP tool request for data ingestion"""
        
        try:
            # Parse the tool request
            if self.tool_request:
                request_data = json.loads(self.tool_request)
            else:
                request_data = {}
            
            # Extract parameters
            content_type = request_data.get("content_type", "mixed")
            sources = request_data.get("sources", [])
            processing_mode = request_data.get("processing_mode", "standard")
            
            # Process based on content type
            results = self._process_by_content_type(content_type, sources, processing_mode)
            
            # Format response for MCP client
            response = {
                "status": "success",
                "message": f"Successfully processed {len(results)} content items",
                "processed_count": len(results),
                "content_types": self._get_content_type_summary(results),
                "quality_metrics": self._get_quality_metrics(results)
            }
            
            return json.dumps(response, indent=2)
            
        except Exception as e:
            error_response = {
                "status": "error",
                "message": f"Data ingestion failed: {str(e)}",
                "error_type": type(e).__name__
            }
            return json.dumps(error_response, indent=2)
    
    def get_processed_data(self) -> List[Data]:
        """Get the actual processed data for downstream components"""
        
        all_data = []
        
        # Collect data from all sources
        if self.twelve_labs_component:
            all_data.extend(self.twelve_labs_component)
        if self.firecrawl_component:
            all_data.extend(self.firecrawl_component)
        if self.pdf_processor_component:
            all_data.extend(self.pdf_processor_component)
        
        # Apply processing
        processed_data = self._apply_processing(all_data)
        
        return processed_data
    
    def _process_by_content_type(self, content_type: str, sources: List[str], processing_mode: str) -> List[Data]:
        """Process content based on type and sources"""
        
        results = []
        
        if content_type in ["video", "mixed"]:
            # Process video content
            video_results = self._process_video_content(sources, processing_mode)
            results.extend(video_results)
        
        if content_type in ["web", "mixed"]:
            # Process web content
            web_results = self._process_web_content(sources, processing_mode)
            results.extend(web_results)
        
        if content_type in ["pdf", "document", "mixed"]:
            # Process document content
            doc_results = self._process_document_content(sources, processing_mode)
            results.extend(doc_results)
        
        return results
    
    def _process_video_content(self, sources: List[str], processing_mode: str) -> List[Data]:
        """Process video content using Twelve Labs"""
        
        if not self.twelve_labs_component:
            return []
        
        # Filter video sources
        video_sources = [s for s in sources if any(domain in s for domain in ["youtube.com", "vimeo.com", ".mp4", ".mov"])]
        
        results = []
        for data in self.twelve_labs_component:
            if processing_mode == "detailed":
                # Enhanced processing for detailed mode
                data.metadata["processing_mode"] = "detailed"
                data.metadata["enhanced_analysis"] = True
            
            results.append(data)
        
        return results
    
    def _process_web_content(self, sources: List[str], processing_mode: str) -> List[Data]:
        """Process web content using Firecrawl"""
        
        if not self.firecrawl_component:
            return []
        
        results = []
        for data in self.firecrawl_component:
            # Add source priority scoring
            source = data.metadata.get("source", "")
            priority_score = self._calculate_source_priority(source)
            data.metadata["priority_score"] = priority_score
            
            if processing_mode == "detailed":
                data.metadata["processing_mode"] = "detailed"
            
            results.append(data)
        
        return results
    
    def _process_document_content(self, sources: List[str], processing_mode: str) -> List[Data]:
        """Process document content using PDF processor"""
        
        if not self.pdf_processor_component:
            return []
        
        results = []
        for data in self.pdf_processor_component:
            # Enhanced metadata for documents
            data.metadata["document_type"] = "electrical_standard"
            
            if processing_mode == "detailed":
                data.metadata["processing_mode"] = "detailed"
                data.metadata["enhanced_extraction"] = True
            
            results.append(data)
        
        return results
    
    def _apply_processing(self, data_list: List[Data]) -> List[Data]:
        """Apply quality filtering and deduplication"""
        
        processed = data_list.copy()
        
        # Apply quality filtering
        if self.enable_quality_filtering:
            processed = self._filter_by_quality(processed)
        
        # Apply deduplication
        if self.enable_deduplication:
            processed = self._deduplicate_content(processed)
        
        # Sort by priority and quality
        processed = self._sort_by_priority(processed)
        
        return processed
    
    def _filter_by_quality(self, data_list: List[Data]) -> List[Data]:
        """Filter content by quality metrics"""
        
        filtered = []
        
        for data in data_list:
            quality_score = self._calculate_quality_score(data)
            data.metadata["quality_score"] = quality_score
            
            # Quality thresholds
            min_quality = 0.3
            if data.metadata.get("priority_score", 0) > 0.8:
                min_quality = 0.2  # Lower threshold for high-priority sources
            
            if quality_score >= min_quality:
                filtered.append(data)
        
        return filtered
    
    def _calculate_quality_score(self, data: Data) -> float:
        """Calculate quality score for content"""
        
        score = 0.5  # Base score
        
        # Length factor
        text_length = len(data.text)
        if text_length > 100:
            score += 0.1
        if text_length > 500:
            score += 0.1
        if text_length > 1000:
            score += 0.1
        
        # Source credibility
        source = data.metadata.get("source", "").lower()
        if any(trusted in source for trusted in self.priority_sources):
            score += 0.3
        
        # Content type bonuses
        content_type = data.metadata.get("type", "")
        if content_type in ["forum_qa", "pdf_content"]:
            score += 0.1
        
        # Electrical relevance
        electrical_keywords = ["nec", "electrical", "wiring", "circuit", "voltage", "safety"]
        text_lower = data.text.lower()
        keyword_matches = sum(1 for keyword in electrical_keywords if keyword in text_lower)
        score += min(keyword_matches * 0.05, 0.2)
        
        return min(score, 1.0)
    
    def _calculate_source_priority(self, source: str) -> float:
        """Calculate priority score for source"""
        
        source_lower = source.lower()
        
        for i, priority_source in enumerate(self.priority_sources):
            if priority_source.lower() in source_lower:
                return 1.0 - (i * 0.1)  # First priority gets 1.0, second gets 0.9, etc.
        
        return 0.5  # Default priority
    
    def _deduplicate_content(self, data_list: List[Data]) -> List[Data]:
        """Remove duplicate content"""
        
        seen_hashes = set()
        deduplicated = []
        
        # Sort by quality score (highest first)
        sorted_data = sorted(data_list, key=lambda x: x.metadata.get("quality_score", 0), reverse=True)
        
        for data in sorted_data:
            # Create content hash
            content_hash = hash(data.text[:500])  # Use first 500 chars for hash
            
            if content_hash not in seen_hashes:
                seen_hashes.add(content_hash)
                deduplicated.append(data)
        
        return deduplicated
    
    def _sort_by_priority(self, data_list: List[Data]) -> List[Data]:
        """Sort data by priority and quality"""
        
        def sort_key(data: Data) -> float:
            priority = data.metadata.get("priority_score", 0.5)
            quality = data.metadata.get("quality_score", 0.5)
            return (priority * 0.6) + (quality * 0.4)
        
        return sorted(data_list, key=sort_key, reverse=True)
    
    def _get_content_type_summary(self, data_list: List[Data]) -> Dict[str, int]:
        """Get summary of content types processed"""
        
        type_counts = {}
        for data in data_list:
            content_type = data.metadata.get("type", "unknown")
            type_counts[content_type] = type_counts.get(content_type, 0) + 1
        
        return type_counts
    
    def _get_quality_metrics(self, data_list: List[Data]) -> Dict[str, Any]:
        """Get quality metrics for processed data"""
        
        if not data_list:
            return {"average_quality": 0, "high_quality_count": 0}
        
        quality_scores = [data.metadata.get("quality_score", 0) for data in data_list]
        avg_quality = sum(quality_scores) / len(quality_scores)
        high_quality_count = sum(1 for score in quality_scores if score > 0.7)
        
        return {
            "average_quality": round(avg_quality, 2),
            "high_quality_count": high_quality_count,
            "total_processed": len(data_list)
        }
    
    @staticmethod
    def get_mcp_tool_definition() -> Dict[str, Any]:
        """Get MCP tool definition for this component"""
        
        return {
            "name": "electrical_data_ingestion",
            "description": "Ingest and process electrical certification content from videos, web sources, and documents",
            "inputSchema": {
                "type": "object",
                "properties": {
                    "content_type": {
                        "type": "string",
                        "enum": ["video", "web", "pdf", "document", "mixed"],
                        "description": "Type of content to process"
                    },
                    "sources": {
                        "type": "array",
                        "items": {"type": "string"},
                        "description": "List of source URLs or identifiers"
                    },
                    "processing_mode": {
                        "type": "string",
                        "enum": ["standard", "detailed"],
                        "description": "Level of processing detail"
                    }
                },
                "required": ["content_type"]
            }
        }

