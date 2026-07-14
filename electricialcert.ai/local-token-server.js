// Local LiveKit token generation server
// This bypasses the Supabase edge function for local development

import express from 'express';
import cors from 'cors';
import { AccessToken } from 'livekit-server-sdk';

const app = express();
app.use(cors());
app.use(express.json());

const LIVEKIT_API_KEY = process.env.LIVEKIT_API_KEY;
const LIVEKIT_API_SECRET = process.env.LIVEKIT_API_SECRET;

if (!LIVEKIT_API_KEY || !LIVEKIT_API_SECRET) {
  console.error('LIVEKIT_API_KEY and LIVEKIT_API_SECRET environment variables are required');
  process.exit(1);
}

app.post('/livekit-token', async (req, res) => {
  try {
    const { roomName, participantName, metadata } = req.body;
    
    console.log('Generating token for:', { roomName, participantName });
    
    // Create access token
    const at = new AccessToken(LIVEKIT_API_KEY, LIVEKIT_API_SECRET, {
      identity: participantName,
      metadata: JSON.stringify(metadata || {}),
    });
    
    // Add grants
    at.addGrant({
      roomJoin: true,
      room: roomName,
      canPublish: true,
      canSubscribe: true,
      canPublishData: true,
    });
    
    // Generate token
    const token = await at.toJwt();
    
    console.log('Token generated successfully');
    res.json({ token });
  } catch (error) {
    console.error('Error generating token:', error);
    res.status(400).json({ error: error.message });
  }
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Local token server running on http://localhost:${PORT}`);
  console.log('Use POST http://localhost:3001/livekit-token to generate tokens');
});