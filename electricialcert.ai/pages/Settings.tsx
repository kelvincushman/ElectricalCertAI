import React, { useState, useEffect } from 'react';
import { apiClient } from '../services/apiClient';

interface AppSettings {
  defaultCertType: string;
  certificateColor: string;
  autoSaveInterval: number;
  enableVoice: boolean;
  enableAISuggestions: boolean;
  enablePhotoAnalysis: boolean;
  emailReminders: boolean;
  monthlyReports: boolean;
  patRetestPeriod: number;
  dateFormat: string;
  currencySymbol: string;
  vatRate: number;
}

const DEFAULT_SETTINGS: AppSettings = {
  defaultCertType: '',
  certificateColor: '#10b981',
  autoSaveInterval: 60,
  enableVoice: true,
  enableAISuggestions: true,
  enablePhotoAnalysis: true,
  emailReminders: true,
  monthlyReports: false,
  patRetestPeriod: 12,
  dateFormat: 'DD/MM/YYYY',
  currencySymbol: '£',
  vatRate: 20
};

export const Settings: React.FC = () => {
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const user = await apiClient.getCurrentUser();
      if (!user) return;

      // Load from localStorage for now (TODO: add backend endpoint)
      const savedSettings = localStorage.getItem('user_settings');
      if (savedSettings) {
        setSettings({ ...DEFAULT_SETTINGS, ...JSON.parse(savedSettings) });
      }
    } catch (error) {
      console.error('Error loading settings:', error);
    } finally {
      setLoading(false);
    }
  };

  const saveSettings = async () => {
    setSaving(true);
    try {
      const user = await apiClient.getCurrentUser();
      if (!user) return;

      // Save to localStorage for now (TODO: add backend endpoint)
      localStorage.setItem('user_settings', JSON.stringify(settings));

      // Also save theme color separately for useTheme hook
      localStorage.setItem('theme_color', settings.certificateColor);

      alert('Settings saved successfully!');
    } catch (error) {
      console.error('Error saving settings:', error);
      alert('Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  const resetToDefaults = () => {
    if (confirm('Are you sure you want to reset all settings to defaults?')) {
      setSettings({
        defaultCertType: '',
        certificateColor: '#10b981',
        autoSaveInterval: 60,
        enableVoice: true,
        enableAISuggestions: true,
        enablePhotoAnalysis: true,
        emailReminders: true,
        monthlyReports: false,
        patRetestPeriod: 12,
        dateFormat: 'DD/MM/YYYY',
        currencySymbol: '£',
        vatRate: 20
      });
    }
  };

  const updateSetting = (key: keyof AppSettings, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-primary"></div>
      </div>
    );
  }

  return (
    <div className="settings-page max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Settings</h1>
      
      <div className="settings-sections space-y-6">
        <SettingsSection title="Certificate Preferences">
          <Setting label="Default Certificate Type">
            <select 
              value={settings.defaultCertType} 
              onChange={(e) => updateSetting('defaultCertType', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-brand-primary"
            >
              <option value="">None</option>
              <option value="EICR">EICR - Electrical Installation Condition Report</option>
              <option value="EIC">EIC - Electrical Installation Certificate</option>
              <option value="MW">MW - Minor Works Certificate</option>
              <option value="MW3">MW3 - Minor Works (3 Circuits)</option>
            </select>
          </Setting>
          
          <Setting label="Certificate Color Scheme">
            <div className="flex flex-col space-y-3">
              <div className="flex items-center space-x-2">
                {/* Preset color buttons */}
                {[
                  { name: 'Emerald', color: '#10b981' },
                  { name: 'Blue', color: '#3b82f6' },
                  { name: 'Purple', color: '#8b5cf6' },
                  { name: 'Orange', color: '#f97316' },
                  { name: 'Red', color: '#ef4444' },
                ].map((preset) => (
                  <button
                    key={preset.color}
                    onClick={() => updateSetting('certificateColor', preset.color)}
                    className={`w-8 h-8 rounded-full border-2 transition-transform ${
                      settings.certificateColor === preset.color
                        ? 'border-gray-800 scale-110'
                        : 'border-transparent hover:scale-105'
                    }`}
                    style={{ backgroundColor: preset.color }}
                    title={preset.name}
                  />
                ))}
              </div>
              <div className="flex items-center space-x-3">
                <input
                  type="color"
                  value={settings.certificateColor}
                  onChange={(e) => updateSetting('certificateColor', e.target.value)}
                  className="h-8 w-16 cursor-pointer"
                />
                <span className="text-sm text-gray-600">Custom: {settings.certificateColor}</span>
              </div>
            </div>
          </Setting>
          
          <Setting label="Auto-save Interval">
            <select 
              value={settings.autoSaveInterval} 
              onChange={(e) => updateSetting('autoSaveInterval', parseInt(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-brand-primary"
            >
              <option value="30">30 seconds</option>
              <option value="60">1 minute</option>
              <option value="300">5 minutes</option>
              <option value="0">Disabled</option>
            </select>
          </Setting>
        </SettingsSection>
        
        <SettingsSection title="AI Assistant Settings">
          <Setting label="Enable Voice Commands">
            <Toggle
              checked={settings.enableVoice}
              onChange={(checked) => updateSetting('enableVoice', checked)}
            />
          </Setting>
          
          <Setting label="AI Suggestions">
            <Toggle
              checked={settings.enableAISuggestions}
              onChange={(checked) => updateSetting('enableAISuggestions', checked)}
            />
          </Setting>
          
          <Setting label="Auto-populate from Photos">
            <Toggle
              checked={settings.enablePhotoAnalysis}
              onChange={(checked) => updateSetting('enablePhotoAnalysis', checked)}
            />
          </Setting>
        </SettingsSection>
        
        <SettingsSection title="Email Notifications">
          <Setting label="Certificate Reminders">
            <Toggle
              checked={settings.emailReminders}
              onChange={(checked) => updateSetting('emailReminders', checked)}
            />
          </Setting>
          
          <Setting label="Monthly Reports">
            <Toggle
              checked={settings.monthlyReports}
              onChange={(checked) => updateSetting('monthlyReports', checked)}
            />
          </Setting>
        </SettingsSection>
        
        <SettingsSection title="PAT Testing">
          <Setting label="Default Retest Period">
            <select 
              value={settings.patRetestPeriod} 
              onChange={(e) => updateSetting('patRetestPeriod', parseInt(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-brand-primary"
            >
              <option value="3">3 months</option>
              <option value="6">6 months</option>
              <option value="12">12 months</option>
              <option value="24">24 months</option>
            </select>
          </Setting>
        </SettingsSection>
        
        <SettingsSection title="Regional Settings">
          <Setting label="Date Format">
            <select 
              value={settings.dateFormat} 
              onChange={(e) => updateSetting('dateFormat', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-brand-primary"
            >
              <option value="DD/MM/YYYY">DD/MM/YYYY</option>
              <option value="MM/DD/YYYY">MM/DD/YYYY</option>
              <option value="YYYY-MM-DD">YYYY-MM-DD</option>
            </select>
          </Setting>
          
          <Setting label="Currency Symbol">
            <select 
              value={settings.currencySymbol} 
              onChange={(e) => updateSetting('currencySymbol', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-brand-primary"
            >
              <option value="£">£ (GBP)</option>
              <option value="€">€ (EUR)</option>
              <option value="$">$ (USD)</option>
            </select>
          </Setting>
          
          <Setting label="VAT Rate (%)">
            <input
              type="number"
              value={settings.vatRate}
              onChange={(e) => updateSetting('vatRate', parseFloat(e.target.value))}
              min="0"
              max="100"
              step="0.1"
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-brand-primary"
            />
          </Setting>
        </SettingsSection>
      </div>
      
      <div className="settings-actions mt-8 space-x-4">
        <button 
          onClick={saveSettings} 
          disabled={saving}
          className="px-6 py-2 bg-brand-primary text-white rounded hover:bg-brand-primary-dark transition-colors disabled:opacity-50"
        >
          {saving ? 'Saving...' : 'Save Settings'}
        </button>
        <button 
          onClick={resetToDefaults}
          className="px-6 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 transition-colors"
        >
          Reset to Defaults
        </button>
      </div>
    </div>
  );
};

// Settings Section Component
const SettingsSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-xl font-semibold mb-4">{title}</h2>
      <div className="space-y-4">
        {children}
      </div>
    </div>
  );
};

// Setting Component
const Setting: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => {
  return (
    <div className="flex items-center justify-between py-2">
      <label className="text-sm font-medium text-gray-700 flex-1">{label}</label>
      <div className="flex-1 max-w-xs">
        {children}
      </div>
    </div>
  );
};

// Toggle Component
const Toggle: React.FC<{
  checked: boolean;
  onChange: (checked: boolean) => void;
}> = ({ checked, onChange }) => {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
        checked ? 'bg-brand-primary' : 'bg-gray-200'
      }`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
          checked ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  );
};