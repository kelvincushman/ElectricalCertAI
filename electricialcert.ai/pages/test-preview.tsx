import React from 'react';
import { TestCertificatePreview } from '../components/TestCertificatePreview';
import { SimplePDFTest } from '../components/SimplePDFTest';
import { PDFDebugger } from '../components/PDFDebugger';

const TestPreviewPage: React.FC = () => {
  return (
    <div style={{ padding: '20px' }}>
      <h1>PDF Testing Page</h1>
      
      <div style={{ marginBottom: '40px' }}>
        <PDFDebugger />
      </div>
      
      <hr style={{ margin: '40px 0' }} />
      
      <div style={{ marginBottom: '40px' }}>
        <SimplePDFTest />
      </div>
      
      <hr style={{ margin: '40px 0' }} />
      
      <div>
        <TestCertificatePreview />
      </div>
    </div>
  );
};

export default TestPreviewPage;