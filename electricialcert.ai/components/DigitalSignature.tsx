import React, { useRef, useState, useEffect } from 'react';
import SignaturePad from 'signature_pad';
import './DigitalSignature.css';

interface DigitalSignatureProps {
  onSave: (signatureData: string) => void;
  onCancel: () => void;
  initialSignature?: string;
  signatory?: string;
}

export const DigitalSignature: React.FC<DigitalSignatureProps> = ({
  onSave,
  onCancel,
  initialSignature,
  signatory = 'Inspector'
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [signaturePad, setSignaturePad] = useState<SignaturePad | null>(null);
  const [isEmpty, setIsEmpty] = useState(true);

  useEffect(() => {
    if (canvasRef.current) {
      const pad = new SignaturePad(canvasRef.current, {
        backgroundColor: 'rgb(255, 255, 255)',
        penColor: 'rgb(0, 0, 0)',
        minWidth: 0.5,
        maxWidth: 2.5,
        throttle: 16,
        minDistance: 3,
      });

      setSignaturePad(pad);

      // Load initial signature if provided
      if (initialSignature) {
        pad.fromDataURL(initialSignature);
        setIsEmpty(false);
      }

      // Handle resize
      const resizeCanvas = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ratio = Math.max(window.devicePixelRatio || 1, 1);
        canvas.width = canvas.offsetWidth * ratio;
        canvas.height = canvas.offsetHeight * ratio;
        canvas.getContext('2d')?.scale(ratio, ratio);

        // Restore signature after resize
        if (!pad.isEmpty()) {
          const data = pad.toData();
          pad.clear();
          pad.fromData(data);
        }
      };

      resizeCanvas();
      window.addEventListener('resize', resizeCanvas);

      // Update isEmpty state
      pad.addEventListener('endStroke', () => {
        setIsEmpty(pad.isEmpty());
      });

      return () => {
        window.removeEventListener('resize', resizeCanvas);
        pad.off();
      };
    }
  }, [initialSignature]);

  const handleClear = () => {
    if (signaturePad) {
      signaturePad.clear();
      setIsEmpty(true);
    }
  };

  const handleSave = () => {
    if (signaturePad && !signaturePad.isEmpty()) {
      const dataURL = signaturePad.toDataURL();
      onSave(dataURL);
    }
  };

  const handleUndo = () => {
    if (signaturePad) {
      const data = signaturePad.toData();
      if (data.length > 0) {
        data.pop();
        signaturePad.fromData(data);
        setIsEmpty(signaturePad.isEmpty());
      }
    }
  };

  return (
    <div className="digital-signature-modal">
      <div className="signature-container">
        <div className="signature-header">
          <h2>Digital Signature - {signatory}</h2>
          <button className="close-btn" onClick={onCancel}>×</button>
        </div>

        <div className="signature-instructions">
          <p>Please sign in the box below using your mouse or touch device</p>
        </div>

        <div className="signature-pad-wrapper">
          <canvas
            ref={canvasRef}
            className="signature-canvas"
          />
          <div className="signature-line" />
          <p className="signature-label">Sign above the line</p>
        </div>

        <div className="signature-tools">
          <button
            className="tool-btn undo"
            onClick={handleUndo}
            disabled={isEmpty}
          >
            Undo
          </button>
          <button
            className="tool-btn clear"
            onClick={handleClear}
            disabled={isEmpty}
          >
            Clear
          </button>
        </div>

        <div className="signature-actions">
          <button className="btn-cancel" onClick={onCancel}>
            Cancel
          </button>
          <button
            className="btn-save"
            onClick={handleSave}
            disabled={isEmpty}
          >
            Save Signature
          </button>
        </div>

        <div className="signature-legal">
          <p>
            By signing, you certify that the work described complies with 
            BS 7671:2018+A3:2024 and that the information provided is accurate 
            to the best of your knowledge.
          </p>
        </div>
      </div>
    </div>
  );
};