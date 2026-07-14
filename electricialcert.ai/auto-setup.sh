#!/bin/bash

echo "🚀 Automated LiveKit Agent Setup"
echo "================================"
echo ""

# Check if sshpass is installed
if ! command -v sshpass &> /dev/null; then
    echo "Installing sshpass for automated setup..."
    brew install hudochenkov/sshpass/sshpass 2>/dev/null || {
        echo "❌ sshpass is required but not installed."
        echo "Please install it manually with: brew install hudochenkov/sshpass/sshpass"
        exit 1
    }
fi

SERVER="192.168.55.227"
USER="ubuntu-server"
PASS="Mercia2025.!"

echo "📦 Setting up LiveKit agent on Ubuntu server..."
echo "This will take about 3-5 minutes..."
echo ""

# Execute all commands on the remote server
sshpass -p "$PASS" ssh -o StrictHostKeyChecking=no $USER@$SERVER << 'REMOTE_COMMANDS'

echo "🔧 Starting setup on Ubuntu server..."

# Install Python and dependencies
echo "📦 Installing Python..."
sudo apt update -y
sudo apt install -y python3-pip python3-venv

# Create project directory
echo "📁 Creating project directory..."
mkdir -p ~/livekit-agent
cd ~/livekit-agent

# Create agent.py
echo "📝 Creating agent.py..."
cat > agent.py << 'PYFILE'
#!/usr/bin/env python3
import asyncio
import json
import logging
import os
from typing import Optional, Dict, Any
from dataclasses import dataclass
from dotenv import load_dotenv

from livekit import agents, rtc
from livekit.agents import JobContext, WorkerOptions, cli, llm
from livekit.plugins import deepgram, openai, silero

load_dotenv()
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

@dataclass
class AgentState:
    mode: str = "certificate"
    current_circuit: Optional[int] = None

agent_state = AgentState()

class ElectricalCertAgent:
    def __init__(self):
        self.fnc_ctx = None
        
    async def update_certificate_field(self, field_path: str, value: Any, circuit_number: Optional[int] = None) -> str:
        update_msg = {
            "type": "fieldUpdate",
            "content": f"Updated {field_path} to {value}",
            "metadata": {"field": field_path, "value": value, "mode": "certificate"}
        }
        if circuit_number:
            update_msg["metadata"]["circuit"] = circuit_number
        if self.fnc_ctx:
            await self.fnc_ctx.room.local_participant.publish_data(json.dumps(update_msg).encode(), reliable=True)
        return f"Set {field_path} to {value}" + (f" for circuit {circuit_number}" if circuit_number else "")

    async def query_knowledge(self, query: str) -> str:
        kb = {
            "max zs 32a type b": "Maximum Zs for 32A Type B MCB is 1.37 ohm at 70C per BS7671",
            "max zs 20a type b": "Maximum Zs for 20A Type B MCB is 2.19 ohm at 70C per BS7671",
            "rcd bathroom": "BS7671 Section 701 requires 30mA RCD protection for bathroom circuits",
        }
        query_lower = query.lower()
        for key, value in kb.items():
            if any(word in query_lower for word in key.split()):
                return value
        return "I'll help you with that electrical query."

async def entrypoint(ctx: JobContext):
    logger.info(f"Connecting to room {ctx.room.name}")
    await ctx.connect()
    
    agent = ElectricalCertAgent()
    agent.fnc_ctx = ctx
    
    initial_ctx = llm.ChatContext().append(
        role="system",
        text="You are an electrical certification assistant. Help with commands like 'Circuit 1 R1+R2 0.25'."
    )
    
    assistant = agents.VoiceAssistant(
        vad=silero.VAD.load(),
        stt=deepgram.STT(model="nova-2", language="en-GB"),
        llm=openai.LLM(model="gpt-4o-mini", temperature=0.7),
        tts=openai.TTS(voice="echo", model="tts-1"),
        chat_ctx=initial_ctx
    )
    
    assistant.llm.add_function(
        llm.FunctionInfo(
            name="update_field",
            description="Update a certificate field",
            parameters={
                "type": "object",
                "properties": {
                    "field_path": {"type": "string"},
                    "value": {"type": "number"},
                    "circuit_number": {"type": "integer"}
                },
                "required": ["field_path", "value"]
            }
        ),
        agent.update_certificate_field
    )
    
    assistant.start(ctx.room)
    await asyncio.sleep(1)
    await assistant.say("Certificate Assistant ready.", allow_interruptions=True)
    logger.info("Agent started")

if __name__ == "__main__":
    cli.run_app(WorkerOptions(
        entrypoint_fnc=entrypoint,
        api_key=os.getenv("LIVEKIT_API_KEY"),
        api_secret=os.getenv("LIVEKIT_API_SECRET"),
        ws_url=os.getenv("LIVEKIT_URL"),
    ))
PYFILE

# Create requirements.txt
echo "📝 Creating requirements.txt..."
cat > requirements.txt << 'REQFILE'
livekit-agents[openai,deepgram,silero,turn-detector]>=1.0
python-dotenv>=1.0
aiohttp>=3.9.0
REQFILE

# Create .env
echo "🔑 Creating .env with API keys..."
cat > .env << 'ENVFILE'
LIVEKIT_API_KEY=YOUR_LIVEKIT_API_KEY
LIVEKIT_API_SECRET=YOUR_LIVEKIT_API_SECRET
LIVEKIT_URL=wss://electricalcert-prxv11c7.livekit.cloud
OPENAI_API_KEY=YOUR_OPENAI_API_KEY
DEEPGRAM_API_KEY=YOUR_DEEPGRAM_API_KEY
ENVFILE

# Setup Python environment
echo "🐍 Setting up Python virtual environment..."
python3 -m venv venv
source venv/bin/activate

# Install packages
echo "📦 Installing Python packages (this will take 2-3 minutes)..."
pip install --upgrade pip
pip install -r requirements.txt

# Create systemd service
echo "⚙️ Creating systemd service..."
sudo tee /etc/systemd/system/livekit-agent.service > /dev/null << 'SERVICEFILE'
[Unit]
Description=LiveKit Voice Agent
After=network.target

[Service]
Type=simple
User=ubuntu-server
WorkingDirectory=/home/ubuntu-server/livekit-agent
Environment="PATH=/home/ubuntu-server/livekit-agent/venv/bin"
ExecStart=/home/ubuntu-server/livekit-agent/venv/bin/python agent.py start --host 0.0.0.0 --port 8080
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
SERVICEFILE

# Start service
echo "🚀 Starting LiveKit agent service..."
sudo systemctl daemon-reload
sudo systemctl enable livekit-agent
sudo systemctl start livekit-agent

# Configure firewall
echo "🔓 Configuring firewall..."
sudo ufw allow 8080/tcp
sudo ufw allow 22/tcp
echo "y" | sudo ufw enable

# Check status
sleep 3
echo ""
echo "✅ Checking service status..."
sudo systemctl status livekit-agent --no-pager

echo ""
echo "🎉 ======================================"
echo "🎉 Setup Complete!"
echo "🎉 ======================================"
echo ""
echo "LiveKit agent is running at: http://192.168.55.227:8080"
echo ""
echo "Commands to remember:"
echo "  Check status: sudo systemctl status livekit-agent"
echo "  View logs: sudo journalctl -u livekit-agent -f"
echo "  Restart: sudo systemctl restart livekit-agent"

REMOTE_COMMANDS

echo ""
echo "✅ All done! The LiveKit agent is now running on your Ubuntu server."
echo ""
echo "📱 Next steps:"
echo "1. Run 'npm run dev' to start your React app"
echo "2. Open http://localhost:5173 in your browser"
echo "3. Navigate to a certificate and test the Voice AI feature"
echo ""
echo "🔍 To check the agent logs:"
echo "ssh $USER@$SERVER 'sudo journalctl -u livekit-agent -f'"