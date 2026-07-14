import React from 'react';
import { CertificateEditor } from '../CertificateEditor';
import { MobileCertificateEditor } from '../MobileCertificateEditor';

export const EDNCertificate: React.FC = () => {
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return isMobile ? (
    <MobileCertificateEditor certificateType="EDN" />
  ) : (
    <CertificateEditor certificateType="EDN" />
  );
};