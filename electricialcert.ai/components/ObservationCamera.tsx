import React, { useState, useRef, useEffect } from 'react';
import { geminiService } from '../services/geminiService';
import { eicrInspectionSections } from '../data/eicrObservations';
import { storageService } from '../services/storageService';
import { cssVar } from '../styles/theme';

interface ObservationCameraProps {
  onObservationCaptured: (observation: any, imageData: string) => void;
  onClose: () => void;
  certificateId: string;
}

export const ObservationCamera: React.FC<ObservationCameraProps> = ({
  onObservationCaptured,
  onClose,
  certificateId
}) => {
  const [isCapturing, setIsCapturing] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Check camera permissions
  const checkCameraPermission = async () => {
    try {
      const result = await navigator.permissions.query({ name: 'camera' as PermissionName });
      return result.state;
    } catch (err) {
      // Fallback for browsers that don't support permissions API
      return 'prompt';
    }
  };

  // Start video capture
  const startVideoCapture = async () => {
    setError(null);
    try {
      // Check if getUserMedia is supported
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('Camera API is not supported in this browser. Please use a modern browser like Chrome, Firefox, or Safari.');
      }

      const permissionState = await checkCameraPermission();
      if (permissionState === 'denied') {
        throw new Error('Camera permission was denied. Please enable camera access in your browser settings and refresh the page.');
      }

      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          facingMode: 'environment',
          width: { ideal: 1920 },
          height: { ideal: 1080 }
        } 
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setIsCapturing(true);
    } catch (err: any) {
      console.error('Camera access error:', err);
      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        setError('Camera permission was denied. Please enable camera access in your browser settings:\n\n' +
                'Chrome: Settings → Privacy and security → Site settings → Camera\n' +
                'Firefox: Settings → Privacy & Security → Permissions → Camera\n' +
                'Safari: Settings → Websites → Camera');
      } else if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
        setError('No camera found. Please ensure your device has a camera connected.');
      } else if (err.name === 'NotReadableError' || err.name === 'TrackStartError') {
        setError('Camera is already in use by another application. Please close other apps using the camera.');
      } else {
        setError(err.message || 'Failed to access camera. Please try again.');
      }
    }
  };

  // Stop video capture
  const stopVideoCapture = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setIsCapturing(false);
  };

  // Capture photo from video
  const capturePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const context = canvas.getContext('2d');
    
    if (context) {
      context.drawImage(video, 0, 0, canvas.width, canvas.height);
      const imageData = canvas.toDataURL('image/jpeg', 0.8);
      setCapturedImage(imageData);
      stopVideoCapture();
      analyzeImage(imageData);
    }
  };

  // Handle file upload
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      setError('Please upload a valid image file (JPEG, PNG, or WebP)');
      return;
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      setError('Image file is too large. Please upload an image smaller than 10MB.');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result as string;
      setCapturedImage(base64);
      analyzeImage(base64);
    };
    reader.onerror = () => {
      setError('Failed to read the image file. Please try again.');
    };
    reader.readAsDataURL(file);
  };

  // Analyze image for observations
  const analyzeImage = async (imageData: string) => {
    setIsProcessing(true);
    setError(null);

    try {
      // Extract base64 data
      const base64 = imageData.split(',')[1];

      // Analyze with BS7671 compliance
      const result = await geminiService.analyzeObservationWithBS7671(base64, eicrInspectionSections);

      let parsedResult;
      try {
        parsedResult = typeof result === 'string' ? JSON.parse(result) : result;
      } catch (e) {
        console.error('Failed to parse analysis result:', e);
        parsedResult = {
          observations: [{
            location: 'Unknown',
            description: result,
            suggestedCode: 'FI'
          }]
        };
      }

      setAnalysisResult(parsedResult);

    } catch (error) {
      console.error('Analysis error:', error);
      setError('Failed to analyze image. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  // Apply observation
  const applyObservation = async (obs: any) => {
    try {
      // Upload image to Supabase storage
      const observationId = `obs_${Date.now()}`;
      const { url, error } = await storageService.uploadObservationPhoto(
        capturedImage!,
        certificateId,
        observationId
      );

      if (error) {
        console.error('Failed to upload photo:', error);
        // Continue without photo URL if upload fails
      }

      onObservationCaptured({
        location: obs.location,
        description: obs.description,
        code: obs.code || obs.suggestedCode,
        section: obs.section,
        regulation: obs.regulation,
        remedialAction: obs.remedialAction,
        imageData: capturedImage,
        imageUrl: url
      }, capturedImage!);
    } catch (err) {
      console.error('Error applying observation:', err);
      // Continue even if upload fails
      onObservationCaptured({
        location: obs.location,
        description: obs.description,
        code: obs.code || obs.suggestedCode,
        section: obs.section,
        regulation: obs.regulation,
        remedialAction: obs.remedialAction,
        imageData: capturedImage
      }, capturedImage!);
    }
  };

  // Initialize storage buckets on mount
  useEffect(() => {
    storageService.initializeBuckets();
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopVideoCapture();
    };
  }, []);

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.9)',
      display: 'flex',
      flexDirection: 'column',
      zIndex: 10001,
    }}>
      {/* Header */}
      <div style={{
        backgroundColor: cssVar.sectionHeaderBg,
        color: cssVar.sectionHeaderText,
        padding: '15px 20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <h3 style={{ margin: 0 }}>Capture Observation</h3>
        <button
          onClick={onClose}
          style={{
            backgroundColor: 'transparent',
            border: 'none',
            color: 'white',
            fontSize: '24px',
            cursor: 'pointer',
            padding: '0 10px',
          }}
        >
          ×
        </button>
      </div>

      {/* Content */}
      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        overflow: 'auto',
      }}>
        {error && (
          <div style={{
            backgroundColor: '#fee',
            border: '1px solid #fcc',
            borderRadius: '8px',
            padding: '15px',
            marginBottom: '20px',
            color: '#c00',
            maxWidth: '600px',
            whiteSpace: 'pre-line',
          }}>
            {error}
          </div>
        )}

        {/* Camera/Upload Options */}
        {!capturedImage && !isCapturing && (
          <div style={{
            display: 'flex',
            gap: '20px',
            marginBottom: '30px',
          }}>
            <button
              onClick={startVideoCapture}
              style={{
                padding: '15px 30px',
                backgroundColor: cssVar.primary,
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontSize: '16px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
              }}
            >
              📷 Use Camera
            </button>
            
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              style={{ display: 'none' }}
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              style={{
                padding: '15px 30px',
                backgroundColor: '#28a745',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontSize: '16px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
              }}
            >
              📁 Upload Photo
            </button>
          </div>
        )}

        {/* Video Capture */}
        {isCapturing && (
          <div style={{ textAlign: 'center' }}>
            <video
              ref={videoRef}
              autoPlay
              playsInline
              style={{
                width: '100%',
                maxWidth: '600px',
                borderRadius: '8px',
                marginBottom: '20px',
              }}
            />
            <canvas ref={canvasRef} style={{ display: 'none' }} />
            <button
              onClick={capturePhoto}
              style={{
                padding: '15px 40px',
                backgroundColor: '#ff3b30',
                color: 'white',
                border: 'none',
                borderRadius: '50px',
                fontSize: '18px',
                cursor: 'pointer',
              }}
            >
              📸 Capture
            </button>
          </div>
        )}

        {/* Captured Image & Analysis */}
        {capturedImage && (
          <div style={{ width: '100%', maxWidth: '800px' }}>
            <img
              src={capturedImage}
              alt="Captured observation"
              style={{
                width: '100%',
                maxHeight: '400px',
                objectFit: 'contain',
                borderRadius: '8px',
                marginBottom: '20px',
              }}
            />

            {isProcessing && (
              <div style={{ textAlign: 'center' }}>
                <div className="spinner" style={{ margin: '0 auto 20px' }}></div>
                <p>Analyzing observation for BS7671 compliance...</p>
              </div>
            )}

            {analysisResult && analysisResult.observations && (
              <div style={{
                backgroundColor: '#f8f9fa',
                borderRadius: '8px',
                padding: '20px',
              }}>
                <h4 style={{ margin: '0 0 15px 0' }}>Analysis Results:</h4>
                
                {analysisResult.observations.map((obs: any, index: number) => (
                  <div
                    key={index}
                    style={{
                      border: '1px solid #dee2e6',
                      borderRadius: '6px',
                      padding: '15px',
                      marginBottom: '15px',
                      backgroundColor: 'white',
                    }}
                  >
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      marginBottom: '10px',
                    }}>
                      <h5 style={{ margin: 0 }}>
                        {obs.location || 'General Location'}
                      </h5>
                      <span style={{
                        padding: '4px 12px',
                        borderRadius: '4px',
                        fontSize: '14px',
                        fontWeight: 'bold',
                        backgroundColor: 
                          obs.code === 'C1' || obs.suggestedCode === 'C1' ? '#dc3545' :
                          obs.code === 'C2' || obs.suggestedCode === 'C2' ? '#fd7e14' :
                          obs.code === 'C3' || obs.suggestedCode === 'C3' ? '#6610f2' : '#ffc107',
                        color: 'white',
                      }}>
                        {obs.code || obs.suggestedCode}
                      </span>
                    </div>
                    
                    <p style={{ margin: '10px 0' }}>
                      <strong>Description:</strong> {obs.description}
                    </p>
                    
                    {obs.regulation && (
                      <p style={{ margin: '5px 0', fontSize: '14px', color: '#666' }}>
                        <strong>Regulation:</strong> {obs.regulation}
                      </p>
                    )}
                    
                    {obs.remedialAction && (
                      <p style={{ margin: '5px 0', fontSize: '14px' }}>
                        <strong>Remedial Action:</strong> {obs.remedialAction}
                      </p>
                    )}
                    
                    <button
                      onClick={() => applyObservation(obs)}
                      style={{
                        marginTop: '10px',
                        padding: '8px 20px',
                        backgroundColor: '#28a745',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                      }}
                    >
                      Apply This Observation
                    </button>
                  </div>
                ))}

                <div style={{ marginTop: '20px', display: 'flex', gap: '10px' }}>
                  <button
                    onClick={() => {
                      setCapturedImage(null);
                      setAnalysisResult(null);
                    }}
                    style={{
                      padding: '10px 20px',
                      backgroundColor: '#6c757d',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer',
                    }}
                  >
                    Take Another Photo
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};