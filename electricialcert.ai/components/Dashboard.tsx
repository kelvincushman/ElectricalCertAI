


import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Icon } from './common/Icon';
import { getCertificates } from '../services/certificateService';
import type { Certificate } from '../types';
import { CERTIFICATE_TYPE_OPTIONS } from '../types';
import { Spinner } from './Spinner';


interface DashboardProps {
    onNavigate?: (page: any) => void; // Made optional for compatibility
}

interface DashboardCardProps {
    icon: 'newCert' | 'aiChat' | 'settings';
    title: string;
    description: string;
    onClick: () => void;
}

const DashboardCard: React.FC<DashboardCardProps> = ({ icon, title, description, onClick }) => (
    <button
        onClick={onClick}
        className="w-full p-8 text-left bg-brand-surface rounded-xl border-2 border-gray-700 shadow-lg transition-all duration-300 transform hover:border-brand-primary hover:scale-105 hover:shadow-2xl focus:outline-none focus:ring-4 focus:ring-brand-primary/50"
    >
        <div className="flex items-start space-x-6">
            <div className="flex-shrink-0 bg-brand-primary/10 p-4 rounded-lg">
                 <Icon icon={icon} className="w-12 h-12 text-brand-primary" />
            </div>
            <div>
                <h3 className="text-2xl font-bold text-brand-text mb-1">{title}</h3>
                <p className="text-brand-text-dim">{description}</p>
            </div>
        </div>
    </button>
);


export const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
    const navigate = useNavigate();
    const [certificates, setCertificates] = useState<Certificate[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const fetchCertificates = useCallback(async () => {
        setIsLoading(true);
        try {
            const certs = await getCertificates();
            setCertificates(certs);
        } catch (error) {
            console.error("Failed to fetch certificates:", error);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchCertificates();
        
        // Refresh data when the window gains focus, in case data was changed in another tab.
        window.addEventListener('focus', fetchCertificates);
        return () => {
            window.removeEventListener('focus', fetchCertificates);
        };
    }, [fetchCertificates]);

    return (
        <div className="w-full max-w-6xl mx-auto p-4 flex flex-col items-center">
             <div className="text-center mb-12">
                <h2 className="text-4xl font-bold mb-2">Welcome, Electrician!</h2>
                <p className="text-lg text-brand-text-dim">What would you like to do today?</p>
            </div>
            
            <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Left side: Actions */}
                <div className="space-y-8">
                    <DashboardCard 
                        icon="newCert"
                        title="Create New Certificate"
                        description="Start a new EIC, EICR, Minor Works, or other electrical certificate."
                        onClick={() => navigate('/certificate-details')}
                    />
                     <DashboardCard 
                        icon="aiChat"
                        title="Ask Sparky"
                        description="Have a question about BS 7671 regulations? Get instant answers from your AI assistant."
                        onClick={() => navigate('/ask-sparky')}
                    />
                    <DashboardCard
                        icon="settings"
                        title="My Details & Settings"
                        description="Manage your company details, engineers, and test equipment to auto-fill certificates."
                        onClick={() => navigate('/admin')}
                    />
                    <DashboardCard
                        icon="aiChat"
                        title="Voice Assistant Demo"
                        description="Try the new iSparky voice assistant with modern gradient orb interface."
                        onClick={() => navigate('/demo')}
                    />
                </div>

                {/* Right side: Recent Certificates */}
                <div className="bg-brand-surface p-6 rounded-xl border-2 border-gray-700 flex flex-col min-h-[400px]">
                    <h3 className="text-2xl font-bold text-brand-text mb-4">Recent Certificates</h3>
                    {isLoading ? (
                        <div className="flex-grow flex items-center justify-center">
                            <Spinner text="Loading Certificates..." />
                        </div>
                    ) : certificates.length > 0 ? (
                        <div className="space-y-4 flex-grow overflow-y-auto pr-2 -mr-2">
                           {certificates.map(cert => (
                               <div key={cert.id} className="bg-gray-800 p-4 rounded-lg flex justify-between items-center transition-colors hover:bg-gray-700">
                                   <div>
                                        <p className="font-bold text-brand-text">{cert.clientName}</p>
                                        <p className="text-sm text-brand-text-dim">{CERTIFICATE_TYPE_OPTIONS[cert.certificateType]}</p>
                                   </div>
                                   <p className="text-sm text-brand-text-dim">{new Date(cert.creationDate).toLocaleDateString()}</p>
                               </div>
                           ))}
                        </div>
                    ) : (
                        <div className="text-center py-10 flex-grow flex flex-col justify-center items-center">
                            <Icon icon="newCert" className="w-16 h-16 text-gray-600 mx-auto mb-4"/>
                            <p className="text-brand-text-dim">You haven't created any certificates yet.</p>
                            <p className="text-sm text-brand-text-dim mt-1">Click "Create New Certificate" to get started.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};