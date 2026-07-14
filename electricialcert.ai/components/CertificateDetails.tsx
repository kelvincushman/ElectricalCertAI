
import React, { useState, useMemo } from 'react';
import type { CertificateType, PhaseType, Address } from '../types';
import { CERTIFICATE_TYPE_OPTIONS } from '../types';
import { PlacesAutocomplete } from './PlacesAutocomplete';
import { formatUKAddressString } from './UKAddressFormatter';

interface CertificateDetailsProps {
    onStart: (details: { clientName: string; address: string; certificateType: CertificateType, phaseType: PhaseType }) => Promise<void>;
    initialData: Partial<{ clientName: string; address: string; certificateType: CertificateType; phaseType: PhaseType; }>;
}

export const CertificateDetails: React.FC<CertificateDetailsProps> = ({ onStart, initialData }) => {
    const [clientName, setClientName] = useState(initialData.clientName || '');
    const [address, setAddress] = useState(initialData.address || '');
    const [certificateType, setCertificateType] = useState<CertificateType>(initialData.certificateType || '3');
    const [phaseType, setPhaseType] = useState<PhaseType>(initialData.phaseType || 'single-phase');
    const [isStarting, setIsStarting] = useState(false);

    const isFormValid = useMemo(() => clientName.trim() !== '' && address.trim() !== '', [clientName, address]);

    const handleStart = async () => {
        if (isFormValid && !isStarting) {
            setIsStarting(true);
            await onStart({ clientName, address, certificateType, phaseType });
            setIsStarting(false);
        }
    }

    return (
        <div className="w-full max-w-4xl mx-auto p-4 flex flex-col items-center">
            <div className="text-center mb-8">
                <h2 className="text-4xl font-bold mb-2">Create New Certificate</h2>
                <p className="text-lg text-brand-text-dim">Enter the installation details to begin.</p>
            </div>

            <div className="w-full bg-brand-surface p-8 rounded-lg shadow-xl mb-8">
                <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); handleStart(); }}>
                    {/* Client & Address */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label htmlFor="clientName" className="block text-sm font-medium text-brand-text-dim mb-2">Client Name</label>
                            <input
                                type="text"
                                id="clientName"
                                value={clientName}
                                onChange={(e) => setClientName(e.target.value)}
                                className="w-full px-4 py-2 bg-gray-700 border-2 border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent transition"
                                placeholder="e.g., John Doe"
                            />
                        </div>
                        <div>
                            <label htmlFor="address" className="block text-sm font-medium text-brand-text-dim mb-2">Installation Address</label>
                             <PlacesAutocomplete
                                defaultValue={address}
                                onAddressSelect={(selected: Address | null) => {
                                    if (selected) {
                                        // Use UK-formatted address string for better readability
                                        const formattedAddress = formatUKAddressString(selected);
                                        setAddress(formattedAddress);
                                    } else {
                                        setAddress('');
                                    }
                                }}
                            />
                        </div>
                    </div>

                    {/* Cert Type & Phase */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                       <div>
                            <label className="block text-sm font-medium text-brand-text-dim mb-2">Certificate Type</label>
                            <select
                                value={certificateType}
                                onChange={(e) => setCertificateType(e.target.value as CertificateType)}
                                className="w-full px-4 py-2 bg-gray-700 border-2 border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent transition"
                            >
                               {Object.entries(CERTIFICATE_TYPE_OPTIONS).map(([value, text]) => (
                                    <option key={value} value={value}>{text}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                             <label className="block text-sm font-medium text-brand-text-dim mb-2">Phase System</label>
                             <div className="flex items-center space-x-2 bg-gray-700 rounded-md p-1 border-2 border-gray-600">
                                <button type="button" onClick={() => setPhaseType('single-phase')} className={`w-1/2 py-1 rounded transition-colors ${phaseType === 'single-phase' ? 'bg-brand-primary text-white font-semibold' : 'hover:bg-gray-600'}`}>Single-Phase</button>
                                <button type="button" onClick={() => setPhaseType('three-phase')} className={`w-1/2 py-1 rounded transition-colors ${phaseType === 'three-phase' ? 'bg-brand-primary text-white font-semibold' : 'hover:bg-gray-600'}`}>Three-Phase</button>
                             </div>
                        </div>
                    </div>
                </form>
            </div>
            
            <div className="w-full flex justify-end">
                <button
                    onClick={handleStart}
                    disabled={!isFormValid || isStarting}
                    className="px-8 py-4 bg-brand-primary text-white font-bold text-lg rounded-md transition-all duration-300 enabled:hover:bg-blue-500 enabled:hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isStarting ? 'Loading...' : 'Start Inspection'}
                </button>
            </div>
        </div>
    );
};