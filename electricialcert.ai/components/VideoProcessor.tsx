
import React, { useState, useRef, useEffect, useCallback } from 'react';
import type { CircuitBreaker } from '../types';
import { analyzeVideoFrame } from '../services/geminiService';
import { Spinner } from './Spinner';
import { AIAssistant } from './AIAssistant';

interface VideoProcessorProps {
  onBreakersUpdate: (breakers: CircuitBreaker[]) => void;
  breakers: CircuitBreaker[];
  isParentLoading: boolean;
  setParentLoading: (loading: boolean) => void;
}

export const VideoProcessor: React.FC<VideoProcessorProps> = ({ onBreakersUpdate, breakers, isParentLoading, setParentLoading }) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiMessage, setAiMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isCapturingRef = useRef(false);

  const startCamera = useCallback(async () => {
    setError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Camera access denied:", err);
      setError("Camera access is required for live analysis. Please enable it in your browser settings.");
    }
  }, []);
  
  const stopCamera = () => {
     if (videoRef.current && videoRef.current.srcObject) {
       const stream = videoRef.current.srcObject as MediaStream;
       stream.getTracks().forEach(track => track.stop());
       videoRef.current.srcObject = null;
     }
  };

  useEffect(() => {
    startCamera();
    return () => {
      stopCamera();
    };
  }, [startCamera]);

  const captureAndAnalyzeFrame = useCallback(async () => {
    if (!videoRef.current || !canvasRef.current || isCapturingRef.current) return;

    isCapturingRef.current = true;
    setParentLoading(true);

    const video = videoRef.current;
    const canvas = canvasRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const context = canvas.getContext('2d');
    if(context) {
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
    }
    
    const base64Image = canvas.toDataURL('image/jpeg', 0.7).split(',')[1];

    try {
      const result = await analyzeVideoFrame(base64Image, breakers);
      
      if (result.guidance) {
          setAiMessage(result.guidance);
      }
      
      if (result.breakers && result.breakers.length > 0) {
          onBreakersUpdate(result.breakers);
          const newFoundMessage = `I've identified ${result.breakers.length} new breaker(s).`;
          setAiMessage(currentMessage => currentMessage && currentMessage !== result.guidance ? `${currentMessage} ${newFoundMessage}`: newFoundMessage);
      }
    } catch (err) {
      console.error(err);
      setAiMessage('An error occurred during analysis.');
    } finally {
      isCapturingRef.current = false;
      setParentLoading(false);
    }
  }, [breakers, onBreakersUpdate, setParentLoading]);

  // Effect for continuous analysis loop
  useEffect(() => {
    if (!isAnalyzing) {
        return;
    }

    const intervalId = setInterval(() => {
        if (!isCapturingRef.current) {
            captureAndAnalyzeFrame();
        }
    }, 3000); // Analyze every 3 seconds

    return () => clearInterval(intervalId);
  }, [isAnalyzing, captureAndAnalyzeFrame]);


  const handleStartStop = () => {
      const nextState = !isAnalyzing;
      setIsAnalyzing(nextState);
      if (nextState) {
          onBreakersUpdate([]); // Clear old results
          setAiMessage("Starting analysis... Please point your camera at the board.");
          captureAndAnalyzeFrame();
      } else {
          setAiMessage("Analysis paused.");
      }
  };

  if(error) {
    return <div className="text-center p-8 text-red-400 bg-brand-surface rounded-lg">{error}</div>
  }

  return (
    <div className="space-y-4">
      <div className="relative w-full aspect-video bg-black rounded-lg overflow-hidden shadow-lg">
        <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover"></video>
        <canvas ref={canvasRef} className="hidden"></canvas>
        {isParentLoading && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <Spinner text="Processing frame..."/>
            </div>
        )}
      </div>
      <div className="flex gap-4">
        <button
          onClick={handleStartStop}
          className={`w-full py-3 px-4 font-bold rounded-md transition-colors ${isAnalyzing ? 'bg-yellow-500 hover:bg-yellow-600 text-black' : 'bg-brand-primary hover:bg-blue-500'}`}
        >
          {isAnalyzing ? 'Pause Analysis' : 'Start Live Analysis'}
        </button>
      </div>
      <AIAssistant message={aiMessage} isLoading={isParentLoading} />
    </div>
  );
};