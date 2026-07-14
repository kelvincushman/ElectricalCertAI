import React, { useState, useRef, useCallback } from 'react';
import { CertificateBase } from '../types/certificates';
import { ChatAssistant } from './ChatAssistant';
import { geminiService } from '../services/geminiService';
import { eicrInspectionSections } from '../data/eicrObservations';
import { cssVar } from '../styles/theme';

interface FillWithAIModalProps {
  isOpen: boolean;
  onClose: () => void;
  certificateType: string;
  certificateData: CertificateBase;
  onFieldUpdate: (updates: Record<string, any>) => void;
  currentSection?: string;
}

type AIMode = 'voice' | 'photo' | 'video' | 'chat';

export const FillWithAIModal: React.FC<FillWithAIModalProps> = ({
  isOpen,
  onClose,
  certificateType,
  certificateData,
  onFieldUpdate,
  currentSection
}) => {
  const [activeMode, setActiveMode] = useState<AIMode>('voice');
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingMessage, setProcessingMessage] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [analysisResults, setAnalysisResults] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Handle image upload and analysis
  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setError(null);
    setIsProcessing(true);
    setProcessingMessage('Analyzing distribution board...');

    try {
      // Convert to base64
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64 = reader.result as string;
        setImagePreview(base64);

        try {
          // Analyze image for electrical components
          const prompt = `Analyze this electrical distribution board image and extract:
1. Distribution board name/reference
2. Number of ways/circuits
3. Circuit breakers - for each one identify:
   - Circuit number/reference
   - Type (MCB/RCBO/RCD)
   - Rating in Amps
   - Trip curve (B/C/D)
   - Description if visible
4. Main switch details
5. Any visible labels or circuit descriptions
6. Board manufacturer if visible

Format the response as JSON with the following structure:
{
  "boardName": "string",
  "location": "string",
  "numberOfWays": number,
  "mainSwitch": {
    "rating": "string",
    "type": "string"
  },
  "circuits": [
    {
      "reference": "string",
      "description": "string",
      "deviceType": "MCB/RCBO/RCD",
      "rating": "string",
      "curve": "B/C/D"
    }
  ]
}`;

          // Use the enhanced Gemini service for electrical board analysis
          const boardResult = await geminiService.analyzeElectricalBoardEnhanced(base64.split(',')[1]);
          let parsedBoardResult;
          try {
            parsedBoardResult = typeof boardResult === 'string' ? JSON.parse(boardResult) : boardResult;
          } catch (e) {
            console.error('Failed to parse board analysis:', e);
            parsedBoardResult = { rawText: boardResult };
          }

          // Also analyze for observations if it's an EICR
          let observationResult = null;
          if (certificateType === 'EICR') {
            try {
              const obsResult = await geminiService.analyzeObservationWithBS7671(
                base64.split(',')[1], 
                eicrInspectionSections
              );
              observationResult = typeof obsResult === 'string' ? JSON.parse(obsResult) : obsResult;
            } catch (e) {
              console.error('Failed to analyze observations:', e);
            }
          }

          // Combine results
          const parsedResult = {
            ...parsedBoardResult,
            observationAnalysis: observationResult
          };

          setAnalysisResults(parsedResult);
          setProcessingMessage('Analysis complete! Review and apply the results below.');

        } catch (error) {
          console.error('Image analysis error:', error);
          setError('Failed to analyze image. Please try again.');
        } finally {
          setIsProcessing(false);
        }
      };
      reader.readAsDataURL(file);
    } catch (error) {
      console.error('Image upload error:', error);
      setError('Failed to process image. Please try again.');
      setIsProcessing(false);
    }
  };

  // Apply analysis results to certificate
  const applyAnalysisResults = () => {
    if (!analysisResults) return;

    const updates: Record<string, any> = {};

    // Apply board information
    if (analysisResults.boardName) {
      updates.board_name = analysisResults.boardName;
    }
    if (analysisResults.location) {
      updates.board_location = analysisResults.location;
    }
    if (analysisResults.numberOfWays) {
      updates.number_of_ways = analysisResults.numberOfWays;
    }
    if (analysisResults.mainSwitch) {
      updates.main_switch_rating = analysisResults.mainSwitch.rating;
      updates.main_switch_type = analysisResults.mainSwitch.type;
    }

    // Apply circuit information
    if (analysisResults.circuits && analysisResults.circuits.length > 0) {
      updates.circuits = analysisResults.circuits.map((circuit: any, index: number) => ({
        id: `circuit-${Date.now()}-${index}`,
        circuitDesignation: circuit.reference || `Circuit ${index + 1}`,
        circuitDescription: circuit.description || '$!',
        protectiveDevice: circuit.deviceType !== '$!' ? `${circuit.deviceType}-${circuit.curve || ''}`.trim() : '$!',
        rating: circuit.rating || '$!',
        bsNumber: circuit.bsNumber || '$!',
        rcdType: circuit.deviceType === 'RCBO' || circuit.deviceType === 'RCD' ? 'AC' : '',
        rcdRating: circuit.deviceType === 'RCBO' || circuit.deviceType === 'RCD' ? '30' : '',
      }));
    }

    // Apply observations for EICR
    if (certificateType === 'EICR' && analysisResults.observationAnalysis?.observations) {
      updates.observations = analysisResults.observationAnalysis.observations.map((obs: any, index: number) => ({
        id: `obs-${Date.now()}-${index}`,
        itemNo: `${index + 1}`,
        observationDetails: obs.description,
        location: obs.location || analysisResults.location || '',
        code: obs.suggestedCode,
        remedialAction: obs.remedialAction ? 'YES' : 'NO',
        dbCircuitReference: analysisResults.boardName || 'DB1'
      }));
    }

    onFieldUpdate(updates);
    
    // Show success message
    setProcessingMessage('Results applied to certificate!');
    setTimeout(() => {
      onClose();
    }, 2000);
  };

  // Start video capture
  const startVideoCapture = async () => {
    setError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error('Camera access error:', err);
      setError('Camera access is required. Please enable it in your browser settings.');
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
  };

  // Capture frame from video
  const captureVideoFrame = async () => {
    if (!videoRef.current || !canvasRef.current) return;

    setIsProcessing(true);
    setProcessingMessage('Analyzing video frame...');

    try {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext('2d');

      if (context) {
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        const base64 = canvas.toDataURL('image/jpeg', 0.8);

        // Process the frame similar to image upload
        await handleImageUpload({
          target: {
            files: [await fetch(base64).then(r => r.blob()).then(blob => new File([blob], "frame.jpg", { type: "image/jpeg" }))]
          }
        } as any);
      }
    } catch (error) {
      console.error('Video capture error:', error);
      setError('Failed to capture video frame. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  // Cleanup on unmount
  React.useEffect(() => {
    return () => {
      stopVideoCapture();
    };
  }, []);

  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.8)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 10000,
    }}>
      <div style={{
        backgroundColor: 'white',
        borderRadius: '16px',
        width: '90%',
        maxWidth: '1000px',
        height: '90vh',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
      }}>
        {/* Header */}
        <div style={{
          backgroundColor: cssVar.sectionHeaderBg,
          color: cssVar.sectionHeaderText,
          padding: '20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <div>
            <h2 style={{ margin: 0, fontSize: '24px', marginBottom: '5px' }}>
              AI Assistant - Fill Certificate
            </h2>
            <p style={{ margin: 0, fontSize: '14px', opacity: 0.9 }}>
              Use AI to help fill in your {certificateType} certificate
            </p>
          </div>
          <button
            onClick={onClose}
            style={{
              backgroundColor: 'transparent',
              border: 'none',
              color: 'white',
              fontSize: '28px',
              cursor: 'pointer',
              padding: '0',
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: '50%',
              transition: 'background-color 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
            }}
          >
            ×
          </button>
        </div>

        {/* Mode Selection Tabs */}
        <div style={{
          display: 'flex',
          borderBottom: '1px solid #e0e0e0',
          backgroundColor: '#f5f5f5',
        }}>
          {[
            { mode: 'voice', icon: '🎤', label: 'Voice Assistant' },
            { mode: 'photo', icon: '📷', label: 'Photo Analysis' },
            { mode: 'video', icon: '📹', label: 'Live Camera' },
            { mode: 'chat', icon: '💬', label: 'Chat Assistant' },
          ].map(({ mode, icon, label }) => (
            <button
              key={mode}
              onClick={() => {
                setActiveMode(mode as AIMode);
                setError(null);
                if (mode !== 'video') {
                  stopVideoCapture();
                }
              }}
              style={{
                flex: 1,
                padding: '15px',
                border: 'none',
                backgroundColor: activeMode === mode ? 'white' : 'transparent',
                borderBottom: activeMode === mode ? `3px solid ${cssVar.primary}` : 'none',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '5px',
                transition: 'all 0.2s',
              }}
            >
              <span style={{ fontSize: '24px' }}>{icon}</span>
              <span style={{ 
                fontSize: '14px', 
                fontWeight: activeMode === mode ? 'bold' : 'normal',
                color: activeMode === mode ? cssVar.primary : '#666',
              }}>
                {label}
              </span>
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div style={{
          flex: 1,
          padding: '30px',
          overflow: 'auto',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          {error && (
            <div style={{
              backgroundColor: '#fee',
              border: '1px solid #fcc',
              borderRadius: '8px',
              padding: '15px',
              marginBottom: '20px',
              color: '#c00',
              width: '100%',
              maxWidth: '600px',
            }}>
              {error}
            </div>
          )}

          {/* Voice Mode */}
          {activeMode === 'voice' && (
            <div style={{ width: '100%' }}>
              <h3 style={{ marginBottom: '20px', color: '#333', textAlign: 'center' }}>
                Voice Assistant
              </h3>
              <div style={{ padding: '40px', backgroundColor: '#f5f5f5', borderRadius: '8px', textAlign: 'center' }}>
                <p style={{ marginBottom: '10px', color: '#666' }}>
                  Voice features have been upgraded to LiveKit for better performance.
                </p>
                <p style={{ color: '#666' }}>
                  Use the <strong>Voice AI</strong> toggle in the certificate editor toolbar.
                </p>
              </div>
            </div>
          )}

          {/* Photo Mode */}
          {activeMode === 'photo' && (
            <div style={{ width: '100%', maxWidth: '800px' }}>
              <h3 style={{ marginBottom: '20px', color: '#333', textAlign: 'center' }}>
                Photo Analysis
              </h3>
              <p style={{ marginBottom: '30px', color: '#666', textAlign: 'center' }}>
                Upload a photo of the distribution board to automatically extract circuit information
              </p>
              
              {!imagePreview ? (
                <div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    style={{ display: 'none' }}
                  />
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    style={{
                      width: '100%',
                      padding: '60px',
                      border: `2px dashed ${cssVar.primary}`,
                      borderRadius: '12px',
                      backgroundColor: '#f0f4ff',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '15px',
                      transition: 'all 0.3s',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#e0e8ff';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = '#f0f4ff';
                    }}
                    disabled={isProcessing}
                  >
                    <span style={{ fontSize: '48px' }}>📷</span>
                    <span style={{ fontSize: '18px', fontWeight: 'bold', color: cssVar.primary }}>
                      Click to upload photo
                    </span>
                    <span style={{ fontSize: '14px', color: '#666' }}>
                      or drag and drop an image here
                    </span>
                  </button>
                </div>
              ) : (
                <div>
                  {isProcessing ? (
                    <div style={{ textAlign: 'center' }}>
                      <div className="spinner" style={{ margin: '0 auto 20px' }}></div>
                      <p style={{ color: '#666' }}>{processingMessage}</p>
                    </div>
                  ) : (
                    <>
                      <img 
                        src={imagePreview} 
                        alt="Distribution board" 
                        style={{ 
                          width: '100%', 
                          maxHeight: '400px', 
                          objectFit: 'contain',
                          borderRadius: '8px',
                          marginBottom: '20px',
                        }} 
                      />
                      
                      {analysisResults && (
                        <div style={{
                          backgroundColor: '#f5f5f5',
                          borderRadius: '8px',
                          padding: '20px',
                          marginBottom: '20px',
                        }}>
                          <h4 style={{ margin: '0 0 15px 0', color: '#333' }}>
                            Analysis Results:
                          </h4>
                          
                          {analysisResults.boardName && (
                            <p><strong>Board Name:</strong> {analysisResults.boardName}</p>
                          )}
                          {analysisResults.numberOfWays && (
                            <p><strong>Number of Ways:</strong> {analysisResults.numberOfWays}</p>
                          )}
                          {analysisResults.mainSwitch && (
                            <p><strong>Main Switch:</strong> {analysisResults.mainSwitch.rating} {analysisResults.mainSwitch.type}</p>
                          )}
                          
                          {analysisResults.circuits && analysisResults.circuits.length > 0 && (
                            <>
                              <h5 style={{ margin: '15px 0 10px 0' }}>Detected Circuits:</h5>
                              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                <thead>
                                  <tr style={{ backgroundColor: '#e0e0e0' }}>
                                    <th style={{ padding: '8px', textAlign: 'left' }}>Ref</th>
                                    <th style={{ padding: '8px', textAlign: 'left' }}>Description</th>
                                    <th style={{ padding: '8px', textAlign: 'left' }}>Type</th>
                                    <th style={{ padding: '8px', textAlign: 'left' }}>Rating</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {analysisResults.circuits.map((circuit: any, index: number) => (
                                    <tr key={index} style={{ borderBottom: '1px solid #e0e0e0' }}>
                                      <td style={{ padding: '8px' }}>{circuit.reference}</td>
                                      <td style={{ padding: '8px' }}>{circuit.description}</td>
                                      <td style={{ padding: '8px' }}>{circuit.deviceType}</td>
                                      <td style={{ padding: '8px' }}>{circuit.rating}</td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </>
                          )}
                          
                          {analysisResults.observationAnalysis?.observations && analysisResults.observationAnalysis.observations.length > 0 && (
                            <>
                              <h5 style={{ margin: '15px 0 10px 0' }}>Detected Observations:</h5>
                              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                <thead>
                                  <tr style={{ backgroundColor: '#e0e0e0' }}>
                                    <th style={{ padding: '8px', textAlign: 'left' }}>Code</th>
                                    <th style={{ padding: '8px', textAlign: 'left' }}>Location</th>
                                    <th style={{ padding: '8px', textAlign: 'left' }}>Description</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {analysisResults.observationAnalysis.observations.map((obs: any, index: number) => (
                                    <tr key={index} style={{ borderBottom: '1px solid #e0e0e0' }}>
                                      <td style={{ 
                                        padding: '8px',
                                        fontWeight: 'bold',
                                        color: obs.suggestedCode === 'C1' ? '#dc3545' :
                                               obs.suggestedCode === 'C2' ? '#fd7e14' :
                                               obs.suggestedCode === 'C3' ? '#6610f2' : '#ffc107'
                                      }}>
                                        {obs.suggestedCode}
                                      </td>
                                      <td style={{ padding: '8px' }}>{obs.location}</td>
                                      <td style={{ padding: '8px' }}>{obs.description}</td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                              {analysisResults.observationAnalysis.summary && (
                                <div style={{ marginTop: '10px', padding: '10px', backgroundColor: '#f8f9fa', borderRadius: '4px' }}>
                                  <strong>Overall Assessment:</strong> {analysisResults.observationAnalysis.summary.overallAssessment}
                                  <br />
                                  <small>
                                    C1: {analysisResults.observationAnalysis.summary.c1Count} | 
                                    C2: {analysisResults.observationAnalysis.summary.c2Count} | 
                                    C3: {analysisResults.observationAnalysis.summary.c3Count} | 
                                    FI: {analysisResults.observationAnalysis.summary.fiCount}
                                  </small>
                                </div>
                              )}
                            </>
                          )}
                          
                          <div style={{ marginTop: '20px', display: 'flex', gap: '10px' }}>
                            <button
                              onClick={applyAnalysisResults}
                              style={{
                                flex: 1,
                                padding: '12px',
                                backgroundColor: cssVar.primary,
                                color: 'white',
                                border: 'none',
                                borderRadius: '6px',
                                fontWeight: 'bold',
                                cursor: 'pointer',
                              }}
                            >
                              Apply to Certificate
                            </button>
                            <button
                              onClick={() => {
                                setImagePreview(null);
                                setAnalysisResults(null);
                              }}
                              style={{
                                padding: '12px 20px',
                                backgroundColor: '#f5f5f5',
                                color: '#333',
                                border: '1px solid #ddd',
                                borderRadius: '6px',
                                cursor: 'pointer',
                              }}
                            >
                              Try Another Photo
                            </button>
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Video Mode */}
          {activeMode === 'video' && (
            <div style={{ width: '100%', maxWidth: '800px' }}>
              <h3 style={{ marginBottom: '20px', color: '#333', textAlign: 'center' }}>
                Live Camera Analysis
              </h3>
              <p style={{ marginBottom: '30px', color: '#666', textAlign: 'center' }}>
                Point your camera at the distribution board and capture to analyze
              </p>
              
              <div style={{ position: 'relative', marginBottom: '20px' }}>
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  style={{
                    width: '100%',
                    maxHeight: '400px',
                    backgroundColor: '#000',
                    borderRadius: '8px',
                  }}
                  onLoadedMetadata={() => {
                    if (activeMode === 'video') {
                      startVideoCapture();
                    }
                  }}
                />
                <canvas
                  ref={canvasRef}
                  style={{ display: 'none' }}
                />
              </div>
              
              <button
                onClick={captureVideoFrame}
                disabled={isProcessing}
                style={{
                  width: '100%',
                  padding: '15px',
                  backgroundColor: cssVar.primary,
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '16px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                }}
              >
                {isProcessing ? (
                  <>
                    <div className="spinner" style={{ width: '20px', height: '20px' }}></div>
                    Processing...
                  </>
                ) : (
                  <>
                    📸 Capture & Analyze
                  </>
                )}
              </button>
            </div>
          )}

          {/* Chat Mode */}
          {activeMode === 'chat' && (
            <ChatAssistant
              certificateType={certificateType}
              certificateData={certificateData}
              onFieldUpdate={onFieldUpdate}
              currentSection={currentSection}
            />
          )}
        </div>

        {/* Footer */}
        <div style={{
          padding: '20px',
          borderTop: '1px solid #e0e0e0',
          backgroundColor: '#f5f5f5',
          textAlign: 'center',
        }}>
          <p style={{ margin: 0, fontSize: '12px', color: '#666' }}>
            AI features use credits. Voice: 1 credit/min, Photo: 2 credits, Video: 3 credits
          </p>
        </div>
      </div>
    </div>
  );
};