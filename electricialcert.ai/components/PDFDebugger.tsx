import React, { useState } from 'react';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { CertificatePDFGenerator } from '../services/pdfGenerator';
import { EICRCertificate } from '../types/certificates';

export const PDFDebugger: React.FC = () => {
  const [results, setResults] = useState<{
    step: string;
    success: boolean;
    message: string;
    data?: any;
  }[]>([]);

  const runTests = async () => {
    const testResults: typeof results = [];
    
    // Test 1: Basic jsPDF
    try {
      const pdf = new jsPDF();
      pdf.text('Test', 10, 10);
      const blob = pdf.output('blob');
      testResults.push({
        step: 'Basic jsPDF',
        success: true,
        message: `Created PDF blob, size: ${blob.size} bytes`,
        data: { blobSize: blob.size }
      });
    } catch (error) {
      testResults.push({
        step: 'Basic jsPDF',
        success: false,
        message: error instanceof Error ? error.message : 'Unknown error'
      });
    }

    // Test 2: jsPDF with autoTable
    try {
      const pdf = new jsPDF();
      autoTable(pdf, {
        head: [['Name', 'Value']],
        body: [['Test', '123']],
      });
      const blob = pdf.output('blob');
      testResults.push({
        step: 'jsPDF with autoTable',
        success: true,
        message: `Created PDF with table, size: ${blob.size} bytes`,
        data: { blobSize: blob.size }
      });
    } catch (error) {
      testResults.push({
        step: 'jsPDF with autoTable',
        success: false,
        message: error instanceof Error ? error.message : 'Unknown error'
      });
    }

    // Test 3: Create blob URL
    try {
      const pdf = new jsPDF();
      pdf.text('URL Test', 10, 10);
      const blob = pdf.output('blob');
      const url = URL.createObjectURL(blob);
      testResults.push({
        step: 'Create Blob URL',
        success: true,
        message: `Created URL: ${url}`,
        data: { url }
      });
      URL.revokeObjectURL(url);
    } catch (error) {
      testResults.push({
        step: 'Create Blob URL',
        success: false,
        message: error instanceof Error ? error.message : 'Unknown error'
      });
    }

    // Test 4: Full Certificate Generation
    try {
      const testCert: EICRCertificate = {
        id: 'debug-test',
        type: 'EICR',
        status: 'draft',
        certificate_no: 'DEBUG-001',
        created_at: new Date().toISOString(),
        modified_date: new Date().toISOString(),
        client_name: 'Debug Test Client',
        client_address: '123 Debug Street',
        installation_address: '456 Test Road',
        inspector_name: 'Test Inspector',
        inspection_date: new Date().toISOString().split('T')[0],
        purpose_of_report: 'Testing',
        overall_assessment: 'Satisfactory'
      };

      const generator = new CertificatePDFGenerator();
      const blob = generator.generateCertificate(testCert);
      const url = URL.createObjectURL(blob);
      
      testResults.push({
        step: 'Full Certificate Generation',
        success: true,
        message: `Generated certificate PDF, size: ${blob.size} bytes`,
        data: { blobSize: blob.size, url }
      });

      // Test display in iframe
      const iframe = document.createElement('iframe');
      iframe.src = url;
      iframe.style.width = '100px';
      iframe.style.height = '100px';
      document.body.appendChild(iframe);
      
      setTimeout(() => {
        document.body.removeChild(iframe);
        URL.revokeObjectURL(url);
      }, 1000);

    } catch (error) {
      testResults.push({
        step: 'Full Certificate Generation',
        success: false,
        message: error instanceof Error ? error.message : 'Unknown error'
      });
    }

    // Test 5: Check browser PDF support
    const pdfSupport = navigator.mimeTypes['application/pdf'];
    testResults.push({
      step: 'Browser PDF Support',
      success: !!pdfSupport,
      message: pdfSupport ? 'Browser supports PDF display' : 'Browser may not support inline PDF display',
      data: { 
        plugin: pdfSupport?.enabledPlugin?.name,
        description: pdfSupport?.description
      }
    });

    setResults(testResults);
  };

  const downloadTestPDF = () => {
    try {
      const pdf = new jsPDF();
      pdf.text('Download Test PDF', 20, 20);
      pdf.text('If you can read this, PDF generation works!', 20, 30);
      
      const blob = pdf.output('blob');
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'test.pdf';
      a.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      alert('Error generating PDF: ' + (error instanceof Error ? error.message : 'Unknown error'));
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>PDF Debugging Tool</h2>
      
      <div style={{ marginBottom: '20px' }}>
        <button onClick={runTests} style={{ marginRight: '10px' }}>
          Run All Tests
        </button>
        <button onClick={downloadTestPDF}>
          Test Download
        </button>
      </div>

      {results.length > 0 && (
        <div>
          <h3>Test Results:</h3>
          {results.map((result, index) => (
            <div 
              key={index} 
              style={{ 
                padding: '10px', 
                margin: '5px 0', 
                backgroundColor: result.success ? '#d4edda' : '#f8d7da',
                borderRadius: '4px'
              }}
            >
              <strong>{result.step}:</strong> {result.success ? '✅' : '❌'} {result.message}
              {result.data && (
                <pre style={{ marginTop: '5px', fontSize: '12px' }}>
                  {JSON.stringify(result.data, null, 2)}
                </pre>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};