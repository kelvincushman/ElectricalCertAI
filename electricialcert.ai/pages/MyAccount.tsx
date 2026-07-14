import React, { useState, useEffect } from 'react';
import { apiClient } from '../services/apiClient';
import { DigitalSignature } from '../components/DigitalSignature';

interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  phone: string;
  qualifications: string;
  registrationNumber: string;
  signature?: string;
}

interface CompanyDetails {
  id: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  website?: string;
  logo?: string;
}

export const MyAccount: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'profile' | 'company' | 'signature'>('profile');
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [company, setCompany] = useState<CompanyDetails | null>(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    setLoading(true);
    try {
      const user = await apiClient.getCurrentUser();
      if (!user) return;

      // Load user profile
      try {
        const profileData = await apiClient.getProfile();
        if (profileData) {
          setProfile({
            id: profileData.id || user.user_id,
            email: user.email || '',
            fullName: profileData.full_name || `${user.first_name} ${user.last_name}`,
            phone: profileData.phone || '',
            qualifications: profileData.qualifications || '',
            registrationNumber: profileData.registration_number || '',
            signature: profileData.signature || ''
          });
        } else {
          // Set default profile if none exists
          setProfile({
            id: user.user_id,
            email: user.email || '',
            fullName: `${user.first_name} ${user.last_name}`,
            phone: '',
            qualifications: '',
            registrationNumber: '',
            signature: ''
          });
        }
      } catch (err) {
        // Set default profile on error
        setProfile({
          id: user.user_id,
          email: user.email || '',
          fullName: `${user.first_name} ${user.last_name}`,
          phone: '',
          qualifications: '',
          registrationNumber: '',
          signature: ''
        });
      }

      // Load company details
      try {
        const companyData = await apiClient.getCompany();
        if (companyData) {
          setCompany({
            id: companyData.id,
            name: companyData.name || '',
            address: companyData.address || '',
            phone: companyData.phone || '',
            email: companyData.email || '',
            website: companyData.website || '',
            logo: companyData.logo || ''
          });
        } else {
          // Set default company if none exists
          setCompany({
            id: 'new',
            name: '',
            address: '',
            phone: '',
            email: '',
            website: '',
            logo: ''
          });
        }
      } catch (err) {
        // Set default company on error
        setCompany({
          id: 'new',
          name: '',
          address: '',
          phone: '',
          email: '',
          website: '',
          logo: ''
        });
      }
    } catch (error) {
      console.error('Error loading user data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProfile = async (data: Partial<UserProfile>) => {
    if (!profile) return;

    setSaving(true);
    try {
      await apiClient.updateProfile({
        full_name: data.fullName,
        phone: data.phone,
        qualifications: data.qualifications,
        registration_number: data.registrationNumber
      });

      setProfile({ ...profile, ...data });
      alert('Profile updated successfully!');
    } catch (error) {
      console.error('Error updating profile:', error);
      alert('Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const handleUpdateCompany = async (data: Partial<CompanyDetails>) => {
    if (!company) return;

    setSaving(true);
    try {
      await apiClient.updateCompany({
        name: data.name,
        address: data.address,
        phone: data.phone,
        email: data.email,
        website: data.website,
        logo: data.logo
      });

      setCompany({ ...company, ...data });
      alert('Company details updated successfully!');
    } catch (error) {
      console.error('Error updating company:', error);
      alert('Failed to update company details');
    } finally {
      setSaving(false);
    }
  };

  const handleUpdateSignature = async (signature: string) => {
    if (!profile) return;

    setSaving(true);
    try {
      await apiClient.updateSignature(signature);
      setProfile({ ...profile, signature });
      alert('Signature updated successfully!');
    } catch (error) {
      console.error('Error updating signature:', error);
      alert('Failed to update signature');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-primary"></div>
      </div>
    );
  }

  return (
    <div className="my-account-page max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">My Account</h1>
      
      <div className="account-tabs flex space-x-1 mb-6 border-b">
        <button
          className={`px-4 py-2 font-medium transition-colors ${
            activeTab === 'profile' 
              ? 'border-b-2 border-brand-primary text-brand-primary' 
              : 'text-gray-600 hover:text-gray-800'
          }`}
          onClick={() => setActiveTab('profile')}
        >
          Profile Details
        </button>
        <button
          className={`px-4 py-2 font-medium transition-colors ${
            activeTab === 'company' 
              ? 'border-b-2 border-brand-primary text-brand-primary' 
              : 'text-gray-600 hover:text-gray-800'
          }`}
          onClick={() => setActiveTab('company')}
        >
          Company Details
        </button>
        <button
          className={`px-4 py-2 font-medium transition-colors ${
            activeTab === 'signature' 
              ? 'border-b-2 border-brand-primary text-brand-primary' 
              : 'text-gray-600 hover:text-gray-800'
          }`}
          onClick={() => setActiveTab('signature')}
        >
          Signature
        </button>
      </div>
      
      <div className="tab-content bg-white rounded-lg shadow p-6">
        {activeTab === 'profile' && profile && (
          <ProfileForm
            profile={profile}
            onSave={handleUpdateProfile}
            saving={saving}
          />
        )}
        
        {activeTab === 'company' && company && (
          <CompanyForm
            company={company}
            onSave={handleUpdateCompany}
            saving={saving}
          />
        )}
        
        {activeTab === 'signature' && (
          <SignatureManager
            signature={profile?.signature}
            onSave={handleUpdateSignature}
            saving={saving}
          />
        )}
      </div>
      
      <div className="account-actions mt-8 space-y-4">
        <button className="w-full sm:w-auto px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors">
          Change Password
        </button>
        <button className="w-full sm:w-auto px-6 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 transition-colors ml-0 sm:ml-4">
          Export My Data
        </button>
        <button className="w-full sm:w-auto px-6 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors ml-0 sm:ml-4">
          Delete Account
        </button>
      </div>
    </div>
  );
};

// Profile Form Component
const ProfileForm: React.FC<{
  profile: UserProfile;
  onSave: (data: Partial<UserProfile>) => void;
  saving: boolean;
}> = ({ profile, onSave, saving }) => {
  const [formData, setFormData] = useState({
    fullName: profile.fullName,
    phone: profile.phone,
    qualifications: profile.qualifications,
    registrationNumber: profile.registrationNumber
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Email Address
        </label>
        <input
          type="email"
          value={profile.email}
          disabled
          className="w-full px-3 py-2 border border-gray-300 rounded bg-gray-100"
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Full Name
        </label>
        <input
          type="text"
          value={formData.fullName}
          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-brand-primary"
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Phone Number
        </label>
        <input
          type="tel"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-brand-primary"
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Qualifications
        </label>
        <textarea
          value={formData.qualifications}
          onChange={(e) => setFormData({ ...formData, qualifications: e.target.value })}
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-brand-primary"
          placeholder="e.g., City & Guilds 2391, 18th Edition"
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Registration Number
        </label>
        <input
          type="text"
          value={formData.registrationNumber}
          onChange={(e) => setFormData({ ...formData, registrationNumber: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-brand-primary"
          placeholder="e.g., NICEIC Registration"
        />
      </div>
      
      <button
        type="submit"
        disabled={saving}
        className="px-6 py-2 bg-brand-primary text-white rounded hover:bg-brand-primary-dark transition-colors disabled:opacity-50"
      >
        {saving ? 'Saving...' : 'Save Profile'}
      </button>
    </form>
  );
};

// Company Form Component
const CompanyForm: React.FC<{
  company: CompanyDetails;
  onSave: (data: Partial<CompanyDetails>) => void;
  saving: boolean;
}> = ({ company, onSave, saving }) => {
  const [formData, setFormData] = useState({
    name: company.name,
    address: company.address,
    phone: company.phone,
    email: company.email,
    website: company.website || ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Company Name
        </label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-brand-primary"
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Company Address
        </label>
        <textarea
          value={formData.address}
          onChange={(e) => setFormData({ ...formData, address: e.target.value })}
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-brand-primary"
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Company Phone
        </label>
        <input
          type="tel"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-brand-primary"
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Company Email
        </label>
        <input
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-brand-primary"
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Website
        </label>
        <input
          type="url"
          value={formData.website}
          onChange={(e) => setFormData({ ...formData, website: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-brand-primary"
          placeholder="https://www.example.com"
        />
      </div>
      
      <button
        type="submit"
        disabled={saving}
        className="px-6 py-2 bg-brand-primary text-white rounded hover:bg-brand-primary-dark transition-colors disabled:opacity-50"
      >
        {saving ? 'Saving...' : 'Save Company Details'}
      </button>
    </form>
  );
};

// Signature Manager Component
const SignatureManager: React.FC<{
  signature?: string;
  onSave: (signature: string) => void;
  saving: boolean;
}> = ({ signature, onSave, saving }) => {
  const [currentSignature, setCurrentSignature] = useState(signature || '');

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium">Digital Signature</h3>
      <p className="text-sm text-gray-600">
        Your signature will be used on certificates. Draw your signature below.
      </p>
      
      <DigitalSignature
        value={currentSignature}
        onChange={setCurrentSignature}
        width={400}
        height={150}
      />
      
      <button
        onClick={() => onSave(currentSignature)}
        disabled={saving || !currentSignature}
        className="px-6 py-2 bg-brand-primary text-white rounded hover:bg-brand-primary-dark transition-colors disabled:opacity-50"
      >
        {saving ? 'Saving...' : 'Save Signature'}
      </button>
    </div>
  );
};