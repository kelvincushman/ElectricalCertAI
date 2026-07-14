/**
 * Certificate Service - Uses new Express backend API
 */

import { apiClient } from './apiClient';
import type { Certificate, CircuitBreaker, CompanyDetails, Engineer, TestInstrument } from '../types';

/**
 * Fetches all certificates for the currently authenticated user from the API.
 * @returns A promise that resolves to an array of certificates.
 */
export const getCertificates = async (): Promise<Certificate[]> => {
  if (!apiClient.isAuthenticated()) {
    console.log("No user session found. Returning empty array for certificates.");
    return [];
  }

  try {
    const certificates = await apiClient.getCertificates();

    // Map from snake_case (API response) to camelCase (app type)
    return certificates.map((cert: any) => ({
      id: cert.certificate_id || cert.id,
      creationDate: cert.created_at,
      clientName: cert.client_name,
      address: cert.address,
      certificateType: cert.certificate_type,
      phaseType: cert.phase_type,
      breakers: cert.breakers as CircuitBreaker[],
      sectionData: cert.section_data,
      companyDetails: cert.company_details as CompanyDetails | null,
      inspectionEngineer: cert.inspection_engineer as Engineer | null,
      testInstruments: cert.test_instruments as TestInstrument[],
    }));
  } catch (error) {
    console.error('Error fetching certificates:', error);
    return [];
  }
};

/**
 * Fetches a single certificate by ID.
 * @param id The certificate ID
 * @returns A promise that resolves to a certificate or null.
 */
export const getCertificate = async (id: string): Promise<Certificate | null> => {
  if (!apiClient.isAuthenticated()) {
    console.log("No user session found. Returning null for certificate.");
    return null;
  }

  try {
    const cert = await apiClient.getCertificate(id);

    if (!cert) return null;

    // Map from snake_case (API response) to camelCase (app type)
    return {
      id: cert.certificate_id || cert.id,
      creationDate: cert.created_at,
      clientName: cert.client_name,
      address: cert.address,
      certificateType: cert.certificate_type,
      phaseType: cert.phase_type,
      breakers: cert.breakers as CircuitBreaker[],
      sectionData: cert.section_data,
      companyDetails: cert.company_details as CompanyDetails | null,
      inspectionEngineer: cert.inspection_engineer as Engineer | null,
      testInstruments: cert.test_instruments as TestInstrument[],
    };
  } catch (error) {
    console.error('Error fetching certificate:', error);
    return null;
  }
};

/**
 * Saves a new certificate to the database for the currently authenticated user.
 * @param certificate The certificate object to save, without id and creationDate.
 */
export const saveCertificate = async (certificate: Omit<Certificate, 'id' | 'creationDate'>): Promise<Certificate> => {
  if (!apiClient.isAuthenticated()) {
    throw new Error("User must be logged in to save a certificate.");
  }

  // Map from camelCase (app type) to snake_case (API expects)
  const certificateToInsert = {
    type: certificate.certificateType,
    client_name: certificate.clientName,
    address: certificate.address,
    postcode: '', // Extract from address if needed
    data: {
      phase_type: certificate.phaseType,
      breakers: certificate.breakers,
      company_details: certificate.companyDetails,
      inspection_engineer: certificate.inspectionEngineer,
      test_instruments: certificate.testInstruments,
    },
    section_data: certificate.sectionData,
  };

  try {
    const result = await apiClient.createCertificate(certificateToInsert);

    // Return the created certificate mapped to app format
    return {
      id: result.certificate_id || result.id,
      creationDate: result.created_at,
      clientName: result.client_name,
      address: result.address,
      certificateType: result.certificate_type,
      phaseType: result.data?.phase_type || 'single-phase',
      breakers: result.data?.breakers || [],
      sectionData: result.section_data || {},
      companyDetails: result.data?.company_details || null,
      inspectionEngineer: result.data?.inspection_engineer || null,
      testInstruments: result.data?.test_instruments || [],
    };
  } catch (error) {
    console.error('Error saving certificate:', error);
    throw error;
  }
};

/**
 * Updates an existing certificate.
 * @param id The certificate ID to update.
 * @param certificate The certificate data to update.
 */
export const updateCertificate = async (id: string, certificate: Partial<Certificate>): Promise<Certificate> => {
  if (!apiClient.isAuthenticated()) {
    throw new Error("User must be logged in to update a certificate.");
  }

  // Map from camelCase (app type) to snake_case (API expects)
  const updateData: any = {};

  if (certificate.clientName !== undefined) updateData.client_name = certificate.clientName;
  if (certificate.address !== undefined) updateData.address = certificate.address;
  if (certificate.certificateType !== undefined) updateData.type = certificate.certificateType;
  if (certificate.sectionData !== undefined) updateData.section_data = certificate.sectionData;

  if (certificate.phaseType || certificate.breakers || certificate.companyDetails ||
      certificate.inspectionEngineer || certificate.testInstruments) {
    updateData.data = {
      phase_type: certificate.phaseType,
      breakers: certificate.breakers,
      company_details: certificate.companyDetails,
      inspection_engineer: certificate.inspectionEngineer,
      test_instruments: certificate.testInstruments,
    };
  }

  try {
    const result = await apiClient.updateCertificate(id, updateData);

    // Return the updated certificate mapped to app format
    return {
      id: result.certificate_id || result.id,
      creationDate: result.created_at,
      clientName: result.client_name,
      address: result.address,
      certificateType: result.certificate_type,
      phaseType: result.data?.phase_type || 'single-phase',
      breakers: result.data?.breakers || [],
      sectionData: result.section_data || {},
      companyDetails: result.data?.company_details || null,
      inspectionEngineer: result.data?.inspection_engineer || null,
      testInstruments: result.data?.test_instruments || [],
    };
  } catch (error) {
    console.error('Error updating certificate:', error);
    throw error;
  }
};

/**
 * Deletes a certificate by ID.
 * @param id The certificate ID to delete.
 */
export const deleteCertificate = async (id: string): Promise<void> => {
  if (!apiClient.isAuthenticated()) {
    throw new Error("User must be logged in to delete a certificate.");
  }

  try {
    await apiClient.deleteCertificate(id);
  } catch (error) {
    console.error('Error deleting certificate:', error);
    throw error;
  }
};
