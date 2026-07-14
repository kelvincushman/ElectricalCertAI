import { apiClient } from './apiClient';

const OBSERVATIONS_BUCKET = 'observations';
const CIRCUITS_BUCKET = 'circuit-boards';

/**
 * Storage service using backend API
 * TODO: Implement full storage endpoints on backend
 */
export const storageService = {
  // Initialize storage buckets - handled by backend now
  async initializeBuckets() {
    // Buckets are managed by the backend
    console.log('Storage buckets managed by backend');
  },

  // Upload observation photo via backend API
  async uploadObservationPhoto(
    base64Image: string,
    certificateId: string,
    observationId: string
  ): Promise<{ url: string | null; error: string | null }> {
    try {
      // Convert base64 to blob
      const base64Data = base64Image.split(',')[1];
      const byteCharacters = atob(base64Data);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray], { type: 'image/jpeg' });

      // Create file from blob
      const filename = `${certificateId}_${observationId}_${Date.now()}.jpg`;
      const file = new File([blob], filename, { type: 'image/jpeg' });

      // Upload via apiClient
      const result = await apiClient.uploadFile(OBSERVATIONS_BUCKET, file);
      return { url: result.url, error: null };
    } catch (error: any) {
      console.error('Error uploading observation photo:', error);
      return { url: null, error: error.message || 'Upload failed' };
    }
  },

  // Upload circuit board photo via backend API
  async uploadCircuitBoardPhoto(
    base64Image: string,
    certificateId: string,
    boardId: string
  ): Promise<{ url: string | null; error: string | null }> {
    try {
      // Convert base64 to blob
      const base64Data = base64Image.split(',')[1];
      const byteCharacters = atob(base64Data);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray], { type: 'image/jpeg' });

      // Create file from blob
      const filename = `${certificateId}_${boardId}_${Date.now()}.jpg`;
      const file = new File([blob], filename, { type: 'image/jpeg' });

      // Upload via apiClient
      const result = await apiClient.uploadFile(CIRCUITS_BUCKET, file);
      return { url: result.url, error: null };
    } catch (error: any) {
      console.error('Error uploading circuit board photo:', error);
      return { url: null, error: error.message || 'Upload failed' };
    }
  },

  // Delete observation photo via backend API
  async deleteObservationPhoto(filename: string): Promise<boolean> {
    try {
      await apiClient.deleteFile(OBSERVATIONS_BUCKET, filename);
      return true;
    } catch (error) {
      console.error('Error deleting observation photo:', error);
      return false;
    }
  },

  // Delete circuit board photo via backend API
  async deleteCircuitBoardPhoto(filename: string): Promise<boolean> {
    try {
      await apiClient.deleteFile(CIRCUITS_BUCKET, filename);
      return true;
    } catch (error) {
      console.error('Error deleting circuit board photo:', error);
      return false;
    }
  }
};