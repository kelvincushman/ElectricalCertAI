import React, { useState } from 'react';
import { CertificateBase } from '../types/certificates';
import { CertificateEmailService } from '../services/emailService';
import { cssVar } from '../styles/theme';

interface EmailCertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  certificate: CertificateBase;
  onSuccess?: () => void;
}

export const EmailCertificateModal: React.FC<EmailCertificateModalProps> = ({
  isOpen,
  onClose,
  certificate,
  onSuccess
}) => {
  const [recipientEmail, setRecipientEmail] = useState(certificate.client_email || '');
  const [recipientName, setRecipientName] = useState(certificate.client_name || '');
  const [message, setMessage] = useState('');
  const [sendMethod, setSendMethod] = useState<'attachment' | 'link'>('attachment');
  const [linkExpiryDays, setLinkExpiryDays] = useState(30);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSend = async () => {
    setError(null);
    setSending(true);

    try {
      let result;
      if (sendMethod === 'link') {
        // Send shareable link
        result = await CertificateEmailService.emailShareableLink(
          certificate,
          {
            recipientEmail,
            recipientName,
            message
          },
          linkExpiryDays
        );
      } else {
        // Send with PDF attachment
        result = await CertificateEmailService.sendCertificate(
          certificate,
          {
            recipientEmail,
            recipientName,
            message,
            includeAttachment: true
          }
        );
      }

      if (result.success) {
        setSuccess(true);
        setTimeout(() => {
          onSuccess?.();
          onClose();
        }, 2000);
      } else {
        setError(result.error || 'Failed to send email');
      }
    } catch (err) {
      console.error('Email error:', err);
      setError('An unexpected error occurred');
    } finally {
      setSending(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
    }}>
      <div style={{
        backgroundColor: 'white',
        borderRadius: '8px',
        maxWidth: '500px',
        width: '90%',
        maxHeight: '90vh',
        overflow: 'auto',
        boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
      }}>
        <div style={{
          backgroundColor: cssVar.sectionHeaderBg,
          color: cssVar.sectionHeaderText,
          padding: '20px',
          borderRadius: '8px 8px 0 0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <h2 style={{ margin: 0, fontSize: '20px' }}>Email Certificate</h2>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              color: 'white',
              fontSize: '24px',
              cursor: 'pointer',
              padding: '0',
              width: '30px',
              height: '30px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            ×
          </button>
        </div>

        <div style={{ padding: '20px' }}>
          {success ? (
            <div style={{
              backgroundColor: '#d4edda',
              border: '1px solid #c3e6cb',
              borderRadius: '4px',
              padding: '15px',
              marginBottom: '20px',
              color: '#155724',
            }}>
              <strong>Success!</strong> Certificate has been sent to {recipientEmail}
            </div>
          ) : (
            <>
              {error && (
                <div style={{
                  backgroundColor: '#f8d7da',
                  border: '1px solid #f5c6cb',
                  borderRadius: '4px',
                  padding: '15px',
                  marginBottom: '20px',
                  color: '#721c24',
                }}>
                  {error}
                </div>
              )}

              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                  Recipient Email <span style={{ color: 'red' }}>*</span>
                </label>
                <input
                  type="email"
                  value={recipientEmail}
                  onChange={(e) => setRecipientEmail(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: '1px solid #ced4da',
                    borderRadius: '4px',
                    fontSize: '14px',
                  }}
                  placeholder="customer@example.com"
                  required
                />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                  Recipient Name
                </label>
                <input
                  type="text"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: '1px solid #ced4da',
                    borderRadius: '4px',
                    fontSize: '14px',
                  }}
                  placeholder="Customer Name"
                />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold' }}>
                  Send Method
                </label>
                <div style={{ display: 'flex', gap: '20px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                    <input
                      type="radio"
                      value="attachment"
                      checked={sendMethod === 'attachment'}
                      onChange={(e) => setSendMethod('attachment')}
                      style={{ marginRight: '5px' }}
                    />
                    PDF Attachment
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                    <input
                      type="radio"
                      value="link"
                      checked={sendMethod === 'link'}
                      onChange={(e) => setSendMethod('link')}
                      style={{ marginRight: '5px' }}
                    />
                    Shareable Link
                  </label>
                </div>
              </div>

              {sendMethod === 'link' && (
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                    Link Expiry
                  </label>
                  <select
                    value={linkExpiryDays}
                    onChange={(e) => setLinkExpiryDays(Number(e.target.value))}
                    style={{
                      width: '100%',
                      padding: '10px',
                      border: '1px solid #ced4da',
                      borderRadius: '4px',
                      fontSize: '14px',
                    }}
                  >
                    <option value={7}>7 days</option>
                    <option value={14}>14 days</option>
                    <option value={30}>30 days</option>
                    <option value={60}>60 days</option>
                    <option value={90}>90 days</option>
                  </select>
                </div>
              )}

              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                  Message (optional)
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: '1px solid #ced4da',
                    borderRadius: '4px',
                    fontSize: '14px',
                    minHeight: '100px',
                    resize: 'vertical',
                  }}
                  placeholder="Add a personal message..."
                />
              </div>

              <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                <button
                  onClick={onClose}
                  style={{
                    padding: '10px 20px',
                    border: '1px solid #ced4da',
                    borderRadius: '4px',
                    backgroundColor: 'white',
                    cursor: 'pointer',
                    fontSize: '14px',
                  }}
                  disabled={sending}
                >
                  Cancel
                </button>
                <button
                  onClick={handleSend}
                  style={{
                    padding: '10px 20px',
                    border: 'none',
                    borderRadius: '4px',
                    backgroundColor: cssVar.primary,
                    color: 'white',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: 'bold',
                  }}
                  disabled={sending || !recipientEmail}
                >
                  {sending ? 'Sending...' : 'Send Email'}
                </button>
              </div>

              <div style={{
                marginTop: '20px',
                padding: '10px',
                backgroundColor: '#f8f9fa',
                borderRadius: '4px',
                fontSize: '12px',
                color: '#6c757d',
              }}>
                <strong>Note:</strong> Sending this email will use 1 credit from your account.
                {sendMethod === 'link' && ' The recipient will be able to view and download the certificate online.'}
                {sendMethod === 'attachment' && ' The certificate will be attached as a PDF file.'}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};