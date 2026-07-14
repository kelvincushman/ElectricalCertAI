from langflow.custom import CustomComponent
from langflow.inputs import FileInput, BoolInput, StrInput, IntInput
from langflow.outputs import DataOutput
from langflow.schema import Data
from typing import List
import PyPDF2
import io
import re

class PDFProcessor(CustomComponent):
    display_name = "PDF Processor"
    description = "Process electrical code books, manuals, and certification guides"
    icon = "file-text"
    
    inputs = [
        FileInput(
            name="pdf_files",
            display_name="PDF Files",
            file_types=["pdf"],
            is_list=True
        ),
        BoolInput(
            name="extract_tables",
            display_name="Extract Tables",
            value=True
        ),
        BoolInput(
            name="extract_diagrams_metadata",
            display_name="Extract Diagram Metadata",
            value=True
        ),
        StrInput(
            name="chunk_strategy",
            display_name="Chunking Strategy",
            value="semantic",
            info="semantic, fixed_size, or page_based"
        ),
        IntInput(
            name="chunk_size",
            display_name="Chunk Size",
            value=1000,
            info="Characters per chunk for fixed_size strategy"
        )
    ]
    
    outputs = [
        DataOutput(
            name="pdf_chunks",
            display_name="PDF Content Chunks",
            method="process_pdfs"
        )
    ]
    
    def process_pdfs(self) -> List[Data]:
        """Process PDF files and extract content"""
        all_chunks = []
        
        if not self.pdf_files:
            return all_chunks
        
        for pdf_file in self.pdf_files:
            try:
                chunks = self._process_single_pdf(pdf_file)
                all_chunks.extend(chunks)
            except Exception as e:
                # Add error as data for debugging
                error_chunk = Data(
                    text=f"Error processing PDF {pdf_file}: {str(e)}",
                    metadata={
                        "source": str(pdf_file),
                        "type": "pdf_error",
                        "error": str(e)
                    }
                )
                all_chunks.append(error_chunk)
        
        return all_chunks
    
    def _process_single_pdf(self, pdf_file) -> List[Data]:
        """Process a single PDF file"""
        chunks = []
        
        # Read PDF content
        if hasattr(pdf_file, 'read'):
            pdf_content = pdf_file.read()
        else:
            with open(pdf_file, 'rb') as f:
                pdf_content = f.read()
        
        pdf_reader = PyPDF2.PdfReader(io.BytesIO(pdf_content))
        
        # Extract text from all pages
        full_text = ""
        page_texts = []
        
        for page_num, page in enumerate(pdf_reader.pages):
            try:
                page_text = page.extract_text()
                page_texts.append(page_text)
                full_text += page_text + "\n\n"
            except Exception as e:
                # Skip problematic pages
                continue
        
        # Get PDF metadata
        pdf_info = pdf_reader.metadata if pdf_reader.metadata else {}
        title = pdf_info.get('/Title', str(pdf_file))
        author = pdf_info.get('/Author', 'Unknown')
        
        # Chunk the content based on strategy
        if self.chunk_strategy == "page_based":
            chunks = self._chunk_by_pages(page_texts, pdf_file, title, author)
        elif self.chunk_strategy == "fixed_size":
            chunks = self._chunk_by_size(full_text, pdf_file, title, author)
        else:  # semantic
            chunks = self._chunk_semantically(full_text, pdf_file, title, author)
        
        # Extract tables if requested
        if self.extract_tables:
            table_chunks = self._extract_tables(page_texts, pdf_file, title, author)
            chunks.extend(table_chunks)
        
        # Extract diagram metadata if requested
        if self.extract_diagrams_metadata:
            diagram_chunks = self._extract_diagram_metadata(page_texts, pdf_file, title, author)
            chunks.extend(diagram_chunks)
        
        return chunks
    
    def _chunk_by_pages(self, page_texts: List[str], pdf_file, title: str, author: str) -> List[Data]:
        """Chunk content by PDF pages"""
        chunks = []
        
        for page_num, page_text in enumerate(page_texts):
            if len(page_text.strip()) > 50:  # Skip mostly empty pages
                chunk = Data(
                    text=page_text.strip(),
                    metadata={
                        "source": str(pdf_file),
                        "type": "pdf_page",
                        "content_category": "electrical_documentation",
                        "title": title,
                        "author": author,
                        "page_number": page_num + 1,
                        "chunk_strategy": "page_based"
                    }
                )
                chunks.append(chunk)
        
        return chunks
    
    def _chunk_by_size(self, text: str, pdf_file, title: str, author: str) -> List[Data]:
        """Chunk content by fixed size"""
        chunks = []
        
        # Split into chunks of specified size
        for i in range(0, len(text), self.chunk_size):
            chunk_text = text[i:i + self.chunk_size]
            
            if len(chunk_text.strip()) > 50:
                chunk = Data(
                    text=chunk_text.strip(),
                    metadata={
                        "source": str(pdf_file),
                        "type": "pdf_content",
                        "content_category": "electrical_documentation",
                        "title": title,
                        "author": author,
                        "chunk_index": i // self.chunk_size,
                        "chunk_strategy": "fixed_size"
                    }
                )
                chunks.append(chunk)
        
        return chunks
    
    def _chunk_semantically(self, text: str, pdf_file, title: str, author: str) -> List[Data]:
        """Chunk content semantically by sections and paragraphs"""
        chunks = []
        
        # Split by common section patterns in electrical documents
        section_patterns = [
            r'\n\s*CHAPTER\s+\d+',
            r'\n\s*SECTION\s+\d+',
            r'\n\s*ARTICLE\s+\d+',
            r'\n\s*\d+\.\d+\s+',
            r'\n\s*[A-Z][A-Z\s]{10,}\n',  # All caps headings
        ]
        
        # Try to split by sections first
        sections = [text]
        for pattern in section_patterns:
            new_sections = []
            for section in sections:
                new_sections.extend(re.split(pattern, section))
            sections = new_sections
            if len(sections) > 1:
                break
        
        # If no sections found, split by paragraphs
        if len(sections) == 1:
            sections = text.split('\n\n')
        
        # Create chunks from sections
        for i, section in enumerate(sections):
            section = section.strip()
            if len(section) > 100:  # Minimum section length
                # If section is too long, split it further
                if len(section) > 2000:
                    subsections = section.split('\n')
                    current_chunk = ""
                    
                    for subsection in subsections:
                        if len(current_chunk + subsection) > 1500:
                            if current_chunk:
                                chunk = Data(
                                    text=current_chunk.strip(),
                                    metadata={
                                        "source": str(pdf_file),
                                        "type": "pdf_content",
                                        "content_category": "electrical_documentation",
                                        "title": title,
                                        "author": author,
                                        "section_index": i,
                                        "chunk_strategy": "semantic"
                                    }
                                )
                                chunks.append(chunk)
                            current_chunk = subsection
                        else:
                            current_chunk += "\n" + subsection
                    
                    # Add remaining content
                    if current_chunk.strip():
                        chunk = Data(
                            text=current_chunk.strip(),
                            metadata={
                                "source": str(pdf_file),
                                "type": "pdf_content",
                                "content_category": "electrical_documentation",
                                "title": title,
                                "author": author,
                                "section_index": i,
                                "chunk_strategy": "semantic"
                            }
                        )
                        chunks.append(chunk)
                else:
                    chunk = Data(
                        text=section,
                        metadata={
                            "source": str(pdf_file),
                            "type": "pdf_content",
                            "content_category": "electrical_documentation",
                            "title": title,
                            "author": author,
                            "section_index": i,
                            "chunk_strategy": "semantic"
                        }
                    )
                    chunks.append(chunk)
        
        return chunks
    
    def _extract_tables(self, page_texts: List[str], pdf_file, title: str, author: str) -> List[Data]:
        """Extract table-like content from PDF"""
        table_chunks = []
        
        for page_num, page_text in enumerate(page_texts):
            # Look for table patterns (multiple columns, aligned data)
            lines = page_text.split('\n')
            potential_tables = []
            current_table = []
            
            for line in lines:
                # Check if line looks like table data (multiple spaces, numbers, etc.)
                if re.search(r'\s{3,}', line) and len(line.split()) > 2:
                    current_table.append(line)
                else:
                    if len(current_table) > 2:  # Minimum table size
                        potential_tables.append('\n'.join(current_table))
                    current_table = []
            
            # Add final table if exists
            if len(current_table) > 2:
                potential_tables.append('\n'.join(current_table))
            
            # Create chunks for tables
            for i, table in enumerate(potential_tables):
                chunk = Data(
                    text=f"Table data:\n{table}",
                    metadata={
                        "source": str(pdf_file),
                        "type": "pdf_table",
                        "content_category": "electrical_tables",
                        "title": title,
                        "author": author,
                        "page_number": page_num + 1,
                        "table_index": i
                    }
                )
                table_chunks.append(chunk)
        
        return table_chunks
    
    def _extract_diagram_metadata(self, page_texts: List[str], pdf_file, title: str, author: str) -> List[Data]:
        """Extract metadata about diagrams and figures"""
        diagram_chunks = []
        
        for page_num, page_text in enumerate(page_texts):
            # Look for figure/diagram references
            diagram_patterns = [
                r'Figure\s+\d+[:\-\.]?\s*([^\n]+)',
                r'Fig\.\s+\d+[:\-\.]?\s*([^\n]+)',
                r'Diagram\s+\d+[:\-\.]?\s*([^\n]+)',
                r'Table\s+\d+[:\-\.]?\s*([^\n]+)'
            ]
            
            for pattern in diagram_patterns:
                matches = re.finditer(pattern, page_text, re.IGNORECASE)
                for match in matches:
                    diagram_ref = match.group(0)
                    description = match.group(1) if len(match.groups()) > 0 else ""
                    
                    chunk = Data(
                        text=f"Diagram reference: {diagram_ref}\nDescription: {description}",
                        metadata={
                            "source": str(pdf_file),
                            "type": "pdf_diagram",
                            "content_category": "electrical_diagrams",
                            "title": title,
                            "author": author,
                            "page_number": page_num + 1,
                            "diagram_reference": diagram_ref
                        }
                    )
                    diagram_chunks.append(chunk)
        
        return diagram_chunks

