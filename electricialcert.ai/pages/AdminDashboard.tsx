import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCertificates, deleteCertificate as deleteCertificateService } from '../services/certificateService';
import './AdminDashboard.css';

interface Certificate {
  id: string;
  certificateNo?: string;
  certificateType?: string;
  clientName?: string;
  address?: string;
  status?: 'draft' | 'completed' | 'review';
  creationDate?: string;
}

interface DashboardStats {
  monthlyCount: number;
  totalCount: number;
}

export const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [filter, setFilter] = useState<'all' | 'draft' | 'completed'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<DashboardStats>({
    monthlyCount: 0,
    totalCount: 0
  });

  useEffect(() => {
    fetchCertificates();
    fetchStats();
  }, [filter]);

  const fetchCertificates = async () => {
    setLoading(true);
    try {
      const data = await getCertificates();

      // Filter by status if needed
      let filteredData = data;
      if (filter !== 'all') {
        filteredData = data.filter(cert => (cert as any).status === filter);
      }

      setCertificates(filteredData as Certificate[]);
    } catch (error) {
      console.error('Error fetching certificates:', error);
      setCertificates([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      // Fetch certificates to get counts
      const allCerts = await getCertificates();
      const totalCount = allCerts.length;

      // Calculate monthly count (certificates created this month)
      const now = new Date();
      const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
      const monthlyCount = allCerts.filter(cert => {
        const certDate = cert.creationDate ? new Date(cert.creationDate) : null;
        return certDate && certDate >= startOfMonth;
      }).length;

      setStats({
        monthlyCount,
        totalCount
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
      setStats({
        monthlyCount: 0,
        totalCount: 0
      });
    }
  };

  const filteredCertificates = certificates.filter(cert =>
    searchTerm === '' ||
    (cert.certificateNo || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (cert.clientName || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (cert.address || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleNewCertificate = () => {
    navigate('/certificate-types');
  };

  const handleEditCertificate = (id: string) => {
    navigate(`/certificate/${id}`);
  };

  const handleDuplicateCertificate = async (id: string) => {
    // Implementation for duplicating certificate
    console.log('Duplicate certificate:', id);
  };

  const handleDeleteCertificate = async (id: string) => {
    if (confirm('Are you sure you want to delete this certificate?')) {
      try {
        await deleteCertificateService(id);
        fetchCertificates();
      } catch (error) {
        console.error('Error deleting certificate:', error);
      }
    }
  };

  const handleExportCertificate = (id: string) => {
    // Implementation for exporting certificate
    console.log('Export certificate:', id);
  };

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h1>Certificates Dashboard</h1>
        <div className="header-actions">
          <button className="new-certificate-btn" onClick={handleNewCertificate}>
            + New Certificate
          </button>
          <button className="import-btn">Import</button>
          <button className="export-btn">Export</button>
        </div>
      </div>
      
      <div className="dashboard-filters">
        <div className="search-bar">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search certificates..."
            className="search-input"
          />
        </div>
        
        <div className="filter-tabs">
          <button 
            className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All ({certificates.length})
          </button>
          <button 
            className={`filter-tab ${filter === 'draft' ? 'active' : ''}`}
            onClick={() => setFilter('draft')}
          >
            Draft ({certificates.filter(c => (c.status || 'draft') === 'draft').length})
          </button>
          <button 
            className={`filter-tab ${filter === 'completed' ? 'active' : ''}`}
            onClick={() => setFilter('completed')}
          >
            Completed ({certificates.filter(c => c.status === 'completed').length})
          </button>
        </div>
      </div>
      
      <div className="quick-links">
        <h3>Quick Actions</h3>
        <div className="links-grid">
          <button className="quick-link" onClick={() => navigate('/clients')}>
            <span className="quick-link-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
            </span>
            <span>Manage Clients</span>
          </button>
          <button className="quick-link" onClick={() => navigate('/installations')}>
            <span className="quick-link-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                <polyline points="9 22 9 12 15 12 15 22"></polyline>
              </svg>
            </span>
            <span>Manage Installations</span>
          </button>
          <button className="quick-link" onClick={() => navigate('/certificate-types')}>
            <span className="quick-link-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
                <polyline points="10 9 9 9 8 9"></polyline>
              </svg>
            </span>
            <span>Certificate Types</span>
          </button>
          <button className="quick-link" onClick={() => navigate('/subscription')}>
            <span className="quick-link-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
              </svg>
            </span>
            <span>Subscription</span>
          </button>
        </div>
      </div>
      
      <div className="certificates-grid">
        {loading ? (
          <div className="loading-state">Loading certificates...</div>
        ) : filteredCertificates.length === 0 ? (
          <div className="empty-state">
            <p>No certificates found</p>
            <button onClick={handleNewCertificate}>Create your first certificate</button>
          </div>
        ) : (
          <table className="certificates-table">
            <thead>
              <tr>
                <th>Certificate No.</th>
                <th>Type</th>
                <th>Client</th>
                <th>Installation</th>
                <th>Status</th>
                <th>Modified</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredCertificates.map(cert => (
                <tr key={cert.id}>
                  <td>{cert.certificateNo || 'N/A'}</td>
                  <td>{cert.certificateType || 'EICR'}</td>
                  <td>{cert.clientName || 'N/A'}</td>
                  <td>{cert.address || 'N/A'}</td>
                  <td>
                    <span className={`status-badge status-${cert.status || 'draft'}`}>
                      {cert.status || 'draft'}
                    </span>
                  </td>
                  <td>{cert.creationDate ? new Date(cert.creationDate).toLocaleDateString() : 'N/A'}</td>
                  <td>
                    <div className="actions-menu">
                      <button onClick={() => handleEditCertificate(cert.id)}>Edit</button>
                      <button onClick={() => handleDuplicateCertificate(cert.id)}>Duplicate</button>
                      <button onClick={() => handleDeleteCertificate(cert.id)}>Delete</button>
                      <button onClick={() => handleExportCertificate(cert.id)}>Export</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      
      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>This Month</h3>
          <p className="stat-value">{stats.monthlyCount}</p>
        </div>
        <div className="stat-card">
          <h3>Total Certificates</h3>
          <p className="stat-value">{stats.totalCount}</p>
        </div>
      </div>
      
    </div>
  );
};