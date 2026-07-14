/**
 * Main Application Component - Uses new Express backend API
 */

import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { apiClient, User } from './services/apiClient';
import { Header } from './components/common/Header';
import { Navigation } from './components/Navigation';
import { Dashboard } from './components/Dashboard';
import { CertificateDetails } from './components/CertificateDetails';
import { AskSparky } from './components/AskSparky';
import AdminPage from './components/AdminPage';
import { InspectionPage } from './components/common/InspectionPage';
import { Icon } from './components/common/Icon';
import { Auth } from './components/Auth';
import { Spinner } from './components/Spinner';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { AdminDashboard } from './pages/AdminDashboard';
import { ClientsManagement } from './pages/ClientsManagement';
import { InstallationsManagement } from './pages/InstallationsManagement';
import { CertificateTypes } from './pages/CertificateTypes';
import { CertificateEditorPage } from './pages/CertificateEditorPage';
import { CertificatePreview } from './components/CertificatePreview';
// BuyCredits removed - now using subscription model
import { SubscriptionPage } from './pages/Subscription';
import { TeamManagement } from './pages/TeamManagement';
import { PaymentSuccess } from './pages/PaymentSuccess';
import { MyAccount } from './pages/MyAccount';
import { Settings } from './pages/Settings';
import { Support } from './pages/Support';
import { ForgotPassword } from './pages/ForgotPassword';
import { QSDashboard } from './pages/QSDashboard';
import { ImportCertificates } from './pages/ImportCertificates';
import { Demo } from './Demo';
import { TestDemo } from './TestDemo';
import TestPreviewPage from './pages/test-preview';
import type { Certificate, CertificateType, CircuitBreaker, PhaseType } from './types';
import { getCompanyDetails, getEngineers, getTestInstruments } from './services/settingsService';
import { saveCertificate } from './services/certificateService';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTheme } from './hooks/useTheme';

export type Page = 'dashboard' | 'certificateDetails' | 'inspection' | 'askSparky' | 'admin' | 'demo';

// Protected Route Component
const ProtectedRoute: React.FC<{ children: React.ReactNode; user: User | null }> = ({ children, user }) => {
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
};

// Layout Component for authenticated pages
const AuthenticatedLayout: React.FC<{
  children: React.ReactNode;
  user: User | null;
  onLogout: () => void;
}> = ({ children, user, onLogout }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const showBackButton = location.pathname !== '/dashboard' &&
                        location.pathname !== '/login' &&
                        location.pathname !== '/signup';

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Top Header */}
      <Header
        onHomeClick={() => navigate('/dashboard')}
        onLogout={onLogout}
        userEmail={user?.email}
        onMenuToggle={() => setSidebarOpen(!sidebarOpen)}
      />

      {/* Main layout with sidebar */}
      <div className="flex flex-1">
        {/* Desktop Sidebar - always visible on lg screens */}
        <aside className="hidden lg:block w-64 bg-white border-r border-gray-200 flex-shrink-0">
          <div className="sticky top-0 overflow-y-auto h-[calc(100vh-64px)] p-4">
            <Navigation />
          </div>
        </aside>

        {/* Mobile Sidebar - slide-out overlay */}
        {sidebarOpen && (
          <>
            <div
              className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
              onClick={() => setSidebarOpen(false)}
            />
            <aside className="fixed left-0 top-0 bottom-0 w-64 bg-white z-50 lg:hidden overflow-y-auto shadow-xl">
              <div className="p-4">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-semibold text-gray-800">Menu</h2>
                  <button
                    onClick={() => setSidebarOpen(false)}
                    className="p-2 hover:bg-gray-100 rounded-lg"
                  >
                    ✕
                  </button>
                </div>
                <Navigation />
              </div>
            </aside>
          </>
        )}

        {/* Main content area */}
        <main className="flex-1 overflow-auto">
          {showBackButton && (
            <button
              onClick={() => navigate(-1)}
              className="absolute top-20 left-4 z-30 flex items-center space-x-2 px-3 py-2 bg-white shadow-sm border border-gray-200 hover:bg-gray-50 rounded-md transition-colors lg:left-[17rem]"
            >
              <Icon icon="back" className="w-5 h-5" />
              <span className="text-gray-700">Back</span>
            </button>
          )}
          {children}
        </main>
      </div>

      <footer className="text-center p-4 text-gray-500 text-sm border-t border-gray-200 bg-white">
        <p>Powered by Google Gemini & PostgreSQL</p>
      </footer>
    </div>
  );
};

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loadingSession, setLoadingSession] = useState(true);
  const [certificateData, setCertificateData] = useState<Partial<Certificate>>({});

  // Apply user's theme color settings to CSS variables
  useTheme();

  useEffect(() => {
    // Check for an active session on initial load
    const checkSession = async () => {
      if (apiClient.isAuthenticated()) {
        try {
          const currentUser = await apiClient.getCurrentUser();
          setUser(currentUser);
        } catch (error) {
          console.error('Error checking session:', error);
          apiClient.clearTokens();
        }
      }
      setLoadingSession(false);
    };

    checkSession();

    // Handle OAuth callback - check for tokens in URL hash/query
    const urlParams = new URLSearchParams(window.location.search);
    const accessToken = urlParams.get('access_token');
    const refreshToken = urlParams.get('refresh_token');

    if (accessToken && refreshToken) {
      apiClient.setTokens({ access_token: accessToken, refresh_token: refreshToken });
      // Clean up URL
      window.history.replaceState({}, document.title, window.location.pathname);
      // Re-check session with new tokens
      checkSession();
    }
  }, []);

  const handleLogout = async () => {
    await apiClient.signOut();
    setUser(null);
    setCertificateData({});
  };

  const handleAuthSuccess = async () => {
    const currentUser = await apiClient.getCurrentUser();
    setUser(currentUser);
  };

  const handleStartInspection = async (
    details: { clientName: string; address: string; certificateType: CertificateType, phaseType: PhaseType }
  ) => {
    const [companyDetails, engineers, testInstruments] = await Promise.all([
        getCompanyDetails(),
        getEngineers(),
        getTestInstruments()
    ]);
    const inspectionEngineer = engineers.length > 0 ? engineers[0] : null;

    setCertificateData({
      ...details,
      breakers: [],
      sectionData: {}, // Initialize section data
      companyDetails,
      inspectionEngineer,
      testInstruments,
    });
  };

  const handleSetBreakers = (breakers: CircuitBreaker[]) => {
    setCertificateData(prev => ({ ...prev, breakers }));
  };

  const handleUpdateBreakers = (newBreakers: CircuitBreaker[]) => {
    setCertificateData(prev => {
      if (!prev) return prev;
      const existingIds = new Set(prev.breakers?.map(b => b.id));
      const uniqueNewBreakers = newBreakers.filter(b => !existingIds.has(b.id));
      const updatedBreakers = [...(prev.breakers || []), ...uniqueNewBreakers];
      return { ...prev, breakers: updatedBreakers };
    });
  };

  const handleUpdateSectionData = (sectionId: string, data: any) => {
      if (!data) return;
      setCertificateData(prev => {
          if (!prev) return prev;
          const newSectionData = {
              ...(prev.sectionData?.[sectionId] || {}),
              ...data
          };
          // Filter out null/undefined values from update
          Object.keys(newSectionData).forEach(key => {
            if (newSectionData[key] === null || newSectionData[key] === undefined || newSectionData[key] === '') {
              delete newSectionData[key];
            }
          });

          return {
              ...prev,
              sectionData: {
                  ...prev.sectionData,
                  [sectionId]: newSectionData
              }
          };
      });
  };

  const handleSaveCertificate = async () => {
    if (!certificateData || !certificateData.certificateType) {
        alert("Cannot save incomplete certificate data.");
        return;
    }

    const certToSave = {
        clientName: certificateData.clientName || '',
        address: certificateData.address || '',
        certificateType: certificateData.certificateType,
        phaseType: certificateData.phaseType || 'single-phase',
        breakers: certificateData.breakers || [],
        sectionData: certificateData.sectionData || {},
        companyDetails: certificateData.companyDetails || null,
        inspectionEngineer: certificateData.inspectionEngineer || null,
        testInstruments: certificateData.testInstruments || [],
    } as Omit<Certificate, 'id' | 'creationDate'>;

    await saveCertificate(certToSave);
    alert('Certificate saved successfully!');
    setCertificateData({}); // Clear data
  };

  if (loadingSession) {
      return (
        <div className="flex items-center justify-center min-h-screen bg-brand-bg">
            <Spinner text="Loading Session..." />
        </div>
      );
  }

  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={
          user ? <Navigate to="/dashboard" replace /> : <Login onAuthSuccess={handleAuthSuccess} />
        } />
        <Route path="/signup" element={
          user ? <Navigate to="/dashboard" replace /> : <Signup onAuthSuccess={handleAuthSuccess} />
        } />
        <Route path="/forgot-password" element={
          user ? <Navigate to="/dashboard" replace /> : <ForgotPassword />
        } />
        <Route path="/demo" element={<Demo />} />
        <Route path="/test-preview" element={<TestPreviewPage />} />

        {/* Protected Routes */}
        <Route path="/dashboard" element={
          <ProtectedRoute user={user}>
            <AuthenticatedLayout user={user} onLogout={handleLogout}>
              <AdminDashboard />
            </AuthenticatedLayout>
          </ProtectedRoute>
        } />

        <Route path="/old-dashboard" element={
          <ProtectedRoute user={user}>
            <AuthenticatedLayout user={user} onLogout={handleLogout}>
              <Dashboard onNavigate={() => {}} />
            </AuthenticatedLayout>
          </ProtectedRoute>
        } />

        <Route path="/certificate-details" element={
          <ProtectedRoute user={user}>
            <AuthenticatedLayout user={user} onLogout={handleLogout}>
              <CertificateDetails onStart={handleStartInspection} initialData={certificateData} />
            </AuthenticatedLayout>
          </ProtectedRoute>
        } />

        <Route path="/inspection" element={
          <ProtectedRoute user={user}>
            <AuthenticatedLayout user={user} onLogout={handleLogout}>
              {certificateData.certificateType ? (
                <InspectionPage
                  certificateData={certificateData as Certificate}
                  onSetBreakers={handleSetBreakers}
                  onUpdateBreakers={handleUpdateBreakers}
                  onUpdateSectionData={handleUpdateSectionData}
                  onSave={handleSaveCertificate}
                />
              ) : (
                <Navigate to="/certificate-details" replace />
              )}
            </AuthenticatedLayout>
          </ProtectedRoute>
        } />

        <Route path="/ask-sparky" element={
          <ProtectedRoute user={user}>
            <AuthenticatedLayout user={user} onLogout={handleLogout}>
              <AskSparky />
            </AuthenticatedLayout>
          </ProtectedRoute>
        } />

        <Route path="/admin" element={
          <ProtectedRoute user={user}>
            <AuthenticatedLayout user={user} onLogout={handleLogout}>
              <AdminPage />
            </AuthenticatedLayout>
          </ProtectedRoute>
        } />

        <Route path="/clients" element={
          <ProtectedRoute user={user}>
            <AuthenticatedLayout user={user} onLogout={handleLogout}>
              <ClientsManagement />
            </AuthenticatedLayout>
          </ProtectedRoute>
        } />

        <Route path="/installations" element={
          <ProtectedRoute user={user}>
            <AuthenticatedLayout user={user} onLogout={handleLogout}>
              <InstallationsManagement />
            </AuthenticatedLayout>
          </ProtectedRoute>
        } />

        <Route path="/certificate-types" element={
          <ProtectedRoute user={user}>
            <AuthenticatedLayout user={user} onLogout={handleLogout}>
              <CertificateTypes />
            </AuthenticatedLayout>
          </ProtectedRoute>
        } />

        {/* Certificate Editor Routes */}
        <Route path="/certificate/new/:type" element={
          <ProtectedRoute user={user}>
            <AuthenticatedLayout user={user} onLogout={handleLogout}>
              <CertificateEditorPage />
            </AuthenticatedLayout>
          </ProtectedRoute>
        } />

        <Route path="/certificate/:id" element={
          <ProtectedRoute user={user}>
            <AuthenticatedLayout user={user} onLogout={handleLogout}>
              <CertificateEditorPage />
            </AuthenticatedLayout>
          </ProtectedRoute>
        } />

        <Route path="/certificate/:id/preview" element={
          <ProtectedRoute user={user}>
            <AuthenticatedLayout user={user} onLogout={handleLogout}>
              <CertificatePreview />
            </AuthenticatedLayout>
          </ProtectedRoute>
        } />

        {/* Redirect old credits route to subscription */}
        <Route path="/buy-credits" element={<Navigate to="/subscription" replace />} />

        {/* Subscription Routes */}
        <Route path="/subscription" element={
          <ProtectedRoute user={user}>
            <AuthenticatedLayout user={user} onLogout={handleLogout}>
              <SubscriptionPage />
            </AuthenticatedLayout>
          </ProtectedRoute>
        } />

        <Route path="/subscription/success" element={
          <ProtectedRoute user={user}>
            <AuthenticatedLayout user={user} onLogout={handleLogout}>
              <PaymentSuccess />
            </AuthenticatedLayout>
          </ProtectedRoute>
        } />

        <Route path="/settings/team" element={
          <ProtectedRoute user={user}>
            <AuthenticatedLayout user={user} onLogout={handleLogout}>
              <TeamManagement />
            </AuthenticatedLayout>
          </ProtectedRoute>
        } />

        <Route path="/team" element={
          <ProtectedRoute user={user}>
            <AuthenticatedLayout user={user} onLogout={handleLogout}>
              <TeamManagement />
            </AuthenticatedLayout>
          </ProtectedRoute>
        } />

        {/* Redirect old credits success route to subscription success */}
        <Route path="/credits/success" element={<Navigate to="/subscription/success" replace />} />

        <Route path="/my-account" element={
          <ProtectedRoute user={user}>
            <AuthenticatedLayout user={user} onLogout={handleLogout}>
              <MyAccount />
            </AuthenticatedLayout>
          </ProtectedRoute>
        } />

        <Route path="/settings" element={
          <ProtectedRoute user={user}>
            <AuthenticatedLayout user={user} onLogout={handleLogout}>
              <Settings />
            </AuthenticatedLayout>
          </ProtectedRoute>
        } />

        <Route path="/support" element={
          <ProtectedRoute user={user}>
            <AuthenticatedLayout user={user} onLogout={handleLogout}>
              <Support />
            </AuthenticatedLayout>
          </ProtectedRoute>
        } />

        {/* QS Dashboard Route */}
        <Route path="/qs-dashboard" element={
          <ProtectedRoute user={user}>
            <AuthenticatedLayout user={user} onLogout={handleLogout}>
              <QSDashboard />
            </AuthenticatedLayout>
          </ProtectedRoute>
        } />

        {/* Import Certificates Route */}
        <Route path="/import" element={
          <ProtectedRoute user={user}>
            <AuthenticatedLayout user={user} onLogout={handleLogout}>
              <ImportCertificates />
            </AuthenticatedLayout>
          </ProtectedRoute>
        } />

        {/* Default Route */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Router>
  );
};

export default App;
