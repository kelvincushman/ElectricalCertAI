import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../services/supabaseClient';
import { CertificatePDFGenerator } from '../services/pdfGenerator';
import { CertificateBase } from '../types/certificates';
import './CertificatePreview.css';

export const CertificatePreview: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [certificate, setCertificate] = useState<CertificateBase | null>(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [previewError, setPreviewError] = useState<string | null>(null);

  useEffect(() => {
    loadCertificate();
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [id]);

  const loadCertificate = async () => {
    try {
      console.log('Loading certificate with ID:', id);
      
      // Handle preview mode for new certificates
      if (id === 'preview') {
        // Try to get certificate data from session storage (for preview without saving)
        const previewData = sessionStorage.getItem('certificatePreview');
        if (previewData) {
          const cert = JSON.parse(previewData);
          setCertificate(cert);
          generatePreview(cert);
          return;
        }
      }
      
      const { data, error } = await supabase
        .from('certificates')
        .select('*')
        .eq('id', id)
        .single();

      if (error) throw error;
      
      console.log('Certificate loaded:', data);
      setCertificate(data);
      generatePreview(data);
    } catch (error) {
      console.error('Error loading certificate:', error);
      setPreviewError('Failed to load certificate');
    } finally {
      setLoading(false);
    }
  };

  const generatePreview = async (cert: CertificateBase) => {
    try {
      setPreviewError(null);
      console.log('Starting PDF generation for certificate:', cert.type, cert.id);
      
      const generator = new CertificatePDFGenerator();
      const pdfBlob = generator.generateCertificate(cert);
      
      // Check if blob was created successfully
      if (!pdfBlob || pdfBlob.size === 0) {
        throw new Error('PDF generation failed - empty document');
      }
      
      console.log('PDF blob created, size:', pdfBlob.size);
      const url = URL.createObjectURL(pdfBlob);
      console.log('Object URL created:', url);
      
      setPreviewUrl(url);
    } catch (error) {
      console.error('Error generating preview:', error);
      setPreviewError(error instanceof Error ? error.message : 'Failed to generate PDF preview');
    }
  };

  const handleDownload = async () => {
    if (!certificate) return;

    setGenerating(true);
    try {
      const generator = new CertificatePDFGenerator();
      const pdfBlob = generator.generateCertificate(certificate);

      // Create download link
      const url = URL.createObjectURL(pdfBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${certificate.certificate_no}_${certificate.type}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      // Update certificate status to completed
      await supabase
        .from('certificates')
        .update({ status: 'completed' })
        .eq('id', id);

    } catch (error) {
      console.error('Error downloading certificate:', error);
    } finally {
      setGenerating(false);
    }
  };

  const handleEmail = async () => {
    if (!certificate) return;

    setGenerating(true);
    try {
      // TODO: Implement actual email sending functionality
      alert('Email functionality will be implemented soon.');
    } catch (error) {
      console.error('Error emailing certificate:', error);
    } finally {
      setGenerating(false);
    }
  };

  const handlePrint = () => {
    if (previewUrl) {
      window.open(previewUrl, '_blank');
    }
  };

  if (loading) {
    return <div className="loading">Loading certificate preview...</div>;
  }

  if (!certificate) {
    return <div className="error">Certificate not found</div>;
  }

  return (
    <div className="certificate-preview">
      <div className="preview-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← Back to Editor
        </button>
        
        <div className="preview-actions">
          <button 
            className="action-btn print"
            onClick={handlePrint}
          >
            Print
          </button>
          <button 
            className="action-btn download"
            onClick={handleDownload}
            disabled={generating}
          >
            {generating ? 'Generating...' : 'Download PDF'}
          </button>
          <button 
            className="action-btn email"
            onClick={handleEmail}
            disabled={generating}
          >
            Email Certificate
          </button>
        </div>
      </div>

      <div className="preview-container">
        {previewError ? (
          <div className="preview-error">
            <p>Error generating preview: {previewError}</p>
            <button className="retry-btn" onClick={() => generatePreview(certificate!)}>
              Retry
            </button>
          </div>
        ) : previewUrl ? (
          <>
            <iframe
              src={previewUrl}
              className="pdf-preview"
              title="Certificate Preview"
              width="100%"
              height="100%"
              style={{ border: 'none' }}
            />
            <div className="pdf-fallback">
              <p>If the preview doesn't display, you can:</p>
              <button className="action-btn download" onClick={handleDownload}>
                Download PDF
              </button>
              <button className="action-btn print" onClick={handlePrint} style={{ marginLeft: '10px' }}>
                Open in New Tab
              </button>
            </div>
          </>
        ) : (
          <div className="preview-placeholder">
            <p>Generating preview...</p>
          </div>
        )}
      </div>

      <div className="preview-info">
        <div className="info-grid">
          <div className="info-item">
            <span className="label">Certificate Type:</span>
            <span className="value">{certificate.type}</span>
          </div>
          <div className="info-item">
            <span className="label">Certificate No:</span>
            <span className="value">{certificate.certificate_no}</span>
          </div>
          <div className="info-item">
            <span className="label">Client:</span>
            <span className="value">{certificate.client_name}</span>
          </div>
          <div className="info-item">
            <span className="label">Date:</span>
            <span className="value">{certificate.inspection_date}</span>
          </div>
          <div className="info-item">
            <span className="label">Status:</span>
            <span className={`value status-${certificate.status}`}>
              {certificate.status?.charAt(0).toUpperCase() + certificate.status?.slice(1)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};