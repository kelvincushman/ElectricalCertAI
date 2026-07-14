import React, { useState } from 'react';
import { jsPDF } from 'jspdf';

export const SimplePDFTest: React.FC = () => {
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const generateSimplePDF = () => {
    try {
      console.log('Creating new jsPDF instance...');
      const pdf = new jsPDF();
      
      console.log('Adding text to PDF...');
      pdf.text('Hello World!', 10, 10);
      pdf.text('This is a test PDF', 10, 20);
      
      console.log('Generating blob...');
      const blob = pdf.output('blob');
      console.log('Blob size:', blob.size);
      
      const url = URL.createObjectURL(blob);
      console.log('Object URL created:', url);
      
      setPdfUrl(url);
      setError(null);
    } catch (err) {
      console.error('Error in generateSimplePDF:', err);
      setError(err instanceof Error ? err.message : 'Unknown error');
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Simple PDF Test</h2>
      <button onClick={generateSimplePDF}>Generate Simple PDF</button>
      
      {error && (
        <div style={{ color: 'red', marginTop: '10px' }}>
          Error: {error}
        </div>
      )}
      
      {pdfUrl && (
        <div style={{ marginTop: '20px', border: '1px solid #ccc', height: '500px' }}>
          <embed
            src={pdfUrl}
            type="application/pdf"
            width="100%"
            height="100%"
          />
        </div>
      )}
    </div>
  );
};