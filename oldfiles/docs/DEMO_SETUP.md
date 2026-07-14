# Voice Assistant Demo Setup

## Quick Start

1. **Start the app**:
   ```bash
   npm run dev
   ```

2. **Navigate to the demo**:
   - Click "Voice Assistant Demo" card on the dashboard
   - Or go directly to the demo page after login

## What You'll See

### The Interface
- **Modern Gradient Orb**: Animated orb that changes color based on state
- **Demo Form**: Test form fields that respond to voice commands
- **Real-time Updates**: Form fields update as you speak

### Voice Commands to Try

#### Data Entry
- "Client name is John Smith"
- "Installation address is 42 High Street, London"
- "Circuit 1 is kitchen sockets"
- "Zs value is 1.2 ohms"

#### Technical Questions
- "What's the maximum Zs for a 32A Type B MCB?"
- "Explain RCD testing procedures"
- "What are bathroom zones?"
- "Calculate cable size for 10kW load"

#### Navigation
- "Go to test results"
- "Go to client details"

## How to Use

1. **Activate iSparky**: Click the gradient orb
2. **Start Speaking**: Click again or hold to speak
3. **Watch the Orb**:
   - 🔵 Blue = Inactive
   - 🟢 Green = Ready
   - 🔴 Red = Listening
   - 🟣 Purple = Speaking
   - 🟠 Orange = Thinking

## Features Demonstrated

### Immediate Response
- Voice feedback within 200ms
- No awkward pauses or lag

### Visual Feedback
- Orb pulses with your voice
- Color changes show AI state
- Message bubbles appear/fade smoothly

### Intelligent Processing
- Natural language understanding
- Automatic field mapping
- BS7671 knowledge integration

## Troubleshooting

### Voice Not Working?
1. **Check Browser**: Use Chrome or Edge for best support
2. **Allow Microphone**: Grant permission when prompted
3. **Check Settings**: Ensure microphone is not muted

### No ElevenLabs Voice?
- Add your API key to `.env.local`:
  ```
  ELEVENLABS_API_KEY=your_key_here
  ```
- Restart the dev server

### Langflow Not Connected?
- The demo works without Langflow
- To enable full AI features, set up Langflow per the guide

## Testing Checklist

- [ ] Orb animates smoothly
- [ ] Voice commands update form fields
- [ ] Technical questions get answers
- [ ] Navigation commands work
- [ ] Message bubbles appear/disappear
- [ ] Colors change appropriately
- [ ] Mobile responsive design

## Next Steps

1. **Configure ElevenLabs**: For natural voice responses
2. **Set up Langflow**: For intelligent processing
3. **Customize**: Adjust colors, position, or behavior
4. **Deploy**: Test on actual devices

The demo showcases a modern, intuitive voice interface that makes filling electrical certificates as easy as having a conversation!