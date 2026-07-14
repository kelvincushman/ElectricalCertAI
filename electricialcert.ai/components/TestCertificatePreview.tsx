import React, { useState, useEffect } from 'react';
import { CertificatePDFGenerator } from '../services/pdfGenerator';
import { EICRCertificate, MinorWorksCertificate } from '../types/certificates';

export const TestCertificatePreview: React.FC = () => {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    generateTestPDF();
  }, []);

  const generateTestPDF = () => {
    try {
      console.log('Starting PDF generation...');
      // Create test EICR certificate
      const testCertificate: EICRCertificate = {
        id: 'test-123',
        type: 'EICR',
        status: 'draft',
        certificate_no: 'TEST-2024-001',
        created_at: new Date().toISOString(),
        modified_date: new Date().toISOString(),
        
        // Client details
        client_name: 'John Smith',
        client_address: '123 Test Street\nTest Town\nTT1 1TT',
        
        // Installation details
        installation_address: '456 Property Road\nProperty Town\nPT2 2PT',
        occupier: 'Jane Doe',
        installation_type: 'Domestic',
        purpose_of_report: 'Landlord',
        overall_assessment: 'Satisfactory',
        
        // Supply details
        supply_type: 'TN-C-S',
        nominal_voltage: 230,
        nominal_frequency: 50,
        prospective_fault_current: 4.5,
        external_earth_fault_loop_impedance: 0.35,
        main_switch_type: 'BS EN 60947-3',
        main_switch_rating: 100,
        main_switch_voltage_rating: 230,
        
        // Inspector details
        inspector_name: 'Test Inspector',
        inspector_registration: 'NICEIC/12345',
        inspection_date: new Date().toISOString().split('T')[0],
        next_inspection_date: '2029-01-01',
        
        // Test results
        test_results: [
          {
            id: '1',
            circuit_reference: 'A1',
            circuit_description: 'Downstairs sockets',
            r1_r2: 0.45,
            zs: 0.80,
            insulation_resistance_live_earth: 299,
            polarity: 'Correct'
          },
          {
            id: '2',
            circuit_reference: 'A2',
            circuit_description: 'Upstairs sockets',
            r1_r2: 0.52,
            zs: 0.87,
            insulation_resistance_live_earth: 450,
            polarity: 'Correct'
          }
        ],
        
        // Observations
        observations: [
          {
            item: {
              id: '3.1',
              code: '3.1',
              description: 'Consumer unit requires replacement - not to current standard',
              category: 'C3',
              section: '3'
            },
            location: 'Under stairs cupboard',
            notes: 'Plastic consumer unit should be replaced with metal type'
          }
        ]
      };

      console.log('Generating test PDF with data:', testCertificate);
      
      const generator = new CertificatePDFGenerator();
      const pdfBlob = generator.generateCertificate(testCertificate);
      
      console.log('PDF Blob created:', pdfBlob, 'Size:', pdfBlob.size);
      
      const url = URL.createObjectURL(pdfBlob);
      console.log('Preview URL created:', url);
      
      setPreviewUrl(url);
    } catch (err) {
      console.error('Test PDF generation error:', err);
      setError(err instanceof Error ? err.message : 'Unknown error');
    }
  };

  const generateMinorWorksTest = () => {
    try {
      const testCertificate: MinorWorksCertificate = {
        id: 'test-mw-123',
        type: 'MW',
        status: 'draft',
        certificate_no: 'MW-TEST-2024-001',
        created_at: new Date().toISOString(),
        modified_date: new Date().toISOString(),
        
        client_name: 'Test Client',
        client_address: '123 Test Street',
        installation_address: '456 Work Street',
        
        work_description: 'Installation of additional socket outlet',
        work_location: 'Kitchen',
        circuit_description: 'Downstairs ring final',
        circuit_reference: 'A1',
        overcurrent_device_type: 'MCB Type B',
        overcurrent_device_rating: 32,
        
        earth_fault_loop_impedance: 0.84,
        insulation_resistance_live_earth: 299,
        insulation_resistance_neutral_earth: 299,
        insulation_resistance_live_neutral: 299,
        polarity_correct: true,
        
        inspector_name: 'Test Inspector',
        inspection_date: new Date().toISOString().split('T')[0]
      };

      const generator = new CertificatePDFGenerator();
      const pdfBlob = generator.generateCertificate(testCertificate);
      const url = URL.createObjectURL(pdfBlob);
      setPreviewUrl(url);
    } catch (err) {
      console.error('Minor Works test error:', err);
      setError(err instanceof Error ? err.message : 'Unknown error');
    }
  };

  return (
    <div style={{ padding: '20px', height: '100vh' }}>
      <h1>Test Certificate Preview</h1>
      
      <div style={{ marginBottom: '20px' }}>
        <button onClick={generateTestPDF} style={{ marginRight: '10px' }}>
          Generate EICR Test
        </button>
        <button onClick={generateMinorWorksTest}>
          Generate Minor Works Test
        </button>
      </div>

      {error && (
        <div style={{ color: 'red', marginBottom: '20px' }}>
          Error: {error}
        </div>
      )}

      {previewUrl && (
        <div style={{ border: '1px solid #ccc', height: 'calc(100% - 120px)' }}>
          <embed
            src={previewUrl}
            type="application/pdf"
            width="100%"
            height="100%"
          />
        </div>
      )}
    </div>
  );
};