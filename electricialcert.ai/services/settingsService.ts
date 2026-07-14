/**
 * Settings Service - Uses new Express backend API
 */

import { apiClient } from './apiClient';
import type { CompanyDetails, Engineer, TestInstrument } from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api/v1';

const defaultCompanyDetails: CompanyDetails = {
  tradingTitle: '', address: '', town: '', county: '', postcode: '',
  telephone: '', mobile: '', enrolmentNo: '', email: '', website: '', logoUrl: null,
};

// Helper function for authenticated API requests
async function authenticatedRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const accessToken = localStorage.getItem('access_token');

  if (!accessToken) {
    throw new Error('Not authenticated');
  }

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${accessToken}`,
    ...((options.headers as Record<string, string>) || {}),
  };

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error?.message || `HTTP ${response.status}`);
  }

  return response.json();
}

// --- Company Details ---
export const getCompanyDetails = async (): Promise<CompanyDetails> => {
  if (!apiClient.isAuthenticated()) return defaultCompanyDetails;

  try {
    const response = await authenticatedRequest<any>('/settings/company');

    if (!response.success || !response.company) {
      return defaultCompanyDetails;
    }

    const data = response.company;

    // Map snake_case from API to camelCase for the app
    return {
      id: data.id,
      tradingTitle: data.trading_title ?? '',
      address: data.address ?? '',
      town: data.town ?? '',
      county: data.county ?? '',
      postcode: data.postcode ?? '',
      telephone: data.telephone ?? '',
      mobile: data.mobile ?? '',
      enrolmentNo: data.enrolment_no ?? '',
      email: data.email ?? '',
      website: data.website ?? '',
      logoUrl: data.logo_url ?? null,
    };
  } catch (error) {
    if ((error as Error).message !== 'Not authenticated') {
      console.error("Error fetching company details:", error);
    }
    return defaultCompanyDetails;
  }
};

export const saveCompanyDetails = async (details: CompanyDetails) => {
  if (!apiClient.isAuthenticated()) {
    throw new Error("User not authenticated.");
  }

  const { id, tradingTitle, enrolmentNo, logoUrl, ...rest } = details;

  const detailsForApi = {
    ...rest,
    trading_title: tradingTitle,
    enrolment_no: enrolmentNo,
    logo_url: logoUrl,
  };

  await authenticatedRequest<any>('/settings/company', {
    method: 'PUT',
    body: JSON.stringify(detailsForApi),
  });
};

// --- Engineers ---
export const getEngineers = async (): Promise<Engineer[]> => {
  if (!apiClient.isAuthenticated()) return [];

  try {
    const response = await authenticatedRequest<any>('/settings/engineers');

    if (!response.success || !response.engineers) {
      return [];
    }

    return response.engineers.map((eng: any) => ({
      id: eng.id,
      name: eng.name ?? '',
      position: eng.position ?? '',
      signatureUrl: eng.signature_url ?? null,
    }));
  } catch (error) {
    if ((error as Error).message !== 'Not authenticated') {
      console.error('Error fetching engineers:', error);
    }
    return [];
  }
};

export const saveEngineers = async (engineers: Engineer[]) => {
  if (!apiClient.isAuthenticated()) {
    throw new Error("User not authenticated.");
  }

  // Prepare records for API, converting to snake_case
  const engineersForApi = engineers.map(({ id, signatureUrl, ...rest }) => ({
    ...rest,
    signature_url: signatureUrl
  }));

  await authenticatedRequest<any>('/settings/engineers', {
    method: 'PUT',
    body: JSON.stringify({ engineers: engineersForApi }),
  });
};

// --- Test Equipment ---
export const getTestInstruments = async (): Promise<TestInstrument[]> => {
  if (!apiClient.isAuthenticated()) return [];

  try {
    const response = await authenticatedRequest<any>('/settings/instruments');

    if (!response.success || !response.instruments) {
      return [];
    }

    return response.instruments.map((inst: any) => ({
      id: inst.id,
      type: inst.type ?? '',
      manufacturer: inst.manufacturer ?? '',
      model: inst.model ?? '',
      serialNumber: inst.serial_number ?? ''
    }));
  } catch (error) {
    if ((error as Error).message !== 'Not authenticated') {
      console.error('Error fetching instruments:', error);
    }
    return [];
  }
};

export const saveTestInstruments = async (instruments: TestInstrument[]) => {
  if (!apiClient.isAuthenticated()) {
    throw new Error("User not authenticated.");
  }

  // Prepare records for API, converting to snake_case
  const instrumentsForApi = instruments.map(({ id, serialNumber, ...rest }) => ({
    ...rest,
    serial_number: serialNumber,
  }));

  await authenticatedRequest<any>('/settings/instruments', {
    method: 'PUT',
    body: JSON.stringify({ instruments: instrumentsForApi }),
  });
};

// ============================================================
// Voice Agent Preferences
// User-configurable settings for the voice assistant
// ============================================================

export interface VoicePreferences {
  /**
   * Confirmation level for voice commands:
   * - 'all': Confirm every field update before applying
   * - 'ambiguous': Only confirm when uncertain or for critical fields
   * - 'none': Auto-apply all recognized commands without confirmation
   */
  confirmationLevel: 'all' | 'ambiguous' | 'none';

  /**
   * Read back values after updating
   * When enabled, the agent will speak the value back after setting it
   */
  readBackValues: boolean;

  /**
   * TTS speech speed multiplier (0.75 - 1.5)
   */
  speechSpeed: number;

  /**
   * Preferred voice ID for text-to-speech
   * Leave empty for system default
   */
  preferredVoice: string;

  /**
   * Auto-switch between certificate and knowledge mode
   * When enabled, agent detects intent and switches modes automatically
   */
  autoSwitchMode: boolean;

  /**
   * Enable/disable voice assistant entirely
   */
  enabled: boolean;
}

const defaultVoicePreferences: VoicePreferences = {
  confirmationLevel: 'ambiguous',
  readBackValues: true,
  speechSpeed: 1.0,
  preferredVoice: '',
  autoSwitchMode: true,
  enabled: true,
};

// Local storage key for voice preferences
const VOICE_PREFS_KEY = 'voice_preferences';

/**
 * Get voice preferences (local storage with server sync)
 * Voice preferences are stored locally for fast access and synced to server for backup
 */
export const getVoicePreferences = async (): Promise<VoicePreferences> => {
  // First try local storage for fast access
  const localPrefs = localStorage.getItem(VOICE_PREFS_KEY);
  if (localPrefs) {
    try {
      return { ...defaultVoicePreferences, ...JSON.parse(localPrefs) };
    } catch {
      // Invalid JSON, fall back to defaults
    }
  }

  // If authenticated, try to sync from server
  if (apiClient.isAuthenticated()) {
    try {
      const response = await authenticatedRequest<any>('/settings/voice-preferences');
      if (response.success && response.preferences) {
        const prefs = {
          confirmationLevel: response.preferences.confirmation_level ?? defaultVoicePreferences.confirmationLevel,
          readBackValues: response.preferences.read_back_values ?? defaultVoicePreferences.readBackValues,
          speechSpeed: response.preferences.speech_speed ?? defaultVoicePreferences.speechSpeed,
          preferredVoice: response.preferences.preferred_voice ?? defaultVoicePreferences.preferredVoice,
          autoSwitchMode: response.preferences.auto_switch_mode ?? defaultVoicePreferences.autoSwitchMode,
          enabled: response.preferences.enabled ?? defaultVoicePreferences.enabled,
        };
        // Cache locally
        localStorage.setItem(VOICE_PREFS_KEY, JSON.stringify(prefs));
        return prefs;
      }
    } catch (error) {
      if ((error as Error).message !== 'Not authenticated') {
        console.warn('Failed to fetch voice preferences from server:', error);
      }
    }
  }

  return defaultVoicePreferences;
};

/**
 * Save voice preferences (local + server sync)
 */
export const saveVoicePreferences = async (preferences: Partial<VoicePreferences>): Promise<void> => {
  // Merge with current preferences
  const current = await getVoicePreferences();
  const updated = { ...current, ...preferences };

  // Save to local storage immediately
  localStorage.setItem(VOICE_PREFS_KEY, JSON.stringify(updated));

  // Sync to server if authenticated
  if (apiClient.isAuthenticated()) {
    try {
      await authenticatedRequest<any>('/settings/voice-preferences', {
        method: 'PUT',
        body: JSON.stringify({
          confirmation_level: updated.confirmationLevel,
          read_back_values: updated.readBackValues,
          speech_speed: updated.speechSpeed,
          preferred_voice: updated.preferredVoice,
          auto_switch_mode: updated.autoSwitchMode,
          enabled: updated.enabled,
        }),
      });
    } catch (error) {
      // Don't throw - local save succeeded
      console.warn('Failed to sync voice preferences to server:', error);
    }
  }
};

/**
 * Reset voice preferences to defaults
 */
export const resetVoicePreferences = async (): Promise<void> => {
  localStorage.removeItem(VOICE_PREFS_KEY);
  await saveVoicePreferences(defaultVoicePreferences);
};

/**
 * Get voice preferences synchronously from local storage
 * Use this for immediate access without async/await
 */
export const getVoicePreferencesSync = (): VoicePreferences => {
  const localPrefs = localStorage.getItem(VOICE_PREFS_KEY);
  if (localPrefs) {
    try {
      return { ...defaultVoicePreferences, ...JSON.parse(localPrefs) };
    } catch {
      // Invalid JSON
    }
  }
  return defaultVoicePreferences;
};
