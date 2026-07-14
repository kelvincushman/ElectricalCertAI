#!/bin/bash

# Complete Ubuntu Server Setup Script
# This script will SSH into your Ubuntu server and set everything up

echo "🚀 Complete LiveKit Agent Setup for Ubuntu Server"
echo "================================================="
echo ""

# Server details
SERVER_IP="192.168.55.227"
SERVER_USER="ubuntu-server"
SERVER_PASS="Mercia2025.!"

# First, let's copy the agent.py file to the server
echo "📦 Copying agent.py to Ubuntu server..."
sshpass -p "$SERVER_PASS" scp livekit-agent/agent.py $SERVER_USER@$SERVER_IP:~/agent.py

# Now let's create and execute the setup script on the server
echo "🔧 Setting up LiveKit agent on Ubuntu server..."

sshpass -p "$SERVER_PASS" ssh $SERVER_USER@$SERVER_IP << 'ENDSSH'

echo "📦 Updating system packages..."
sudo apt update -y
sudo apt upgrade -y

echo "🐍 Installing Python 3.11 and dependencies..."
sudo apt install -y python3.11 python3.11-venv python3-pip build-essential libssl-dev libffi-dev python3-dev

echo "📁 Creating project directory structure..."
mkdir -p ~/electricialcert-ai/livekit-agent
cd ~/electricialcert-ai/livekit-agent

echo "📄 Moving agent.py to project directory..."
mv ~/agent.py .

echo "📝 Creating requirements.txt..."
cat > requirements.txt << 'EOF'
livekit-agents[openai,deepgram,silero,turn-detector]>=1.0
python-dotenv>=1.0
aiohttp>=3.9.0
EOF

echo "🔑 Creating .env file with API keys..."
cat > .env << 'EOF'
# LiveKit Configuration
LIVEKIT_API_KEY=YOUR_LIVEKIT_API_KEY
LIVEKIT_API_SECRET=YOUR_LIVEKIT_API_SECRET
LIVEKIT_URL=wss://electricalcert-prxv11c7.livekit.cloud

# OpenAI Configuration
OPENAI_API_KEY=YOUR_OPENAI_API_KEY
LIVEKIT_URL=wss://electricalcert-prxv11c7.livekit.cloud

# OpenAI Configuration
OPENAI_API_KEY=YOUR_OPENAI_API_KEY

# Deepgram Configuration
DEEPGRAM_API_KEY=YOUR_DEEPGRAM_API_KEY
EOF

echo "🌍 Creating Python virtual environment..."
python3.11 -m venv venv
source venv/bin/activate

echo "📦 Installing Python packages (this may take a few minutes)..."
pip install --upgrade pip
pip install -r requirements.txt

echo "⚙️ Creating systemd service for auto-start..."
sudo tee /etc/systemd/system/livekit-agent.service > /dev/null << 'SERVICE'
[Unit]
Description=LiveKit Voice Agent for Electrical Certification
After=network.target

[Service]
Type=simple
User=ubuntu-server
WorkingDirectory=/home/ubuntu-server/electricialcert-ai/livekit-agent
Environment="PATH=/home/ubuntu-server/electricialcert-ai/livekit-agent/venv/bin"
ExecStart=/home/ubuntu-server/electricialcert-ai/livekit-agent/venv/bin/python agent.py start --host 0.0.0.0 --port 8080
Restart=always
RestartSec=10
StandardOutput=journal
StandardError=journal

[Install]
WantedBy=multi-user.target
SERVICE

echo "🚀 Enabling and starting the LiveKit agent service..."
sudo systemctl daemon-reload
sudo systemctl enable livekit-agent
sudo systemctl start livekit-agent

echo "🔓 Configuring firewall..."
sudo ufw allow 8080/tcp
sudo ufw allow 22/tcp
echo "y" | sudo ufw enable

echo "✅ Checking service status..."
sleep 3
sudo systemctl status livekit-agent --no-pager

echo ""
echo "🎉 ========================================="
echo "🎉 LiveKit Agent Setup Complete!"
echo "🎉 ========================================="
echo ""
echo "📝 Service Information:"
echo "   - Agent URL: http://192.168.55.227:8080"
echo "   - Service: livekit-agent"
echo "   - Status: $(sudo systemctl is-active livekit-agent)"
echo ""
echo "📝 Useful Commands:"
echo "   - View logs: sudo journalctl -u livekit-agent -f"
echo "   - Restart: sudo systemctl restart livekit-agent"
echo "   - Stop: sudo systemctl stop livekit-agent"
echo "   - Status: sudo systemctl status livekit-agent"
echo ""

ENDSSH

echo ""
echo "✅ Ubuntu server setup complete!"
echo ""
echo "📱 Next Steps:"
echo "1. The LiveKit agent is now running on your Ubuntu server"
echo "2. Start your React app on your Mac: npm run dev"
echo "3. Open http://localhost:5173 in your browser"
echo "4. Navigate to a certificate and test the Voice AI"
echo ""
echo "🔍 To monitor the agent logs from your Mac:"
echo "   ssh $SERVER_USER@$SERVER_IP 'sudo journalctl -u livekit-agent -f'"
echo ""
echo "🔧 To restart the agent if needed:"
echo "   ssh $SERVER_USER@$SERVER_IP 'sudo systemctl restart livekit-agent'"
echo ""