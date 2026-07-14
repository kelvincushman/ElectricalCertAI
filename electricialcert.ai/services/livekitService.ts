/**
 * LiveKit Service for Voice Agent Integration
 * Uses new Express backend API for token generation
 */

import {
  Room,
  RoomEvent,
  Track,
  RemoteTrack,
  RemoteParticipant,
  LocalParticipant,
  AudioTrack,
  createLocalTracks,
  RoomOptions,
  DataPacket_Kind,
  Participant
} from 'livekit-client';
import { apiClient } from './apiClient';

export interface LiveKitConfig {
  url: string;
  apiKey: string;
  apiSecret: string;
}

export interface AgentMessage {
  type: 'command' | 'response' | 'knowledge' | 'update';
  content: string;
  metadata?: {
    field?: string;
    value?: any;
    confidence?: number;
    regulations?: string[];
    mode?: 'knowledge' | 'certificate';
  };
}

export class LiveKitService {
  private room: Room | null = null;
  private config: LiveKitConfig;
  private localParticipant: LocalParticipant | null = null;
  private agentParticipant: RemoteParticipant | null = null;
  private isConnected: boolean = false;
  private messageHandlers: Map<string, (message: AgentMessage) => void> = new Map();

  constructor() {
    this.config = {
      url: import.meta.env.VITE_LIVEKIT_URL || '',
      apiKey: import.meta.env.VITE_LIVEKIT_API_KEY || '',
      apiSecret: import.meta.env.VITE_LIVEKIT_API_SECRET || ''
    };
  }

  /**
   * Generate access token for LiveKit room with user metadata
   */
  private async generateToken(
    roomName: string,
    participantName: string,
    userId?: string,
    certificateId?: string,
    mode: 'knowledge' | 'certificate' = 'certificate'
  ): Promise<{token: string, roomName: string, livekitUrl: string, metadata: any}> {
    // Use the new backend API for token generation
    try {
      if (!apiClient.isAuthenticated()) {
        throw new Error('No authenticated session found');
      }

      const result = await apiClient.getLiveKitToken(certificateId, mode);

      return {
        token: result.token,
        roomName: result.roomName,
        livekitUrl: result.livekitUrl || this.config.url,
        metadata: { userId, certificateId, mode }
      };

    } catch (error) {
      console.error('Error generating LiveKit token:', error);
      throw new Error('Failed to generate LiveKit token. Please ensure you are logged in and the backend is properly configured.');
    }
  }

  /**
   * Connect to LiveKit room with voice agent and user isolation
   */
  async connectToAgent(
    roomName: string,
    participantName: string,
    agentType: 'knowledge' | 'certificate' = 'certificate',
    userId?: string,
    certificateId?: string
  ): Promise<void> {
    try {
      // Create room instance
      this.room = new Room({
        adaptiveStream: true,
        dynacast: true,
        videoCaptureDefaults: {
          resolution: { width: 0, height: 0 }, // Audio only
        },
      });

      // Set up event handlers
      this.setupRoomEventHandlers();

      // Generate token with user metadata and room isolation
      const tokenData = await this.generateToken(roomName, participantName, userId, certificateId, agentType);

      console.log('Token data received:', tokenData);
      console.log('Connecting to room:', tokenData.roomName || roomName);

      // Connect to room using the isolated room name from token generation
      const livekitUrl = tokenData.livekitUrl || this.config.url;
      await this.room.connect(livekitUrl, tokenData.token);

      this.localParticipant = this.room.localParticipant;
      this.isConnected = true;

      // Create and publish audio track
      const tracks = await createLocalTracks({
        audio: true,
        video: false,
      });

      await Promise.all(
        tracks.map((track) => this.localParticipant?.publishTrack(track))
      );

      // Send initial agent configuration with user context
      await this.sendDataMessage({
        type: 'command',
        content: 'initialize',
        metadata: {
          mode: agentType,
          userId,
          certificateId
        }
      });

      console.log('Connected to LiveKit room:', tokenData.roomName, 'with metadata:', tokenData.metadata);
    } catch (error) {
      console.error('Error connecting to LiveKit:', error);
      throw error;
    }
  }

  /**
   * Setup room event handlers
   */
  private setupRoomEventHandlers(): void {
    if (!this.room) return;

    // Handle participant connected
    this.room.on(RoomEvent.ParticipantConnected, (participant: RemoteParticipant) => {
      console.log('Participant connected:', participant.identity);

      // Check if this is the agent
      if (participant.identity.includes('agent')) {
        this.agentParticipant = participant;
        this.setupAgentHandlers(participant);
      }
    });

    // Handle participant disconnected
    this.room.on(RoomEvent.ParticipantDisconnected, (participant: RemoteParticipant) => {
      console.log('Participant disconnected:', participant.identity);

      if (participant === this.agentParticipant) {
        this.agentParticipant = null;
      }
    });

    // Handle data received
    this.room.on(RoomEvent.DataReceived, (payload: Uint8Array, participant?: Participant) => {
      const message = this.decodeDataMessage(payload);
      this.handleAgentMessage(message);
    });

    // Handle track subscribed (for agent audio)
    this.room.on(
      RoomEvent.TrackSubscribed,
      (track: RemoteTrack, publication, participant: RemoteParticipant) => {
        if (track.kind === Track.Kind.Audio && participant === this.agentParticipant) {
          // Attach audio track to play agent's voice
          const audioElement = track.attach();
          audioElement.play();
        }
      }
    );

    // Handle connection quality changes
    this.room.on(RoomEvent.ConnectionQualityChanged, (quality, participant) => {
      console.log('Connection quality:', quality, 'for', participant?.identity);
    });
  }

  /**
   * Setup agent-specific handlers
   */
  private setupAgentHandlers(agent: RemoteParticipant): void {
    // Handle agent metadata updates
    agent.on('metadataChanged', () => {
      console.log('Agent metadata updated:', agent.metadata);
    });

    // Handle agent speaking status
    agent.on('isSpeakingChanged', (speaking: boolean) => {
      this.triggerHandler('speaking', {
        type: 'response',
        content: speaking ? 'speaking' : 'idle',
        metadata: {}
      });
    });
  }

  /**
   * Send data message to agent
   */
  async sendDataMessage(message: AgentMessage): Promise<void> {
    if (!this.room || !this.isConnected) {
      throw new Error('Not connected to LiveKit room');
    }

    const encoder = new TextEncoder();
    const data = encoder.encode(JSON.stringify(message));

    await this.room.localParticipant.publishData(
      data,
      DataPacket_Kind.RELIABLE
    );
  }

  /**
   * Decode data message
   */
  private decodeDataMessage(payload: Uint8Array): AgentMessage {
    const decoder = new TextDecoder();
    const text = decoder.decode(payload);
    return JSON.parse(text);
  }

  /**
   * Handle message from agent
   */
  private handleAgentMessage(message: AgentMessage): void {
    console.log('Agent message received:', message);

    // Trigger appropriate handler based on message type
    this.triggerHandler(message.type, message);

    // Special handling for field updates
    if (message.type === 'update' && message.metadata?.field) {
      this.triggerHandler('fieldUpdate', message);
    }

    // Special handling for knowledge responses
    if (message.type === 'knowledge' && message.metadata?.regulations) {
      this.triggerHandler('regulationResponse', message);
    }
  }

  /**
   * Send voice command to agent
   */
  async sendVoiceCommand(
    command: string,
    mode: 'knowledge' | 'certificate' = 'certificate',
    context?: any
  ): Promise<void> {
    await this.sendDataMessage({
      type: 'command',
      content: command,
      metadata: {
        mode,
        ...context
      }
    });
  }

  /**
   * Switch agent mode
   */
  async switchMode(mode: 'knowledge' | 'certificate'): Promise<void> {
    await this.sendDataMessage({
      type: 'command',
      content: 'switch_mode',
      metadata: {
        mode
      }
    });
  }

  /**
   * Register message handler
   */
  onMessage(type: string, handler: (message: AgentMessage) => void): void {
    this.messageHandlers.set(type, handler);
  }

  /**
   * Remove message handler
   */
  offMessage(type: string): void {
    this.messageHandlers.delete(type);
  }

  /**
   * Trigger handler
   */
  private triggerHandler(type: string, message: AgentMessage): void {
    const handler = this.messageHandlers.get(type);
    if (handler) {
      handler(message);
    }
  }

  /**
   * Mute/unmute local audio
   */
  async setMicrophoneEnabled(enabled: boolean): Promise<void> {
    if (!this.localParticipant) return;

    this.localParticipant.audioTracks.forEach((publication) => {
      if (publication.track) {
        publication.track.muted = !enabled;
      }
    });
  }

  /**
   * Get connection status
   */
  getConnectionStatus(): {
    connected: boolean;
    roomName?: string;
    agentConnected: boolean;
  } {
    return {
      connected: this.isConnected,
      roomName: this.room?.name,
      agentConnected: !!this.agentParticipant
    };
  }

  /**
   * Disconnect from room
   */
  async disconnect(): Promise<void> {
    if (this.room) {
      await this.room.disconnect();
      this.room = null;
      this.localParticipant = null;
      this.agentParticipant = null;
      this.isConnected = false;
      this.messageHandlers.clear();
    }
  }

  /**
   * Check if service is properly configured
   */
  isConfigured(): boolean {
    return !!(this.config.url);
  }
}

// Create singleton instance
export const livekitService = new LiveKitService();
