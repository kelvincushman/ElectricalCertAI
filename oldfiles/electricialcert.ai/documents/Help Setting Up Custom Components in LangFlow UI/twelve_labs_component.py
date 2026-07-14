from langflow.custom import CustomComponent
from langflow.inputs import StrInput, BoolInput, DictInput, IntInput
from langflow.outputs import DataOutput
from langflow.schema import Data
import requests
import json
from typing import List, Dict
import time

class TwelveLabsAnalyzer(CustomComponent):
    display_name = "Twelve Labs Video Analyzer"
    description = "Analyze videos and extract vectorized content using Twelve Labs"
    icon = "video"
    
    inputs = [
        StrInput(
            name="api_key",
            display_name="Twelve Labs API Key",
            password=True,
            required=True
        ),
        StrInput(
            name="video_url",
            display_name="Video URL",
            info="URL of the video to analyze"
        ),
        StrInput(
            name="index_id",
            display_name="Index ID",
            info="Twelve Labs index ID for your videos",
            value="electrical_training_videos"
        ),
        BoolInput(
            name="extract_transcript",
            display_name="Extract Transcript",
            value=True
        ),
        BoolInput(
            name="extract_visual_embeddings",
            display_name="Extract Visual Embeddings",
            value=True,
            info="Extract visual context for technical diagrams"
        ),
        BoolInput(
            name="extract_topics",
            display_name="Extract Topics",
            value=True,
            info="Identify electrical topics and concepts"
        )
    ]
    
    outputs = [
        DataOutput(
            name="video_data",
            display_name="Analyzed Video Data",
            method="analyze_video"
        )
    ]
    
    def analyze_video(self) -> List[Data]:
        """Analyze video using Twelve Labs API"""
        headers = {
            "x-api-key": self.api_key,
            "Content-Type": "application/json"
        }
        
        # Step 1: Create a video task
        task_data = {
            "index_id": self.index_id,
            "video_url": self.video_url,
            "language": "en",
            "enable_transcript": self.extract_transcript,
            "enable_visual_embeddings": self.extract_visual_embeddings,
            "enable_topics": self.extract_topics
        }
        
        try:
            # Create indexing task
            response = requests.post(
                "https://api.twelvelabs.io/v1.2/tasks",
                headers=headers,
                json=task_data
            )
            
            if response.status_code != 200:
                raise Exception(f"Failed to create task: {response.text}")
            
            task_id = response.json()["_id"]
            
            # Step 2: Wait for task completion
            while True:
                status_response = requests.get(
                    f"https://api.twelvelabs.io/v1.2/tasks/{task_id}",
                    headers=headers
                )
                status = status_response.json()["status"]
                
                if status == "ready":
                    break
                elif status == "failed":
                    raise Exception("Video processing failed")
                
                time.sleep(5)  # Poll every 5 seconds
            
            # Step 3: Extract video insights
            video_id = status_response.json()["video_id"]
            
            # Get video information with embeddings
            video_response = requests.get(
                f"https://api.twelvelabs.io/v1.2/indexes/{self.index_id}/videos/{video_id}",
                headers=headers
            )
            
            video_data = video_response.json()
            
            # Step 4: Process and chunk the data for RAG
            chunks = []
            
            # Process transcript chunks with timestamps
            if self.extract_transcript and "transcription" in video_data:
                for segment in video_data["transcription"]:
                    chunk_data = Data(
                        text=segment["text"],
                        metadata={
                            "source": self.video_url,
                            "type": "video_transcript",
                            "start_time": segment["start"],
                            "end_time": segment["end"],
                            "video_id": video_id,
                            "content_category": "electrical_training",
                            "embedding_vector": segment.get("embedding", [])
                        }
                    )
                    chunks.append(chunk_data)
            
            # Process visual embeddings for technical content
            if self.extract_visual_embeddings and "visual_embeddings" in video_data:
                for idx, embedding in enumerate(video_data["visual_embeddings"]):
                    chunk_data = Data(
                        text=f"Visual content at {embedding['timestamp']}s: {embedding.get('description', 'Technical diagram or demonstration')}",
                        metadata={
                            "source": self.video_url,
                            "type": "video_visual",
                            "timestamp": embedding["timestamp"],
                            "video_id": video_id,
                            "content_category": "electrical_visual",
                            "embedding_vector": embedding["vector"]
                        }
                    )
                    chunks.append(chunk_data)
            
            # Process identified topics
            if self.extract_topics and "topics" in video_data:
                topics_text = "Video covers: " + ", ".join([t["name"] for t in video_data["topics"]])
                chunk_data = Data(
                    text=topics_text,
                    metadata={
                        "source": self.video_url,
                        "type": "video_topics",
                        "video_id": video_id,
                        "content_category": "electrical_topics",
                        "topics": video_data["topics"]
                    }
                )
                chunks.append(chunk_data)
            
            return chunks
            
        except Exception as e:
            # Return error as data for debugging
            error_data = Data(
                text=f"Error processing video: {str(e)}",
                metadata={
                    "source": self.video_url,
                    "type": "error",
                    "error": str(e)
                }
            )
            return [error_data]

