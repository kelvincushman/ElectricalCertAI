import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'
import { AccessToken } from 'npm:livekit-server-sdk@2.13.2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    // Initialize Supabase client
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
      {
        global: {
          headers: { Authorization: req.headers.get('Authorization')! },
        },
      }
    )

    // Verify user is authenticated
    const {
      data: { user },
    } = await supabaseClient.auth.getUser()

    if (!user) {
      return new Response(
        JSON.stringify({ error: 'Unauthorized' }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    const { roomName, participantName, certificateId, mode } = await req.json();

    if (!roomName || !participantName) {
      return new Response(
        JSON.stringify({ error: 'Room name and participant name are required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // Get LiveKit credentials from environment
    const apiKey = Deno.env.get('LIVEKIT_API_KEY');
    const apiSecret = Deno.env.get('LIVEKIT_API_SECRET');

    if (!apiKey || !apiSecret) {
      return new Response(
        JSON.stringify({ error: 'LiveKit credentials not configured' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // Create isolated room name with user context
    const isolatedRoomName = `user_${user.id}_${roomName}`
    
    console.log(`Generating token for user ${user.id} in room ${isolatedRoomName}`)

    // Create access token with user metadata
    const at = new AccessToken(apiKey, apiSecret, {
      identity: participantName,
      ttl: 3600, // 1 hour
      metadata: JSON.stringify({
        userId: user.id,
        certificateId: certificateId || null,
        mode: mode || 'certificate',
        userEmail: user.email,
        timestamp: new Date().toISOString(),
        agent_request: true,  // Always request agent to join
        agent_name: 'electricalcert-local'  // Request specific agent
      }),
    });

    // Add grants for isolated room
    at.addGrant({
      roomJoin: true,
      room: isolatedRoomName,
      canPublish: true,
      canSubscribe: true,
      canPublishData: true,
      canUpdateOwnMetadata: true,
      agent: true,  // Enable agent features
    });

    // Generate token
    const token = at.toJwt();

    return new Response(
      JSON.stringify({ 
        token,
        roomName: isolatedRoomName,
        participantName,
        metadata: {
          userId: user.id,
          certificateId: certificateId || null,
          mode: mode || 'certificate'
        }
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 400,
      }
    );
  }
});