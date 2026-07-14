#!/bin/bash

# LiveKit Agent Deployment Script for Ubuntu Server
# Usage: ./deploy-to-ubuntu.sh

echo "🚀 LiveKit Agent Deployment to Ubuntu Server"
echo "============================================"
echo ""

# Server details
SERVER_IP="192.168.55.227"
SERVER_USER="ubuntu-server"
PROJECT_DIR="electricialcert-ai"

echo "📦 Preparing deployment package..."

# Create a deployment directory
mkdir -p deployment-package/livekit-agent

# Copy agent files
cp -r livekit-agent/* deployment-package/livekit-agent/
cp livekit-agent/.env deployment-package/livekit-agent/

# Create setup script for Ubuntu
cat > deployment-package/setup-agent.sh << 'EOF'
#!/bin/bash

echo "🔧 Setting up LiveKit Agent on Ubuntu Server"
echo ""

# Update system
echo "📦 Updating system packages..."
sudo apt update
sudo apt upgrade -y

# Install Python 3.11 if not present
echo "🐍 Installing Python 3.11..."
sudo apt install -y python3.11 python3.11-venv python3-pip

# Install additional dependencies
echo "📚 Installing system dependencies..."
sudo apt install -y build-essential libssl-dev libffi-dev python3-dev

# Create project directory
cd ~
mkdir -p electricialcert-ai
cd electricialcert-ai

# Copy agent files
cp -r /tmp/livekit-agent .

# Create virtual environment
echo "🌍 Creating Python virtual environment..."
cd livekit-agent
python3.11 -m venv venv
source venv/bin/activate

# Install Python packages
echo "📦 Installing Python packages..."
pip install --upgrade pip
pip install -r requirements.txt

# Create systemd service
echo "⚙️ Creating systemd service..."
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

[Install]
WantedBy=multi-user.target
SERVICE

# Enable and start service
echo "🚀 Starting LiveKit agent service..."
sudo systemctl daemon-reload
sudo systemctl enable livekit-agent
sudo systemctl start livekit-agent

# Open firewall ports
echo "🔓 Configuring firewall..."
sudo ufw allow 8080/tcp
sudo ufw allow 22/tcp
echo "y" | sudo ufw enable

# Check service status
echo ""
echo "✅ Setup complete!"
echo ""
sudo systemctl status livekit-agent --no-pager
echo ""
echo "📝 Useful commands:"
echo "  - Check status: sudo systemctl status livekit-agent"
echo "  - View logs: sudo journalctl -u livekit-agent -f"
echo "  - Restart: sudo systemctl restart livekit-agent"
echo "  - Stop: sudo systemctl stop livekit-agent"
echo ""
echo "🌐 Agent should be accessible at: http://192.168.55.227:8080"
EOF

chmod +x deployment-package/setup-agent.sh

echo ""
echo "📤 Copying files to Ubuntu server..."
echo "   Server: $SERVER_IP"
echo "   User: $SERVER_USER"
echo ""

# Copy files to server
scp -r deployment-package/livekit-agent $SERVER_USER@$SERVER_IP:/tmp/
scp deployment-package/setup-agent.sh $SERVER_USER@$SERVER_IP:/tmp/

echo ""
echo "🔧 Running setup on server..."
echo ""

# Execute setup script on server
ssh $SERVER_USER@$SERVER_IP "bash /tmp/setup-agent.sh"

echo ""
echo "🎉 Deployment complete!"
echo ""
echo "Next steps:"
echo "1. The LiveKit agent is now running on $SERVER_IP:8080"
echo "2. Update your React app to connect to the agent (if needed)"
echo "3. Test the voice assistant in your browser"
echo ""
echo "To connect to your server:"
echo "  ssh $SERVER_USER@$SERVER_IP"
echo ""
echo "To check agent logs:"
echo "  ssh $SERVER_USER@$SERVER_IP 'sudo journalctl -u livekit-agent -f'"

# Cleanup
rm -rf deployment-package