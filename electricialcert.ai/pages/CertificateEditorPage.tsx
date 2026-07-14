import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { CertificateEditor } from '../components/CertificateEditor';
import { MobileCertificateEditor } from '../components/MobileCertificateEditor';
import { CertificateType } from '../types/certificates';

export const CertificateEditorPage: React.FC = () => {
  const { type, id } = useParams<{ type?: string; id?: string }>();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Check if mobile on mount and resize
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024 || 'ontouchstart' in window);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // If we have an ID (editing existing certificate), we don't need to validate type
  if (id) {
    // Render appropriate editor based on device
    if (isMobile) {
      return <MobileCertificateEditor />;
    }
    return <CertificateEditor />;
  }

  // For new certificates, validate certificate type
  const certificateType = type?.toUpperCase() as CertificateType;
  const validTypes: CertificateType[] = ['EICR', 'MW', 'EIC', 'EICS', 'EDN', 'MW3', 'SCC', 'EVCR'];
  
  if (!validTypes.includes(certificateType)) {
    return (
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        height: '100vh',
        padding: '20px',
        textAlign: 'center'
      }}>
        <div>
          <h2>Invalid Certificate Type</h2>
          <p>Please select a valid certificate type: EICR, MW, EIC, EICS, EDN, MW3, SCC, or EVCR</p>
        </div>
      </div>
    );
  }

  // Render appropriate editor based on device
  if (isMobile) {
    return <MobileCertificateEditor certificateType={certificateType} />;
  }

  return <CertificateEditor certificateType={certificateType} />;
};