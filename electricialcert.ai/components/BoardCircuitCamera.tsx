import React, { useState, useRef, useEffect } from 'react';
import { circuitDetectionService, EnrichedBoardAnalysis } from '../services/circuitDetectionService';
import { storageService } from '../services/storageService';
import { cssVar } from '../styles/theme';

interface BoardCircuitCameraProps {
  onCircuitsIdentified: (circuits: any[], boardInfo: any) => void;
  onClose: () => void;
  certificateId: string;
  certificateType: string;
}

export const BoardCircuitCamera: React.FC<BoardCircuitCameraProps> = ({
  onCircuitsIdentified,
  onClose,
  certificateId,
  certificateType
}) => {
  const [isCapturing, setIsCapturing] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const [visionProvider, setVisionProvider] = useState<'gemini' | 'claude'>('gemini');
  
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

  // Analyze image for circuits using two-stage AI detection
  const analyzeImage = async (imageData: string) => {
    setIsProcessing(true);
    setError(null);

    try {
      // Extract base64 data (remove data URL prefix if present)
      const base64 = imageData.includes(',') ? imageData.split(',')[1] : imageData;

      // Use two-stage circuit detection service
      // Stage 1: Visual analysis via selected provider (Gemini or Claude)
      // Stage 2: Data enrichment with BS standards and Max Zs calculation
      const result: EnrichedBoardAnalysis = await circuitDetectionService.analyzeBoard(base64, visionProvider);

      // Show warnings if any
      if (result.warnings && result.warnings.length > 0) {
        console.warn('Detection warnings:', result.warnings);
      }

      // Transform to display format (add 'A' suffix to ratings for display)
      const displayResult = {
        ...result,
        circuits: result.circuits.map(circuit => ({
          ...circuit,
          rating: circuit.rating !== '$!' ? `${circuit.rating}A` : circuit.rating,
        }))
      };

      setAnalysisResult(displayResult);

    } catch (error: any) {
      console.error('Analysis error:', error);
      const errorMessage = error?.message?.includes('429')
        ? 'AI service is temporarily busy. Please wait a moment and try again.'
        : 'Failed to analyze image. Please try again with a clearer photo.';
      setError(errorMessage);
    } finally {
      setIsProcessing(false);
    }
  };

  // Apply circuits to certificate
  const applyCircuits = async () => {
    if (!analysisResult) return;

    // Store image as base64 in certificate data (fallback when S3 not available)
    // Compress image for storage (reduce quality to save space)
    let compressedImage = capturedImage;
    if (capturedImage) {
      try {
        // Create a canvas to compress the image
        const img = new Image();
        img.src = capturedImage;
        await new Promise((resolve) => { img.onload = resolve; });

        const canvas = document.createElement('canvas');
        const maxSize = 800; // Max dimension
        let width = img.width;
        let height = img.height;

        if (width > height && width > maxSize) {
          height = (height * maxSize) / width;
          width = maxSize;
        } else if (height > maxSize) {
          width = (width * maxSize) / height;
          height = maxSize;
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(img, 0, 0, width, height);
        compressedImage = canvas.toDataURL('image/jpeg', 0.6); // 60% quality
      } catch (err) {
        console.warn('Image compression failed, using original:', err);
      }
    }

    const boardInfo = {
      boardName: analysisResult.boardName,
      location: analysisResult.location,
      numberOfWays: analysisResult.numberOfWays,
      mainSwitch: analysisResult.mainSwitch,
      rcdProtection: analysisResult.rcdProtection,
      boardImage: compressedImage, // Store compressed base64 image directly
      capturedAt: new Date().toISOString()
    };

    onCircuitsIdentified(analysisResult.circuits || [], boardInfo);
  };

  // Edit circuit detail
  const editCircuit = (index: number, field: string, value: string) => {
    if (!analysisResult) return;
    
    const updatedCircuits = [...(analysisResult.circuits || [])];
    updatedCircuits[index] = {
      ...updatedCircuits[index],
      [field]: value
    };
    
    setAnalysisResult({
      ...analysisResult,
      circuits: updatedCircuits
    });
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
        <h3 style={{ margin: 0 }}>Capture Distribution Board</h3>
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
          <div>
            <p style={{
              textAlign: 'center',
              marginBottom: '20px',
              color: 'white',
              fontSize: '18px',
            }}>
              Take a clear photo of the distribution board showing all circuit breakers and labels
            </p>

            {/* AI Provider Toggle */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              marginBottom: '20px',
              padding: '10px',
              backgroundColor: 'rgba(255,255,255,0.1)',
              borderRadius: '8px',
            }}>
              <span style={{ color: 'white', fontSize: '14px' }}>AI Provider:</span>
              <button
                onClick={() => setVisionProvider('gemini')}
                style={{
                  padding: '8px 16px',
                  backgroundColor: visionProvider === 'gemini' ? '#4285f4' : 'rgba(255,255,255,0.2)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontWeight: visionProvider === 'gemini' ? 'bold' : 'normal',
                }}
              >
                Gemini
              </button>
              <button
                onClick={() => setVisionProvider('claude')}
                style={{
                  padding: '8px 16px',
                  backgroundColor: visionProvider === 'claude' ? '#cc785c' : 'rgba(255,255,255,0.2)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontWeight: visionProvider === 'claude' ? 'bold' : 'normal',
                }}
              >
                Claude
              </button>
            </div>

            <div style={{
              display: 'flex',
              gap: '20px',
              justifyContent: 'center',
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
          <div style={{ width: '100%', maxWidth: '1000px' }}>
            <img
              src={capturedImage}
              alt="Distribution board"
              style={{
                width: '100%',
                maxHeight: '400px',
                objectFit: 'contain',
                borderRadius: '8px',
                marginBottom: '20px',
              }}
            />

            {isProcessing && (
              <div style={{ textAlign: 'center', color: 'white' }}>
                <div className="spinner" style={{ margin: '0 auto 20px' }}></div>
                <p>Analyzing distribution board and identifying circuits...</p>
              </div>
            )}

            {analysisResult && (
              <div style={{
                backgroundColor: '#f8f9fa',
                borderRadius: '8px',
                padding: '20px',
              }}>
                {/* Board Information */}
                <div style={{ marginBottom: '20px' }}>
                  <h4 style={{ margin: '0 0 10px 0' }}>Board Information:</h4>
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '15px',
                  }}>
                    <div>
                      <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                        Board Name:
                      </label>
                      <input
                        type="text"
                        value={analysisResult.boardName || ''}
                        onChange={(e) => setAnalysisResult({
                          ...analysisResult,
                          boardName: e.target.value
                        })}
                        style={{
                          width: '100%',
                          padding: '8px',
                          border: '1px solid #ddd',
                          borderRadius: '4px',
                        }}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                        Location:
                      </label>
                      <input
                        type="text"
                        value={analysisResult.location || ''}
                        onChange={(e) => setAnalysisResult({
                          ...analysisResult,
                          location: e.target.value
                        })}
                        style={{
                          width: '100%',
                          padding: '8px',
                          border: '1px solid #ddd',
                          borderRadius: '4px',
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Analysis Quality Indicator */}
                {analysisResult.analysisQuality && (
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    marginBottom: '15px',
                    padding: '10px',
                    backgroundColor: analysisResult.analysisQuality === 'good' ? '#d4edda' :
                                    analysisResult.analysisQuality === 'fair' ? '#fff3cd' : '#f8d7da',
                    borderRadius: '4px',
                  }}>
                    <span style={{ fontWeight: 'bold' }}>Image Quality:</span>
                    <span style={{ textTransform: 'capitalize' }}>{analysisResult.analysisQuality}</span>
                    {analysisResult.mainSwitch?.position && (
                      <>
                        <span style={{ marginLeft: '20px', fontWeight: 'bold' }}>Main Switch:</span>
                        <span style={{ textTransform: 'capitalize' }}>{analysisResult.mainSwitch.position}</span>
                      </>
                    )}
                  </div>
                )}

                {/* Warnings */}
                {analysisResult.warnings && analysisResult.warnings.length > 0 && (
                  <div style={{
                    backgroundColor: '#fff3cd',
                    border: '1px solid #ffc107',
                    borderRadius: '4px',
                    padding: '10px',
                    marginBottom: '15px',
                  }}>
                    <strong>Notes:</strong>
                    <ul style={{ margin: '5px 0 0 20px', padding: 0 }}>
                      {analysisResult.warnings.map((warning: string, i: number) => (
                        <li key={i}>{warning}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Circuits */}
                <h4 style={{ margin: '20px 0 10px 0' }}>Identified Circuits:</h4>

                {/* Mobile-friendly card view for smaller screens */}
                <div className="circuit-results-container">
                  {/* Desktop Table View */}
                  <div className="desktop-table-view" style={{ overflowX: 'auto' }}>
                    <table style={{
                      width: '100%',
                      borderCollapse: 'collapse',
                      backgroundColor: 'white',
                    }}>
                      <thead>
                        <tr style={{ backgroundColor: '#e9ecef' }}>
                          <th style={{ padding: '10px', textAlign: 'left', borderBottom: '2px solid #dee2e6', width: '60px' }}>
                            Ref
                          </th>
                          <th style={{ padding: '10px', textAlign: 'left', borderBottom: '2px solid #dee2e6' }}>
                            Description
                          </th>
                          <th style={{ padding: '10px', textAlign: 'left', borderBottom: '2px solid #dee2e6', width: '80px' }}>
                            Type
                          </th>
                          <th style={{ padding: '10px', textAlign: 'left', borderBottom: '2px solid #dee2e6', width: '70px' }}>
                            Rating
                          </th>
                          <th style={{ padding: '10px', textAlign: 'left', borderBottom: '2px solid #dee2e6', width: '90px' }}>
                            Curve
                          </th>
                          <th style={{ padding: '10px', textAlign: 'left', borderBottom: '2px solid #dee2e6' }}>
                            BS Number
                          </th>
                          <th style={{ padding: '10px', textAlign: 'center', borderBottom: '2px solid #dee2e6', width: '80px' }}>
                            Max Zs
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {(analysisResult.circuits || []).map((circuit: any, index: number) => {
                          // Calculate data completeness percentage for the row
                          const calculateDataCompleteness = () => {
                            if (circuit.isSpare || circuit.deviceType === 'SPARE') {
                              return 100; // SPARE positions are always complete
                            }
                            const fields = [
                              circuit.description,
                              circuit.deviceType,
                              circuit.rating,
                              circuit.curve,
                              circuit.bsNumber
                            ];
                            const totalFields = fields.length;
                            const filledFields = fields.filter(f => f && f !== '$!' && f !== '?').length;
                            return (filledFields / totalFields) * 100;
                          };

                          // Determine row background color based on data completeness percentage
                          const getRowStyle = () => {
                            if (circuit.isSpare || circuit.deviceType === 'SPARE') {
                              return { backgroundColor: '#e9ecef', borderLeft: '4px solid #6c757d' }; // Grey for SPARE
                            }
                            const completeness = calculateDataCompleteness();
                            if (completeness >= 70) {
                              return { backgroundColor: '#d4edda', borderLeft: '4px solid #28a745' }; // Green (>= 70%)
                            }
                            if (completeness >= 50) {
                              return { backgroundColor: '#fff3cd', borderLeft: '4px solid #ffc107' }; // Amber (50-70%)
                            }
                            return { backgroundColor: '#f8d7da', borderLeft: '4px solid #dc3545' }; // Red (< 50%)
                          };

                          const rowStyle = getRowStyle();
                          const isSpare = circuit.isSpare || circuit.deviceType === 'SPARE';
                          const completeness = calculateDataCompleteness();

                          return (
                            <tr key={index} style={rowStyle}>
                              <td style={{ padding: '10px 8px', borderBottom: '1px solid #dee2e6' }}>
                                <span style={{
                                  fontWeight: 'bold',
                                  fontSize: '14px',
                                  color: isSpare ? '#6c757d' : '#333'
                                }}>
                                  {circuit.reference || '-'}
                                </span>
                              </td>
                              <td style={{ padding: '10px 8px', borderBottom: '1px solid #dee2e6' }}>
                                {isSpare ? (
                                  <span style={{ color: '#6c757d', fontStyle: 'italic' }}>SPARE</span>
                                ) : (
                                  <input
                                    type="text"
                                    value={circuit.description || ''}
                                    onChange={(e) => editCircuit(index, 'description', e.target.value)}
                                    style={{
                                      width: '100%',
                                      padding: '6px 8px',
                                      border: circuit.description === '$!' ? '2px solid #dc3545' : '1px solid #ddd',
                                      borderRadius: '4px',
                                      backgroundColor: circuit.description === '$!' ? '#f8d7da' : 'white',
                                      fontSize: '14px',
                                    }}
                                    placeholder={circuit.description === '$!' ? 'Enter description' : ''}
                                  />
                                )}
                              </td>
                              <td style={{ padding: '10px 8px', borderBottom: '1px solid #dee2e6' }}>
                                {isSpare ? (
                                  <span style={{ color: '#6c757d' }}>-</span>
                                ) : (
                                  <select
                                    value={circuit.deviceType || ''}
                                    onChange={(e) => editCircuit(index, 'deviceType', e.target.value)}
                                    style={{
                                      width: '100%',
                                      padding: '6px 4px',
                                      border: circuit.deviceType === '$!' ? '2px solid #dc3545' : '1px solid #ddd',
                                      borderRadius: '4px',
                                      backgroundColor: circuit.deviceType === '$!' ? '#f8d7da' : 'white',
                                      fontSize: '13px',
                                    }}
                                  >
                                    <option value="$!">Select...</option>
                                    <option value="MCB">MCB</option>
                                    <option value="RCBO">RCBO</option>
                                    <option value="RCD">RCD</option>
                                    <option value="TP_MCB">TP MCB</option>
                                    <option value="Fuse">Fuse</option>
                                    <option value="AFDD">AFDD</option>
                                  </select>
                                )}
                              </td>
                              <td style={{ padding: '10px 8px', borderBottom: '1px solid #dee2e6' }}>
                                {isSpare ? (
                                  <span style={{ color: '#6c757d' }}>N/A</span>
                                ) : (
                                  <input
                                    type="text"
                                    value={circuit.rating || ''}
                                    onChange={(e) => editCircuit(index, 'rating', e.target.value)}
                                    style={{
                                      width: '100%',
                                      padding: '6px 8px',
                                      border: circuit.rating === '$!' ? '2px solid #dc3545' : '1px solid #ddd',
                                      borderRadius: '4px',
                                      backgroundColor: circuit.rating === '$!' ? '#f8d7da' : 'white',
                                      fontSize: '14px',
                                      textAlign: 'center',
                                    }}
                                    placeholder={circuit.rating === '$!' ? '32A' : ''}
                                  />
                                )}
                              </td>
                              <td style={{ padding: '10px 8px', borderBottom: '1px solid #dee2e6' }}>
                                {isSpare ? (
                                  <span style={{ color: '#6c757d' }}>N/A</span>
                                ) : (
                                  <select
                                    value={circuit.curve || ''}
                                    onChange={(e) => editCircuit(index, 'curve', e.target.value)}
                                    style={{
                                      width: '100%',
                                      padding: '6px 4px',
                                      border: circuit.curve === '$!' ? '2px solid #dc3545' : '1px solid #ddd',
                                      borderRadius: '4px',
                                      backgroundColor: circuit.curve === '$!' ? '#f8d7da' : 'white',
                                      fontSize: '13px',
                                    }}
                                  >
                                    <option value="$!">?</option>
                                    <option value="N/A">N/A</option>
                                    <optgroup label="Modern (BS EN 60898)">
                                      <option value="B">B</option>
                                      <option value="C">C</option>
                                      <option value="D">D</option>
                                    </optgroup>
                                    <optgroup label="Legacy (BS 3871)">
                                      <option value="1 (legacy)">Type 1</option>
                                      <option value="2 (legacy)">Type 2</option>
                                      <option value="3 (legacy)">Type 3</option>
                                      <option value="M (legacy)">Type M</option>
                                    </optgroup>
                                  </select>
                                )}
                              </td>
                              <td style={{ padding: '10px 8px', borderBottom: '1px solid #dee2e6' }}>
                                {isSpare ? (
                                  <span style={{ color: '#6c757d' }}>N/A</span>
                                ) : (
                                  <input
                                    type="text"
                                    value={circuit.bsNumber || ''}
                                    onChange={(e) => editCircuit(index, 'bsNumber', e.target.value)}
                                    style={{
                                      width: '100%',
                                      padding: '6px 8px',
                                      border: circuit.bsNumber === '$!' ? '2px solid #dc3545' : '1px solid #ddd',
                                      borderRadius: '4px',
                                      backgroundColor: circuit.bsNumber === '$!' ? '#f8d7da' : 'white',
                                      fontSize: '13px',
                                    }}
                                    placeholder={circuit.bsNumber === '$!' ? 'BS EN...' : ''}
                                  />
                                )}
                              </td>
                              <td style={{ padding: '10px 8px', borderBottom: '1px solid #dee2e6', textAlign: 'center' }}>
                                {isSpare ? (
                                  <span style={{ color: '#6c757d' }}>-</span>
                                ) : circuit.maxZs !== null && circuit.maxZs !== undefined ? (
                                  <span style={{ fontFamily: 'monospace', fontWeight: '500' }}>{circuit.maxZs.toFixed(2)}Ω</span>
                                ) : (
                                  <span style={{ color: '#999' }}>-</span>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                  {/* Mobile Card View */}
                  <div className="mobile-card-view" style={{ display: 'none' }}>
                    {(analysisResult.circuits || []).map((circuit: any, index: number) => {
                      const isSpare = circuit.isSpare || circuit.deviceType === 'SPARE';

                      // Calculate data completeness percentage
                      const calculateCompleteness = () => {
                        if (isSpare) return 100;
                        const fields = [circuit.description, circuit.deviceType, circuit.rating, circuit.curve, circuit.bsNumber];
                        const filledFields = fields.filter(f => f && f !== '$!' && f !== '?').length;
                        return (filledFields / fields.length) * 100;
                      };

                      const completeness = calculateCompleteness();

                      // Determine card color based on data completeness percentage
                      const getCardStyle = () => {
                        if (isSpare) {
                          return {
                            backgroundColor: '#f0f0f0',
                            borderLeft: '6px solid #6c757d',
                            borderColor: '#6c757d'
                          };
                        }
                        if (completeness >= 70) {
                          return {
                            backgroundColor: '#d4edda',
                            borderLeft: '6px solid #28a745',
                            borderColor: '#28a745'
                          };
                        }
                        if (completeness >= 50) {
                          return {
                            backgroundColor: '#fff3cd',
                            borderLeft: '6px solid #ffc107',
                            borderColor: '#ffc107'
                          };
                        }
                        return {
                          backgroundColor: '#f8d7da',
                          borderLeft: '6px solid #dc3545',
                          borderColor: '#dc3545'
                        };
                      };

                      const cardStyle = getCardStyle();

                      return (
                        <div key={index} style={{
                          ...cardStyle,
                          borderRadius: '8px',
                          padding: '12px',
                          marginBottom: '10px',
                          border: `1px solid ${cardStyle.borderColor}`,
                        }}>
                          {/* Card Header with Ref and Status Icon */}
                          <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginBottom: '10px',
                            borderBottom: '1px solid rgba(0,0,0,0.1)',
                            paddingBottom: '8px'
                          }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                              <span style={{
                                fontWeight: 'bold',
                                fontSize: '18px',
                                backgroundColor: isSpare ? '#6c757d' :
                                               circuit.confidence === 'high' ? '#28a745' :
                                               circuit.confidence === 'medium' ? '#ffc107' : '#dc3545',
                                color: 'white',
                                padding: '4px 10px',
                                borderRadius: '4px',
                                minWidth: '40px',
                                textAlign: 'center'
                              }}>
                                {circuit.reference || '-'}
                              </span>
                              <span style={{ fontWeight: '500', fontSize: '15px' }}>
                                {isSpare ? 'SPARE' : (circuit.description || 'No description')}
                              </span>
                            </div>
                            {/* Status Icon */}
                            <div style={{
                              fontSize: '24px',
                              lineHeight: 1,
                            }}>
                              {isSpare ? '⬜' :
                               completeness >= 70 ? '✅' :
                               completeness >= 50 ? '⚠️' : '❌'}
                            </div>
                          </div>

                          {/* Card Body - Circuit Details */}
                          {!isSpare && (
                            <div style={{
                              display: 'grid',
                              gridTemplateColumns: 'repeat(2, 1fr)',
                              gap: '8px',
                              fontSize: '13px'
                            }}>
                              <div>
                                <label style={{ fontWeight: '600', color: '#555' }}>Type:</label>
                                <select
                                  value={circuit.deviceType || ''}
                                  onChange={(e) => editCircuit(index, 'deviceType', e.target.value)}
                                  style={{
                                    width: '100%',
                                    padding: '8px',
                                    border: '1px solid #ddd',
                                    borderRadius: '4px',
                                    backgroundColor: 'white',
                                    marginTop: '2px',
                                  }}
                                >
                                  <option value="$!">Select...</option>
                                  <option value="MCB">MCB</option>
                                  <option value="RCBO">RCBO</option>
                                  <option value="RCD">RCD</option>
                                  <option value="TP_MCB">TP MCB</option>
                                  <option value="Fuse">Fuse</option>
                                </select>
                              </div>
                              <div>
                                <label style={{ fontWeight: '600', color: '#555' }}>Rating:</label>
                                <input
                                  type="text"
                                  value={circuit.rating || ''}
                                  onChange={(e) => editCircuit(index, 'rating', e.target.value)}
                                  style={{
                                    width: '100%',
                                    padding: '8px',
                                    border: '1px solid #ddd',
                                    borderRadius: '4px',
                                    marginTop: '2px',
                                  }}
                                  placeholder="32A"
                                />
                              </div>
                              <div>
                                <label style={{ fontWeight: '600', color: '#555' }}>Curve:</label>
                                <select
                                  value={circuit.curve || ''}
                                  onChange={(e) => editCircuit(index, 'curve', e.target.value)}
                                  style={{
                                    width: '100%',
                                    padding: '8px',
                                    border: '1px solid #ddd',
                                    borderRadius: '4px',
                                    backgroundColor: 'white',
                                    marginTop: '2px',
                                  }}
                                >
                                  <option value="$!">?</option>
                                  <option value="B">B</option>
                                  <option value="C">C</option>
                                  <option value="D">D</option>
                                </select>
                              </div>
                              <div>
                                <label style={{ fontWeight: '600', color: '#555' }}>Max Zs:</label>
                                <div style={{
                                  padding: '8px',
                                  backgroundColor: 'rgba(255,255,255,0.7)',
                                  borderRadius: '4px',
                                  marginTop: '2px',
                                  fontFamily: 'monospace',
                                  fontWeight: '500',
                                }}>
                                  {circuit.maxZs ? `${circuit.maxZs.toFixed(2)}Ω` : '-'}
                                </div>
                              </div>
                              <div style={{ gridColumn: 'span 2' }}>
                                <label style={{ fontWeight: '600', color: '#555' }}>BS Number:</label>
                                <input
                                  type="text"
                                  value={circuit.bsNumber || ''}
                                  onChange={(e) => editCircuit(index, 'bsNumber', e.target.value)}
                                  style={{
                                    width: '100%',
                                    padding: '8px',
                                    border: '1px solid #ddd',
                                    borderRadius: '4px',
                                    marginTop: '2px',
                                  }}
                                  placeholder="BS EN 60898"
                                />
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Legend */}
                <div style={{
                  marginTop: '15px',
                  padding: '12px',
                  backgroundColor: '#f8f9fa',
                  borderRadius: '6px',
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '15px',
                  justifyContent: 'center',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{
                      display: 'inline-block',
                      width: '20px',
                      height: '20px',
                      backgroundColor: '#d4edda',
                      border: '2px solid #28a745',
                      borderRadius: '3px'
                    }}></span>
                    <span style={{ fontSize: '13px' }}>✅ ≥70% complete</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{
                      display: 'inline-block',
                      width: '20px',
                      height: '20px',
                      backgroundColor: '#fff3cd',
                      border: '2px solid #ffc107',
                      borderRadius: '3px'
                    }}></span>
                    <span style={{ fontSize: '13px' }}>⚠️ 50-70% - verify</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{
                      display: 'inline-block',
                      width: '20px',
                      height: '20px',
                      backgroundColor: '#f8d7da',
                      border: '2px solid #dc3545',
                      borderRadius: '3px'
                    }}></span>
                    <span style={{ fontSize: '13px' }}>❌ &lt;50% - needs entry</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{
                      display: 'inline-block',
                      width: '20px',
                      height: '20px',
                      backgroundColor: '#e9ecef',
                      border: '2px solid #6c757d',
                      borderRadius: '3px'
                    }}></span>
                    <span style={{ fontSize: '13px' }}>⬜ SPARE position</span>
                  </div>
                </div>

                {/* CSS for responsive view switching */}
                <style>{`
                  @media (max-width: 768px) {
                    .desktop-table-view { display: none !important; }
                    .mobile-card-view { display: block !important; }
                  }
                  @media (min-width: 769px) {
                    .desktop-table-view { display: block !important; }
                    .mobile-card-view { display: none !important; }
                  }
                `}</style>

                {/* Actions */}
                <div style={{
                  marginTop: '20px',
                  display: 'flex',
                  gap: '10px',
                  justifyContent: 'flex-end',
                }}>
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
                    Retake Photo
                  </button>
                  <button
                    onClick={applyCircuits}
                    style={{
                      padding: '10px 30px',
                      backgroundColor: '#28a745',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontWeight: 'bold',
                    }}
                  >
                    Apply to Certificate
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