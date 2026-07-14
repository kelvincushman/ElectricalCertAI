#!/usr/bin/env python3
"""
Manual Voice Test Script
This will create a room and provide instructions for testing
"""

import asyncio
import os
from dotenv import load_dotenv
from livekit import api
import json

load_dotenv()

async def main():
    api_key = os.getenv("LIVEKIT_API_KEY")
    api_secret = os.getenv("LIVEKIT_API_SECRET")
    url = os.getenv("LIVEKIT_URL")
    
    print("=" * 60)
    print("LIVEKIT VOICE AGENT - MANUAL TEST")
    print("=" * 60)
    
    # Create token for testing
    token = api.AccessToken(api_key, api_secret)
    token.with_identity("voice-test-user")
    token.with_name("Voice Test User")
    token.with_grants(api.VideoGrants(
        room_join=True,
        room="manual-test-room",
        can_publish=True,
        can_subscribe=True,
        can_publish_data=True,
    ))
    
    # Add metadata to request agent
    token.with_metadata('{"agent_request": true}')
    
    jwt_token = token.to_jwt()
    
    print("\n✅ Token generated for room: manual-test-room")
    print("\n📋 Token (copy this):")
    print("-" * 60)
    print(jwt_token)
    print("-" * 60)
    
    # Save to file
    with open("test_token.txt", "w") as f:
        f.write(jwt_token)
    print("\n💾 Token saved to: test_token.txt")
    
    print("\n🎯 TESTING INSTRUCTIONS:")
    print("=" * 60)
    print("1. The agent should already be running (check other terminal)")
    print("2. Use this token to connect to the room 'manual-test-room'")
    print("3. The agent should:")
    print("   - Receive a job request")
    print("   - Join the room")
    print("   - Say a greeting")
    print("   - Listen for your voice")
    print("\n4. To test from browser:")
    print("   - Go to: https://meet.livekit.io")
    print("   - Click 'Custom' tab")
    print("   - Enter LiveKit URL: " + url)
    print("   - Enter Token: (paste the token above)")
    print("   - Click 'Connect'")
    print("   - Enable microphone when prompted")
    print("\n5. Voice commands to test:")
    print("   - 'Hello, can you hear me?'")
    print("   - 'I need help with an electrical certificate'")
    print("   - 'Circuit 1 R1 plus R2 is 0.25 ohms'")
    print("\n✨ The agent should respond with voice!")
    
if __name__ == "__main__":
    asyncio.run(main())