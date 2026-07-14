import { apiClient } from './apiClient';
import { CertificateBase } from '../types/certificates';
import { CertificatePDFGenerator } from './pdfGenerator';

interface EmailOptions {
  recipientEmail: string;
  recipientName?: string;
  ccEmails?: string[];
  message?: string;
  includeAttachment?: boolean;
}

interface EmailResult {
  success: boolean;
  message?: string;
  error?: string;
}

export class CertificateEmailService {
  /**
   * Send a certificate via email
   * TODO: Add email endpoint to backend
   */
  static async sendCertificate(
    certificate: CertificateBase,
    options: EmailOptions
  ): Promise<EmailResult> {
    try {
      // Validate email
      if (!this.isValidEmail(options.recipientEmail)) {
        return {
          success: false,
          error: 'Invalid recipient email address'
        };
      }

      // Get current user via apiClient
      const user = await apiClient.getCurrentUser();
      if (!user) {
        return {
          success: false,
          error: 'User not authenticated'
        };
      }

      // TODO: Call backend email endpoint when available
      // For now, return a message indicating the feature is pending
      console.log('Email service: Backend endpoint not yet implemented');
      return {
        success: false,
        error: 'Email service not yet available. Please download the PDF and email manually.'
      };

    } catch (error) {
      console.error('Email service error:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to send email'
      };
    }
  }

  /**
   * Send certificate to multiple recipients
   */
  static async sendToMultiple(
    certificate: CertificateBase,
    recipients: EmailOptions[]
  ): Promise<EmailResult[]> {
    const results = await Promise.all(
      recipients.map(recipient => this.sendCertificate(certificate, recipient))
    );
    return results;
  }

  /**
   * Generate a shareable link for the certificate
   * TODO: Add share link endpoint to backend
   */
  static async generateShareableLink(
    certificateId: string,
    expiryDays: number = 30
  ): Promise<{ success: boolean; url?: string; error?: string }> {
    try {
      // Generate a unique token
      const token = this.generateToken();

      // TODO: Store the share token via backend API when available
      // For now, generate a direct link
      const baseUrl = window.location.origin;
      const shareUrl = `${baseUrl}/certificate/${certificateId}/preview`;

      return {
        success: true,
        url: shareUrl
      };

    } catch (error) {
      console.error('Share link error:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to create share link'
      };
    }
  }

  /**
   * Email a shareable link
   */
  static async emailShareableLink(
    certificate: CertificateBase,
    options: EmailOptions,
    linkExpiryDays: number = 30
  ): Promise<EmailResult> {
    try {
      // Generate shareable link
      const linkResult = await this.generateShareableLink(certificate.id!, linkExpiryDays);
      
      if (!linkResult.success || !linkResult.url) {
        return {
          success: false,
          error: linkResult.error || 'Failed to generate shareable link'
        };
      }

      // Add the link to the message
      const enhancedMessage = `
        ${options.message || ''}
        
        You can view the certificate online using this link:
        ${linkResult.url}
        
        This link will expire in ${linkExpiryDays} days.
      `;

      // Send email with the link
      return await this.sendCertificate(certificate, {
        ...options,
        message: enhancedMessage,
        includeAttachment: false // Don't include PDF when sending link
      });

    } catch (error) {
      console.error('Email shareable link error:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to email certificate link'
      };
    }
  }

  /**
   * Download certificate as PDF
   */
  static async downloadPDF(certificate: CertificateBase): Promise<void> {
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
    } catch (error) {
      console.error('PDF download error:', error);
      throw error;
    }
  }

  /**
   * Validate email address
   */
  private static isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  /**
   * Generate a secure random token
   */
  private static generateToken(): string {
    const array = new Uint8Array(32);
    crypto.getRandomValues(array);
    return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
  }
}