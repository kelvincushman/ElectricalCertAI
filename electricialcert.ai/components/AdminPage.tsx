


import React, { useState, useEffect, useCallback } from 'react';
import type { CompanyDetails, Engineer, TestInstrument } from '../types';
import * as settingsService from '../services/settingsService';
import { Icon } from './common/Icon';
import { ImageUpload } from './common/ImageUpload';
import { Spinner } from './Spinner';

type Tab = 'company' | 'engineers' | 'equipment';

const AdminPage: React.FC = () => {
    const [activeTab, setActiveTab] = useState<Tab>('company');
    const [companyDetails, setCompanyDetails] = useState<CompanyDetails | null>(null);
    const [engineers, setEngineers] = useState<Engineer[]>([]);
    const [instruments, setInstruments] = useState<TestInstrument[]>([]);
    
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [saveMessage, setSaveMessage] = useState('');

    const loadData = useCallback(async () => {
        setIsLoading(true);
        try {
            const [companyData, engineersData, instrumentsData] = await Promise.all([
                settingsService.getCompanyDetails(),
                settingsService.getEngineers(),
                settingsService.getTestInstruments(),
            ]);
            setCompanyDetails(companyData);
            setEngineers(engineersData);
            setInstruments(instrumentsData);
        } catch (error) {
            console.error("Failed to load settings:", error);
            // Optionally, show an error message to the user
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        loadData();
    }, [loadData]);

    const handleSave = async () => {
        if (!companyDetails) return;
        setIsSaving(true);
        setSaveMessage('');
        try {
            await Promise.all([
                settingsService.saveCompanyDetails(companyDetails),
                settingsService.saveEngineers(engineers),
                settingsService.saveTestInstruments(instruments),
            ]);
            setSaveMessage('Settings saved successfully!');
            await loadData(); // Refresh data from DB
        } catch (error) {
            setSaveMessage('Error: Could not save settings.');
            console.error(error);
        } finally {
            setIsSaving(false);
            setTimeout(() => setSaveMessage(''), 3000);
        }
    };
    
    // Company Details handlers
    const handleCompanyChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setCompanyDetails(prev => prev ? { ...prev, [e.target.name]: e.target.value } : null);
    };

    // Engineer handlers
    const handleEngineerChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
        const newEngineers = [...engineers];
        newEngineers[index] = { ...newEngineers[index], [e.target.name]: e.target.value };
        setEngineers(newEngineers);
    };
    const addEngineer = () => {
        setEngineers([...engineers, { id: `new_eng_${Date.now()}`, name: '', position: '', signatureUrl: null }]);
    };
    const removeEngineer = (index: number) => {
        setEngineers(engineers.filter((_, i) => i !== index));
    };
    const handleSignatureUpload = (index: number, base64: string) => {
        const newEngineers = [...engineers];
        newEngineers[index].signatureUrl = base64;
        setEngineers(newEngineers);
    };
    const handleSignatureRemove = (index: number) => {
        const newEngineers = [...engineers];
        newEngineers[index].signatureUrl = null;
        setEngineers(newEngineers);
    };

    // Instrument handlers
    const handleInstrumentChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
        const newInstruments = [...instruments];
        newInstruments[index] = { ...newInstruments[index], [e.target.name]: e.target.value };
        setInstruments(newInstruments);
    };
    const addInstrument = () => {
        setInstruments([...instruments, { id: `new_inst_${Date.now()}`, type: '', manufacturer: '', model: '', serialNumber: '' }]);
    };
    const removeInstrument = (index: number) => {
        setInstruments(instruments.filter((_, i) => i !== index));
    };

    const renderTabContent = () => {
        if (isLoading) {
            return <div className="flex justify-center items-center min-h-[300px]"><Spinner text="Loading settings..." /></div>;
        }

        switch (activeTab) {
            case 'company':
                if (!companyDetails) return null;
                return (
                    <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                           <InputField label="Trading Title" name="tradingTitle" value={companyDetails.tradingTitle} onChange={handleCompanyChange} />
                           <InputField label="Enrolment No." name="enrolmentNo" value={companyDetails.enrolmentNo} onChange={handleCompanyChange} />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                           <InputField label="Address" name="address" value={companyDetails.address} onChange={handleCompanyChange} />
                           <InputField label="Town" name="town" value={companyDetails.town} onChange={handleCompanyChange} />
                           <InputField label="County" name="county" value={companyDetails.county} onChange={handleCompanyChange} />
                           <InputField label="Postcode" name="postcode" value={companyDetails.postcode} onChange={handleCompanyChange} />
                        </div>
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                           <InputField label="Telephone" name="telephone" type="tel" value={companyDetails.telephone} onChange={handleCompanyChange} />
                           <InputField label="Mobile" name="mobile" type="tel" value={companyDetails.mobile} onChange={handleCompanyChange} />
                           <InputField label="Email" name="email" type="email" value={companyDetails.email} onChange={handleCompanyChange} />
                           <InputField label="Website" name="website" type="url" value={companyDetails.website} onChange={handleCompanyChange} />
                        </div>
                        <ImageUpload 
                            label="Company Logo"
                            initialImageUrl={companyDetails.logoUrl}
                            onUpload={(base64) => setCompanyDetails(prev => prev ? ({...prev, logoUrl: base64}) : null)}
                            onRemove={() => setCompanyDetails(prev => prev ? ({...prev, logoUrl: null}) : null)}
                        />
                    </div>
                );
            case 'engineers':
                return (
                    <div className="space-y-6">
                        {engineers.map((engineer, index) => (
                           <div key={engineer.id} className="bg-gray-800 p-4 rounded-lg space-y-4 relative border border-gray-700">
                               <button onClick={() => removeEngineer(index)} className="absolute top-3 right-3 text-gray-400 hover:text-red-500 transition-colors" aria-label="Remove Engineer"><Icon icon="trash" className="w-5 h-5"/></button>
                               <h4 className="font-bold text-lg text-brand-text">Engineer #{index + 1}</h4>
                               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                   <InputField label="Name" name="name" value={engineer.name} onChange={e => handleEngineerChange(index, e)} />
                                   <InputField label="Position" name="position" value={engineer.position} onChange={e => handleEngineerChange(index, e)} />
                               </div>
                               <ImageUpload 
                                   label="Signature"
                                   initialImageUrl={engineer.signatureUrl}
                                   onUpload={(base64) => handleSignatureUpload(index, base64)}
                                   onRemove={() => handleSignatureRemove(index)}
                               />
                           </div>
                        ))}
                        <button onClick={addEngineer} className="px-4 py-2 bg-brand-secondary hover:bg-teal-500 rounded-md transition-colors font-semibold">Add Engineer</button>
                    </div>
                );
            case 'equipment':
                return (
                    <div className="space-y-6">
                        {instruments.map((instrument, index) => (
                            <div key={instrument.id} className="bg-gray-800 p-4 rounded-lg space-y-4 relative border border-gray-700">
                                <button onClick={() => removeInstrument(index)} className="absolute top-3 right-3 text-gray-400 hover:text-red-500 transition-colors" aria-label="Remove Instrument"><Icon icon="trash" className="w-5 h-5"/></button>
                                <h4 className="font-bold text-lg text-brand-text">Instrument #{index + 1}</h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <InputField label="Type" name="type" value={instrument.type} onChange={e => handleInstrumentChange(index, e)} placeholder="e.g., Multifunction Tester"/>
                                    <InputField label="Manufacturer" name="manufacturer" value={instrument.manufacturer} onChange={e => handleInstrumentChange(index, e)} />
                                    <InputField label="Model" name="model" value={instrument.model} onChange={e => handleInstrumentChange(index, e)} />
                                    <InputField label="Serial Number" name="serialNumber" value={instrument.serialNumber} onChange={e => handleInstrumentChange(index, e)} />
                                </div>
                            </div>
                        ))}
                        <button onClick={addInstrument} className="px-4 py-2 bg-brand-secondary hover:bg-teal-500 rounded-md transition-colors font-semibold">Add Test Instrument</button>
                    </div>
                );
        }
    };

    return (
        <div className="w-full max-w-4xl mx-auto p-4">
             <div className="text-center mb-8">
                <Icon icon="settings" className="w-16 h-16 mx-auto mb-2 text-brand-primary"/>
                <h2 className="text-4xl font-bold">My Details & Settings</h2>
                <p className="text-lg text-brand-text-dim">Manage your company info to speed up certificate creation.</p>
            </div>
            
            <div className="mb-6 border-b-2 border-gray-700 flex justify-center">
                <TabButton label="Company Details" isActive={activeTab === 'company'} onClick={() => setActiveTab('company')} />
                <TabButton label="Engineers" isActive={activeTab === 'engineers'} onClick={() => setActiveTab('engineers')} />
                <TabButton label="Test Equipment" isActive={activeTab === 'equipment'} onClick={() => setActiveTab('equipment')} />
            </div>

            <div className="bg-brand-surface p-8 rounded-lg shadow-xl mb-6">
                {renderTabContent()}
            </div>

            <div className="flex justify-end items-center gap-4">
                {saveMessage && <span className={`transition-opacity duration-300 ${saveMessage.includes('Error') ? 'text-red-400' : 'text-green-400'}`}>{saveMessage}</span>}
                <button 
                    onClick={handleSave} 
                    disabled={isSaving || isLoading}
                    className="px-6 py-3 bg-brand-primary hover:bg-blue-500 rounded-md transition-colors font-bold text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isSaving ? 'Saving...' : 'Save All Settings'}
                </button>
            </div>
        </div>
    );
};

const TabButton: React.FC<{label: string; isActive: boolean; onClick: () => void}> = ({ label, isActive, onClick }) => (
    <button onClick={onClick} className={`px-6 py-3 text-lg font-semibold border-b-4 transition-colors -mb-0.5 ${isActive ? 'text-brand-primary border-brand-primary' : 'text-brand-text-dim border-transparent hover:text-white hover:border-gray-500'}`}>
        {label}
    </button>
);

const InputField: React.FC<{label: string, name: string, value: string, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void, type?: string, placeholder?: string}> = ({label, name, value, onChange, type = 'text', placeholder}) => (
    <div>
        <label htmlFor={name} className="block text-sm font-medium text-brand-text-dim mb-2">{label}</label>
        <input
            id={name}
            name={name}
            type={type}
            value={value || ''} // Ensure value is not null/undefined
            onChange={onChange}
            placeholder={placeholder}
            className="w-full px-4 py-2 bg-gray-700 border-2 border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent transition"
        />
    </div>
);

export default AdminPage;