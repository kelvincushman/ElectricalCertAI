import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiClient } from '../services/apiClient';
import './InstallationsManagement.css';

// Map API response to component interface
const mapInstallationFromApi = (apiInst: any): Installation => ({
  id: apiInst.id,
  client_id: apiInst.client_id,
  client: apiInst.client ? { id: apiInst.client.id, name: apiInst.client.name } : undefined,
  address: apiInst.address,
  occupier_name: apiInst.occupier_name,
  supply_number: apiInst.supply_number,
  premises_type: apiInst.premises_type,
  created_at: new Date(apiInst.created_at),
  updated_at: new Date(apiInst.updated_at),
});

const mapClientFromApi = (apiClient: any): Client => ({
  id: apiClient.id,
  name: apiClient.client_name,
});

interface Client {
  id: string;
  name: string;
}

interface Installation {
  id: string;
  client_id?: string;
  client?: Client;
  address: string;
  occupier_name?: string;
  supply_number?: string;
  premises_type?: string;
  created_at: Date;
  updated_at: Date;
}

interface InstallationModalProps {
  installation?: Installation | null;
  clients: Client[];
  isOpen: boolean;
  onClose: () => void;
  onSave: (installation: Partial<Installation>) => void;
}

const InstallationModal: React.FC<InstallationModalProps> = ({ 
  installation, 
  clients, 
  isOpen, 
  onClose, 
  onSave 
}) => {
  const [formData, setFormData] = useState({
    client_id: installation?.client_id || '',
    address: installation?.address || '',
    occupier_name: installation?.occupier_name || '',
    supply_number: installation?.supply_number || '',
    premises_type: installation?.premises_type || 'domestic'
  });

  useEffect(() => {
    if (installation) {
      setFormData({
        client_id: installation.client_id || '',
        address: installation.address,
        occupier_name: installation.occupier_name || '',
        supply_number: installation.supply_number || '',
        premises_type: installation.premises_type || 'domestic'
      });
    } else {
      setFormData({
        client_id: '',
        address: '',
        occupier_name: '',
        supply_number: '',
        premises_type: 'domestic'
      });
    }
  }, [installation]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{installation ? 'Edit Installation' : 'New Installation'}</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        
        <form onSubmit={handleSubmit} className="installation-form">
          <div className="form-group">
            <label htmlFor="client">Client</label>
            <select
              id="client"
              value={formData.client_id}
              onChange={(e) => setFormData({ ...formData, client_id: e.target.value })}
              className="form-select"
            >
              <option value="">No client assigned</option>
              {clients.map(client => (
                <option key={client.id} value={client.id}>
                  {client.name}
                </option>
              ))}
            </select>
          </div>
          
          <div className="form-group">
            <label htmlFor="address">Installation Address *</label>
            <textarea
              id="address"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              required
              className="form-textarea"
              rows={3}
              placeholder="123 High Street, London, SW1A 1AA"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="occupier">Occupier Name</label>
            <input
              id="occupier"
              type="text"
              value={formData.occupier_name}
              onChange={(e) => setFormData({ ...formData, occupier_name: e.target.value })}
              className="form-input"
              placeholder="Mr. John Smith"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="supply">Supply Number</label>
            <input
              id="supply"
              type="text"
              value={formData.supply_number}
              onChange={(e) => setFormData({ ...formData, supply_number: e.target.value })}
              className="form-input"
              placeholder="S12345678"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="premises">Premises Type</label>
            <select
              id="premises"
              value={formData.premises_type}
              onChange={(e) => setFormData({ ...formData, premises_type: e.target.value })}
              className="form-select"
            >
              <option value="domestic">Domestic</option>
              <option value="commercial">Commercial</option>
              <option value="industrial">Industrial</option>
              <option value="agricultural">Agricultural</option>
              <option value="other">Other</option>
            </select>
          </div>
          
          <div className="modal-actions">
            <button type="button" onClick={onClose} className="btn-cancel">
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              {installation ? 'Save Changes' : 'Create Installation'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export const InstallationsManagement: React.FC = () => {
  const navigate = useNavigate();
  const [installations, setInstallations] = useState<Installation[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingInstallation, setEditingInstallation] = useState<Installation | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      // Fetch installations with client data
      const installationsData = await apiClient.getInstallations();
      setInstallations(installationsData.map(mapInstallationFromApi));

      // Fetch all clients for the dropdown
      const clientsData = await apiClient.getClients();
      setClients(clientsData.map(mapClientFromApi));
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateInstallation = async (installationData: Partial<Installation>) => {
    try {
      const data = await apiClient.createInstallation(installationData);
      setInstallations([...installations, mapInstallationFromApi(data)]);
      setShowModal(false);
    } catch (error) {
      console.error('Error creating installation:', error);
      alert('Failed to create installation');
    }
  };

  const handleUpdateInstallation = async (installationData: Partial<Installation>) => {
    if (!editingInstallation) return;

    try {
      const data = await apiClient.updateInstallation(editingInstallation.id, installationData);
      setInstallations(installations.map(i => i.id === editingInstallation.id ? mapInstallationFromApi(data) : i));
      setShowModal(false);
      setEditingInstallation(null);
    } catch (error) {
      console.error('Error updating installation:', error);
      alert('Failed to update installation');
    }
  };

  const handleDeleteInstallation = async (id: string) => {
    if (!confirm('Are you sure you want to delete this installation? This action cannot be undone.')) {
      return;
    }

    try {
      await apiClient.deleteInstallation(id);
      setInstallations(installations.filter(i => i.id !== id));
    } catch (error) {
      console.error('Error deleting installation:', error);
      alert('Failed to delete installation');
    }
  };

  const handleDuplicateInstallation = async (installation: Installation) => {
    const duplicatedData = {
      client_id: installation.client_id,
      address: installation.address + ' (Copy)',
      occupier_name: installation.occupier_name,
      supply_number: installation.supply_number,
      premises_type: installation.premises_type
    };
    
    await handleCreateInstallation(duplicatedData);
  };

  const filteredInstallations = installations.filter(installation =>
    searchTerm === '' ||
    installation.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
    installation.occupier_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    installation.supply_number?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    installation.client?.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="installations-page">
      <div className="page-header">
        <h1>Installations</h1>
        <button 
          className="btn-primary"
          onClick={() => {
            setEditingInstallation(null);
            setShowModal(true);
          }}
        >
          + Add Installation
        </button>
      </div>
      
      <div className="installations-controls">
        <div className="search-container">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search installations..."
            className="search-input"
          />
        </div>
      </div>
      
      {loading ? (
        <div className="loading-state">Loading installations...</div>
      ) : filteredInstallations.length === 0 ? (
        <div className="empty-state">
          <p>{searchTerm ? 'No installations found matching your search.' : 'No installations yet.'}</p>
          <button 
            className="btn-primary"
            onClick={() => {
              setEditingInstallation(null);
              setShowModal(true);
            }}
          >
            Create your first installation
          </button>
        </div>
      ) : (
        <div className="installations-table-container">
          <table className="installations-table">
            <thead>
              <tr>
                <th>Address</th>
                <th>Client</th>
                <th>Occupier</th>
                <th>Supply Number</th>
                <th>Type</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredInstallations.map(installation => (
                <tr key={installation.id}>
                  <td>{installation.address}</td>
                  <td>{installation.client?.name || '-'}</td>
                  <td>{installation.occupier_name || '-'}</td>
                  <td>{installation.supply_number || '-'}</td>
                  <td>
                    <span className={`type-badge type-${installation.premises_type}`}>
                      {installation.premises_type}
                    </span>
                  </td>
                  <td>
                    <div className="actions-menu">
                      <button 
                        onClick={() => {
                          setEditingInstallation(installation);
                          setShowModal(true);
                        }}
                        className="action-btn"
                      >
                        Edit
                      </button>
                      <button 
                        onClick={() => handleDuplicateInstallation(installation)}
                        className="action-btn"
                      >
                        Duplicate
                      </button>
                      <button 
                        onClick={() => handleDeleteInstallation(installation.id)}
                        className="action-btn danger"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      
      <InstallationModal
        installation={editingInstallation}
        clients={clients}
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          setEditingInstallation(null);
        }}
        onSave={editingInstallation ? handleUpdateInstallation : handleCreateInstallation}
      />
      
    </div>
  );
};