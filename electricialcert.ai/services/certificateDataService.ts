// Certificate Data Service
// Handles fetching and populating certificate data from related entities

import { apiClient } from './apiClient';
import { CertificateBase } from '../types/certificates';

export interface ClientData {
  id: string;
  client_name: string;
  address: string;
  town?: string;
  county?: string;
  postcode?: string;
  telephone?: string;
  mobile?: string;
  email?: string;
  contact_first_name?: string;
  contact_last_name?: string;
  created_at?: string;
}

export interface InstallationData {
  id: string;
  address: string;
  occupier?: string;
  town?: string;
  county?: string;
  postcode?: string;
  customer_supply_number?: string;
  telephone?: string;
  mobile?: string;
  email?: string;
  contact_first_name?: string;
  contact_last_name?: string;
  created_at?: string;
}

export interface CompanyData {
  id: string;
  name: string; // Changed from company_name to name
  address: string;
  phone?: string;
  email?: string;
  cps_enrollment_no?: string;
  administrator_email?: string;
  logo_url?: string;
  is_default?: boolean;
}

export interface EngineerData {
  id: string;
  name: string;
  qualification?: string; // Changed from position to qualification
  address?: string;
  phone?: string; // Changed from telephone to phone
  email?: string;
  is_default?: boolean;
  is_qs_review?: boolean;
  registration_number?: string;
}

class CertificateDataService {
  // Fetch client data by ID - TODO: Add backend endpoint
  async getClient(clientId: string): Promise<ClientData | null> {
    try {
      // Backend endpoint not yet implemented, return null
      console.log('Client lookup not yet implemented via backend API');
      return null;
    } catch (error) {
      console.error('Error fetching client:', error);
      return null;
    }
  }

  // Fetch all clients for selection - TODO: Add backend endpoint
  async getClients(): Promise<ClientData[]> {
    try {
      // Backend endpoint not yet implemented, return empty
      console.log('Clients list not yet implemented via backend API');
      return [];
    } catch (error) {
      console.error('Error fetching clients:', error);
      return [];
    }
  }

  // Fetch installation data by ID - TODO: Add backend endpoint
  async getInstallation(installationId: string): Promise<InstallationData | null> {
    try {
      // Backend endpoint not yet implemented, return null
      console.log('Installation lookup not yet implemented via backend API');
      return null;
    } catch (error) {
      console.error('Error fetching installation:', error);
      return null;
    }
  }

  // Fetch all installations for selection - TODO: Add backend endpoint
  async getInstallations(): Promise<InstallationData[]> {
    try {
      // Backend endpoint not yet implemented, return empty
      console.log('Installations list not yet implemented via backend API');
      return [];
    } catch (error) {
      console.error('Error fetching installations:', error);
      return [];
    }
  }

  // Fetch default company data
  async getDefaultCompany(): Promise<CompanyData | null> {
    try {
      // Check if user is authenticated via apiClient
      const user = await apiClient.getCurrentUser();
      if (!user) {
        console.log('No authenticated user, returning default company template');
        // Return a template company (not saved to DB) for form display
        return {
          id: 'default',
          name: 'My Electrical Company',
          address: '123 Main Street',
          email: 'info@mycompany.com',
          phone: '01234 567890',
          is_default: true
        };
      }

      // TODO: Fetch from backend API when endpoint is available
      // For now, return a default template
      return {
        id: 'default',
        name: 'My Electrical Company',
        address: '123 Main Street',
        email: 'info@mycompany.com',
        phone: '01234 567890',
        is_default: true
      };
    } catch (error) {
      console.error('Error fetching default company:', error);
      return null;
    }
  }

  // Fetch default engineer data
  async getDefaultEngineer(): Promise<EngineerData | null> {
    try {
      // Check if user is authenticated via apiClient
      const user = await apiClient.getCurrentUser();
      if (!user) {
        console.log('No authenticated user, returning default engineer template');
        // Return a template engineer (not saved to DB) for form display
        return {
          id: 'default',
          name: user?.first_name ? `${user.first_name} ${user.last_name || ''}`.trim() : 'Engineer Name',
          registration_number: 'REG123456',
          qualification: 'Qualified Electrician',
          phone: '07123 456789',
          email: user?.email || 'engineer@mycompany.com',
          is_default: true
        };
      }

      // Return engineer template with user's name if available
      return {
        id: 'default',
        name: `${user.first_name || ''} ${user.last_name || ''}`.trim() || 'Engineer Name',
        registration_number: 'REG123456',
        qualification: 'Qualified Electrician',
        phone: '07123 456789',
        email: user.email || 'engineer@mycompany.com',
        is_default: true
      };
    } catch (error) {
      console.error('Error fetching default engineer:', error);
      return null;
    }
  }

  // Fetch all engineers for selection - TODO: Add backend endpoint
  async getEngineers(): Promise<EngineerData[]> {
    try {
      // Return at least the default engineer
      const defaultEngineer = await this.getDefaultEngineer();
      return defaultEngineer ? [defaultEngineer] : [];
    } catch (error) {
      console.error('Error fetching engineers:', error);
      return [];
    }
  }

  // Populate certificate with client data
  populateCertificateFromClient(certificate: Partial<CertificateBase>, client: ClientData): Partial<CertificateBase> {
    return {
      ...certificate,
      client_name: client.client_name,
      client_address: this.formatAddress({
        address: client.address,
        town: client.town,
        county: client.county,
        postcode: client.postcode
      }),
      client_phone: client.telephone || client.mobile,
      client_email: client.email,
    };
  }

  // Populate certificate with installation data
  populateCertificateFromInstallation(certificate: Partial<CertificateBase>, installation: InstallationData): Partial<CertificateBase> {
    return {
      ...certificate,
      installation_address: this.formatAddress({
        address: installation.address,
        town: installation.town,
        county: installation.county,
        postcode: installation.postcode
      }),
      installation_postcode: installation.postcode,
      occupier: installation.occupier,
    };
  }

  // Populate certificate with company data
  populateCertificateFromCompany(certificate: Partial<CertificateBase>, company: CompanyData): Partial<CertificateBase> {
    return {
      ...certificate,
      company_name: company.name, // Changed from company.company_name to company.name
      company_address: company.address,
      company_phone: company.phone,
      company_email: company.email,
    };
  }

  // Populate certificate with engineer data
  populateCertificateFromEngineer(certificate: Partial<CertificateBase>, engineer: EngineerData): Partial<CertificateBase> {
    return {
      ...certificate,
      inspector_name: engineer.name,
      inspector_registration: engineer.registration_number,
    };
  }

  // Helper to format address
  private formatAddress(addressData: {
    address?: string;
    town?: string;
    county?: string;
    postcode?: string;
  }): string {
    const parts = [
      addressData.address,
      addressData.town,
      addressData.county,
      addressData.postcode
    ].filter(Boolean);
    
    return parts.join(', ');
  }

  // Create a new certificate with pre-populated data
  async createCertificateWithDefaults(
    certificateType: string,
    clientId?: string,
    installationId?: string
  ): Promise<Partial<CertificateBase>> {
    const certificate: Partial<CertificateBase> = {
      type: certificateType as any,
      status: 'draft',
      inspection_date: new Date().toISOString().split('T')[0],
      certificate_no: this.generateCertificateNumber(),
    };

    // Fetch and populate company data
    const company = await this.getDefaultCompany();
    if (company) {
      Object.assign(certificate, this.populateCertificateFromCompany(certificate, company));
    }

    // Fetch and populate engineer data
    const engineer = await this.getDefaultEngineer();
    if (engineer) {
      Object.assign(certificate, this.populateCertificateFromEngineer(certificate, engineer));
    }

    // Fetch and populate client data if provided
    if (clientId) {
      const client = await this.getClient(clientId);
      if (client) {
        Object.assign(certificate, this.populateCertificateFromClient(certificate, client));
      }
    }

    // Fetch and populate installation data if provided
    if (installationId) {
      const installation = await this.getInstallation(installationId);
      if (installation) {
        Object.assign(certificate, this.populateCertificateFromInstallation(certificate, installation));
      }
    }

    return certificate;
  }

  // Generate certificate number
  private generateCertificateNumber(): string {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    return `${year}${month}${day}-${random}`;
  }
}

export const certificateDataService = new CertificateDataService();