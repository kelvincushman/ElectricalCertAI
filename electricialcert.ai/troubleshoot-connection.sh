#!/bin/bash

echo "🔍 Troubleshooting LiveKit Connection Issues"
echo "============================================"
echo ""

# Test server connectivity
echo "1. Testing Ubuntu server connectivity..."
ping -c 2 192.168.55.227 2>/dev/null
if [ $? -eq 0 ]; then
    echo "✅ Server is reachable"
else
    echo "❌ Cannot reach server at 192.168.55.227"
    echo "   Check: Is the server on the same network?"
fi

echo ""
echo "2. Testing SSH connection..."
timeout 5 ssh -o ConnectTimeout=5 ubuntu-server@192.168.55.227 "echo '✅ SSH connection successful'" 2>/dev/null
if [ $? -ne 0 ]; then
    echo "❌ SSH connection failed"
    echo "   Try: ssh ubuntu-server@192.168.55.227"
    echo "   Password: Mercia2025.!"
fi

echo ""
echo "3. Checking local files..."
if [ -f "livekit-agent/agent.py" ]; then
    echo "✅ agent.py exists locally"
else
    echo "❌ agent.py not found in livekit-agent/"
    echo "   The file needs to be created first"
fi

echo ""
echo "4. Testing with manual SSH command..."
echo "Run this command manually:"
echo ""
echo "ssh ubuntu-server@192.168.55.227"
echo ""
echo "When prompted for password, enter: Mercia2025.!"
echo ""
echo "If that doesn't work, try:"
echo "ssh ubuntu-server@192.168.55.227 -o PubkeyAuthentication=no"