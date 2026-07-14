from langflow.custom import CustomComponent
from langflow.inputs import StrInput, ListInput, IntInput, BoolInput
from langflow.outputs import DataOutput
from langflow.schema import Data
import requests
from typing import List, Dict
from bs4 import BeautifulSoup
import re
import time

class FirecrawlScraper(CustomComponent):
    display_name = "Firecrawl Web Scraper"
    description = "Scrape forums and websites for electrical content using Firecrawl"
    icon = "globe"
    
    inputs = [
        StrInput(
            name="api_key",
            display_name="Firecrawl API Key",
            password=True,
            required=True
        ),
        ListInput(
            name="urls",
            display_name="URLs to Scrape",
            is_list=True,
            value=["https://forums.electriciantalk.com/", "https://www.nfpa.org/codes-and-standards"]
        ),
        BoolInput(
            name="scrape_subpages",
            display_name="Scrape Subpages",
            value=True,
            info="Crawl and scrape linked pages"
        ),
        IntInput(
            name="max_depth",
            display_name="Max Crawl Depth",
            value=2,
            info="Maximum depth for crawling links"
        ),
        ListInput(
            name="include_patterns",
            display_name="Include URL Patterns",
            value=["*/electrical/*", "*/nec/*", "*/wiring/*"],
            info="Only scrape URLs matching these patterns"
        ),
        BoolInput(
            name="extract_qa_pairs",
            display_name="Extract Q&A Pairs",
            value=True,
            info="Extract question-answer pairs from forums"
        )
    ]
    
    outputs = [
        DataOutput(
            name="scraped_data",
            display_name="Scraped Content",
            method="scrape_content"
        )
    ]
    
    def scrape_content(self) -> List[Data]:
        """Scrape websites and forums using Firecrawl API"""
        headers = {
            "Authorization": f"Bearer {self.api_key}",
            "Content-Type": "application/json"
        }
        
        all_chunks = []
        
        for url in self.urls:
            try:
                # Determine if crawling or single page scrape
                if self.scrape_subpages:
                    # Use crawl endpoint for forums and multi-page sites
                    crawl_data = {
                        "url": url,
                        "crawlerOptions": {
                            "maxDepth": self.max_depth,
                            "includes": self.include_patterns,
                            "excludes": ["*/login*", "*/register*", "*/admin*"]
                        },
                        "pageOptions": {
                            "onlyMainContent": True,
                            "includeHtml": self.extract_qa_pairs  # Need HTML for Q&A extraction
                        }
                    }
                    
                    response = requests.post(
                        "https://api.firecrawl.dev/v0/crawl",
                        headers=headers,
                        json=crawl_data
                    )
                    
                    if response.status_code == 200:
                        crawl_id = response.json()["jobId"]
                        
                        # Poll for completion
                        max_polls = 60  # 2 minutes max
                        polls = 0
                        while polls < max_polls:
                            status_response = requests.get(
                                f"https://api.firecrawl.dev/v0/crawl/status/{crawl_id}",
                                headers=headers
                            )
                            status = status_response.json()["status"]
                            
                            if status == "completed":
                                pages = status_response.json()["data"]
                                break
                            elif status == "failed":
                                raise Exception(f"Crawl failed for {url}")
                            
                            time.sleep(2)
                            polls += 1
                        
                        if polls >= max_polls:
                            raise Exception(f"Crawl timeout for {url}")
                        
                        # Process crawled pages
                        for page in pages:
                            chunks = self._process_page_content(page, url)
                            all_chunks.extend(chunks)
                else:
                    # Single page scrape
                    scrape_data = {
                        "url": url,
                        "pageOptions": {
                            "onlyMainContent": True,
                            "includeHtml": self.extract_qa_pairs
                        }
                    }
                    
                    response = requests.post(
                        "https://api.firecrawl.dev/v0/scrape",
                        headers=headers,
                        json=scrape_data
                    )
                    
                    if response.status_code == 200:
                        page_data = response.json()["data"]
                        chunks = self._process_page_content(page_data, url)
                        all_chunks.extend(chunks)
                        
            except Exception as e:
                # Add error as data for debugging
                error_chunk = Data(
                    text=f"Error scraping {url}: {str(e)}",
                    metadata={
                        "source": url,
                        "type": "scraping_error",
                        "error": str(e)
                    }
                )
                all_chunks.append(error_chunk)
        
        return all_chunks
    
    def _process_page_content(self, page_data: Dict, source_url: str) -> List[Data]:
        """Process scraped page content into chunks"""
        chunks = []
        
        # Extract main content
        content = page_data.get("content", "")
        page_url = page_data.get("url", source_url)
        
        # Check if it's a forum/Q&A page
        if self.extract_qa_pairs and page_data.get("html"):
            qa_pairs = self._extract_qa_pairs(page_data["html"])
            for qa in qa_pairs:
                chunk = Data(
                    text=f"Q: {qa['question']}\nA: {qa['answer']}",
                    metadata={
                        "source": page_url,
                        "type": "forum_qa",
                        "content_category": "electrical_qa",
                        "question": qa['question'],
                        "answer": qa['answer'],
                        "votes": qa.get('votes', 0),
                        "title": page_data.get("title", "")
                    }
                )
                chunks.append(chunk)
        
        # Process regular content in chunks
        if content:
            # Split content into meaningful chunks
            paragraphs = content.split("\n\n")
            for i, para in enumerate(paragraphs):
                if len(para.strip()) > 50:  # Minimum content length
                    chunk = Data(
                        text=para.strip(),
                        metadata={
                            "source": page_url,
                            "type": "web_content",
                            "content_category": "electrical_documentation",
                            "title": page_data.get("title", ""),
                            "chunk_index": i
                        }
                    )
                    chunks.append(chunk)
        
        return chunks
    
    def _extract_qa_pairs(self, html: str) -> List[Dict]:
        """Extract Q&A pairs from forum HTML"""
        soup = BeautifulSoup(html, 'html.parser')
        qa_pairs = []
        
        # Common forum patterns
        question_selectors = [
            "div.question", "div.post-question", "h1.question-title",
            "div[itemprop='text']", "div.qa-main", ".question-content",
            ".post-content", ".thread-title"
        ]
        
        answer_selectors = [
            "div.answer", "div.post-answer", "div.accepted-answer",
            "div[itemprop='acceptedAnswer']", "div.reply", ".answer-content",
            ".post-reply"
        ]
        
        # Try to find Q&A pairs
        for q_selector in question_selectors:
            questions = soup.select(q_selector)
            if questions:
                for question in questions[:5]:  # Limit to top 5 Q&As per page
                    q_text = question.get_text(strip=True)
                    
                    if len(q_text) < 20:  # Skip very short questions
                        continue
                    
                    # Find associated answer
                    answer_elem = None
                    for a_selector in answer_selectors:
                        answer_elem = question.find_next_sibling(class_=re.compile(a_selector.replace(".", "")))
                        if answer_elem:
                            break
                    
                    if not answer_elem:
                        # Try finding answer in next elements
                        next_elem = question.find_next()
                        while next_elem and len(qa_pairs) < 3:
                            if any(cls in str(next_elem.get('class', [])) for cls in ['answer', 'reply', 'response']):
                                answer_elem = next_elem
                                break
                            next_elem = next_elem.find_next()
                    
                    if answer_elem:
                        a_text = answer_elem.get_text(strip=True)
                        
                        if len(a_text) < 20:  # Skip very short answers
                            continue
                        
                        # Get votes if available
                        vote_elem = answer_elem.find(class_=re.compile("vote|score|rating"))
                        votes = 0
                        if vote_elem:
                            try:
                                votes = int(re.findall(r'\d+', vote_elem.get_text())[0])
                            except:
                                votes = 0
                        
                        qa_pairs.append({
                            "question": q_text[:500],  # Limit length
                            "answer": a_text[:1000],
                            "votes": votes
                        })
                
                if qa_pairs:  # If we found Q&As with this selector, stop trying others
                    break
        
        return qa_pairs

