import React, { useState, useEffect } from 'react';
import { Icon } from './Icon';

interface PermissionsPromptProps {
  onPermissionsGranted: () => void;
}

export const PermissionsPrompt: React.FC<PermissionsPromptProps> = ({ onPermissionsGranted }) => {
  const [micPermission, setMicPermission] = useState<'granted' | 'denied' | 'prompt'>('prompt');
  const [audioPermission, setAudioPermission] = useState<'granted' | 'denied' | 'prompt'>('prompt');
  const [isChecking, setIsChecking] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Check for existing permissions
  useEffect(() => {
    if (navigator.permissions) {
      navigator.permissions.query({ name: 'microphone' as PermissionName })
        .then((result) => {
          setMicPermission(result.state as 'granted' | 'denied' | 'prompt');
        })
        .catch(() => {
          // Fallback if permissions API doesn't support this query
          setMicPermission('prompt');
        });
    }
  }, []);

  const requestPermissions = async () => {
    setIsChecking(true);
    setError(null);

    try {
      // First, try to play a silent audio to get audio permission
      // Create an empty audio buffer with no sound
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const buffer = audioContext.createBuffer(1, 1, 22050);
      const source = audioContext.createBufferSource();
      source.buffer = buffer;
      source.connect(audioContext.destination);
      
      try {
        source.start(0);
        setAudioPermission('granted');
        console.log('Audio playback permission granted');
      } catch (e) {
        console.error('Error getting audio playback permission:', e);
        setAudioPermission('denied');
      }

      // Next, request microphone permission
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      
      // If we get here, permission was granted
      setMicPermission('granted');
      console.log('Microphone permission granted');
      
      // Stop the microphone stream after permission is granted
      stream.getTracks().forEach(track => track.stop());
      
      // Now we have both permissions, call the callback
      if (audioPermission === 'granted') {
        onPermissionsGranted();
      }
    } catch (err) {
      console.error('Error getting permissions:', err);
      setMicPermission('denied');
      setError('Could not access microphone. Please grant permission in your browser settings.');
    } finally {
      setIsChecking(false);
    }
  };

  // If both permissions are already granted, call the callback
  useEffect(() => {
    if (micPermission === 'granted' && audioPermission === 'granted') {
      onPermissionsGranted();
    }
  }, [micPermission, audioPermission, onPermissionsGranted]);

  return (
    <div className="bg-gray-800 p-8 rounded-xl shadow-lg max-w-xl mx-auto text-center">
      <div className="mb-6 flex justify-center">
        <div className="w-16 h-16 bg-brand-primary rounded-full flex items-center justify-center">
          <Icon icon="microphone" className="w-8 h-8 text-white" />
        </div>
      </div>
      
      <h2 className="text-2xl font-bold mb-2">Voice Permissions Required</h2>
      <p className="text-gray-300 mb-4">
        Sparky, your electrical assistant, needs microphone access for voice input and audio permissions for voice responses.
      </p>
      
      <div className="flex flex-col gap-3 mb-6">
        <div className="flex items-center gap-3 p-3 bg-gray-700 rounded-lg">
          <span className={`w-3 h-3 rounded-full ${
            micPermission === 'granted' ? 'bg-green-500' : 
            micPermission === 'denied' ? 'bg-red-500' : 'bg-yellow-500'
          }`}></span>
          <span>Microphone Access</span>
          <span className="ml-auto">
            {micPermission === 'granted' ? '✓ Granted' : 
             micPermission === 'denied' ? '✗ Denied' : 'Required'}
          </span>
        </div>
        
        <div className="flex items-center gap-3 p-3 bg-gray-700 rounded-lg">
          <span className={`w-3 h-3 rounded-full ${
            audioPermission === 'granted' ? 'bg-green-500' : 
            audioPermission === 'denied' ? 'bg-red-500' : 'bg-yellow-500'
          }`}></span>
          <span>Audio Playback</span>
          <span className="ml-auto">
            {audioPermission === 'granted' ? '✓ Granted' : 
             audioPermission === 'denied' ? '✗ Denied' : 'Required'}
          </span>
        </div>
      </div>
      
      {error && (
        <div className="p-3 bg-red-900/30 text-red-200 rounded-lg mb-6">
          {error}
        </div>
      )}
      
      <button
        onClick={requestPermissions}
        disabled={isChecking || (micPermission === 'granted' && audioPermission === 'granted')}
        className="px-6 py-3 bg-brand-primary hover:bg-blue-500 rounded-md transition-colors font-bold w-full disabled:bg-gray-600 disabled:opacity-70"
      >
        {isChecking ? (
          <span className="flex items-center justify-center gap-2">
            <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></span>
            Requesting Permissions...
          </span>
        ) : micPermission === 'granted' && audioPermission === 'granted' ? (
          'All Permissions Granted ✓'
        ) : (
          'Grant Voice Permissions'
        )}
      </button>
      
      <p className="mt-4 text-sm text-gray-400">
        These permissions are required for the voice conversation with Sparky, your electrical assistant.
      </p>
    </div>
  );
};
