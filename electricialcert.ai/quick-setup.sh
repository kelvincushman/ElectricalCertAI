#!/bin/bash

echo "🚀 Quick LiveKit Agent Setup"
echo ""

# Install sshpass if not available (for automated password entry)
if ! command -v sshpass &> /dev/null; then
    echo "Installing sshpass for automated setup..."
    brew install hudochenkov/sshpass/sshpass 2>/dev/null || echo "Please install sshpass manually: brew install hudochenkov/sshpass/sshpass"
fi

# Copy agent file
echo "📦 Step 1: Copying agent.py to Ubuntu server..."
sshpass -p "Mercia2025.!" scp livekit-agent/agent.py ubuntu-server@192.168.55.227:~/

echo "🔧 Step 2: Running setup on Ubuntu server (this will take 3-5 minutes)..."

# Run all setup commands on the server
sshpass -p "Mercia2025.!" ssh ubuntu-server@192.168.55.227 'bash -s' << 'SCRIPT'
set -e

# Update system
sudo apt update -y
sudo apt install -y python3.11 python3.11-venv python3-pip

# Create project
mkdir -p ~/electricialcert-ai/livekit-agent
cd ~/electricialcert-ai/livekit-agent
mv ~/agent.py . 2>/dev/null || true

# Create requirements
cat > requirements.txt << 'EOF'
livekit-agents[openai,deepgram,silero,turn-detector]>=1.0
python-dotenv>=1.0
aiohttp>=3.9.0
EOF

# Create environment file
cat > .env << 'EOF'
LIVEKIT_API_KEY=YOUR_LIVEKIT_API_KEY
LIVEKIT_API_SECRET=YOUR_LIVEKIT_API_SECRET
LIVEKIT_URL=wss://electricalcert-prxv11c7.livekit.cloud
OPENAI_API_KEY=YOUR_OPENAI_API_KEY
DEEPGRAM_API_KEY=YOUR_DEEPGRAM_API_KEY
EOF

# Setup Python environment
python3.11 -m venv venv
source venv/bin/activate
pip install --upgrade pip
pip install -r requirements.txt

# Create and start service
sudo tee /etc/systemd/system/livekit-agent.service > /dev/null << 'EOF'
[Unit]
Description=LiveKit Voice Agent
After=network.target

[Service]
Type=simple
User=ubuntu-server
WorkingDirectory=/home/ubuntu-server/electricialcert-ai/livekit-agent
Environment="PATH=/home/ubuntu-server/electricialcert-ai/livekit-agent/venv/bin"
ExecStart=/home/ubuntu-server/electricialcert-ai/livekit-agent/venv/bin/python agent.py start --host 0.0.0.0 --port 8080
Restart=always

[Install]
WantedBy=multi-user.target
EOF

sudo systemctl daemon-reload
sudo systemctl enable livekit-agent
sudo systemctl start livekit-agent

# Configure firewall
sudo ufw allow 8080/tcp
sudo ufw allow 22/tcp
echo "y" | sudo ufw enable

# Check status
sleep 2
sudo systemctl status livekit-agent --no-pager
SCRIPT

echo ""
echo "✅ Setup Complete!"
echo ""
echo "The LiveKit agent is now running on 192.168.55.227:8080"
echo ""
echo "📱 To use it:"
echo "1. Run 'npm run dev' in this directory"
echo "2. Open http://localhost:5173"
echo "3. Test the Voice AI feature"
echo ""
echo "📊 To check agent status:"
echo "ssh ubuntu-server@192.168.55.227 'sudo systemctl status livekit-agent'"
echo ""
echo "📜 To view logs:"
echo "ssh ubuntu-server@192.168.55.227 'sudo journalctl -u livekit-agent -f'"