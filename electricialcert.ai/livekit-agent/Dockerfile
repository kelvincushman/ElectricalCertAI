# LiveKit Agent Dockerfile for Cloud Deployment
FROM python:3.11-slim

# Install system dependencies
RUN apt-get update && apt-get install -y \
    build-essential \
    && rm -rf /var/lib/apt/lists/*

# Set working directory
WORKDIR /app

# Copy requirements first for better caching
COPY requirements.txt .

# Install Python dependencies
RUN pip install --no-cache-dir -r requirements.txt

# Copy the agent code
COPY agent.py .

# Set environment variables (these will be overridden by LiveKit Cloud secrets)
ENV PYTHONUNBUFFERED=1

# Run the agent in production mode
CMD ["python", "agent.py", "start"]