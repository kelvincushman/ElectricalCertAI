import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiClient } from '../services/apiClient';
import './ClientsManagement.css';

// Map API response to component interface
const mapClientFromApi = (apiClient: any): Client => ({
  id: apiClient.id,
  client_name: apiClient.client_name,
  email: apiClient.email,
  telephone: apiClient.telephone,
  mobile: apiClient.mobile,
  address: apiClient.address,
  town: apiClient.town,
  county: apiClient.county,
  postcode: apiClient.postcode,
  contact_first_name: apiClient.contact_first_name,
  contact_last_name: apiClient.contact_last_name,
  created_at: apiClient.created_at,
  updated_at: apiClient.updated_at,
  user_id: apiClient.user_id,
});

interface Client {
  id: string;
  client_name: string;
  email?: string;
  telephone?: string;
  mobile?: string;
  address: string;
  town?: string;
  county?: string;
  postcode?: string;
  contact_first_name?: string;
  contact_last_name?: string;
  created_at: string;
  updated_at: string;
  user_id?: string;
}

interface ClientModalProps {
  client?: Client | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (client: Partial<Client>) => void;
}

const ClientModal: React.FC<ClientModalProps> = ({ client, isOpen, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    client_name: client?.client_name || '',
    email: client?.email || '',
    telephone: client?.telephone || '',
    mobile: client?.mobile || '',
    address: client?.address || '',
    town: client?.town || '',
    county: client?.county || '',
    postcode: client?.postcode || '',
    contact_first_name: client?.contact_first_name || '',
    contact_last_name: client?.contact_last_name || '',
  });

  const [addAsInstallation, setAddAsInstallation] = useState(false);

  useEffect(() => {
    if (client) {
      setFormData({
        client_name: client.client_name,
        email: client.email || '',
        telephone: client.telephone || '',
        mobile: client.mobile || '',
        address: client.address,
        town: client.town || '',
        county: client.county || '',
        postcode: client.postcode || '',
        contact_first_name: client.contact_first_name || '',
        contact_last_name: client.contact_last_name || '',
      });
    } else {
      setFormData({
        client_name: '',
        email: '',
        telephone: '',
        mobile: '',
        address: '',
        town: '',
        county: '',
        postcode: '',
        contact_first_name: '',
        contact_last_name: '',
      });
    }
    setAddAsInstallation(false);
  }, [client]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ ...formData, addAsInstallation });
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{client ? 'Edit Client' : 'Add new client'}</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        
        <form onSubmit={handleSubmit} className="client-form">
          <div className="form-group">
            <label htmlFor="client_name">Client name * <span className="char-limit">(50)</span></label>
            <input
              id="client_name"
              type="text"
              value={formData.client_name}
              onChange={(e) => setFormData({ ...formData, client_name: e.target.value })}
              required
              maxLength={50}
              className="form-input"
              placeholder="John Smith Electrical Ltd"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="address">Address * <span className="char-limit">(100)</span></label>
            <input
              id="address"
              type="text"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              required
              maxLength={100}
              className="form-input"
              placeholder="123 High Street"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="town">Town</label>
              <input
                id="town"
                type="text"
                value={formData.town}
                onChange={(e) => setFormData({ ...formData, town: e.target.value })}
                className="form-input"
                placeholder="London"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="county">County</label>
              <input
                id="county"
                type="text"
                value={formData.county}
                onChange={(e) => setFormData({ ...formData, county: e.target.value })}
                className="form-input"
                placeholder="Greater London"
              />
            </div>
          </div>
          
          <div className="form-group">
            <label htmlFor="postcode">
              Postcode 
              <span className="help-icon" title="What's this?">?</span>
            </label>
            <input
              id="postcode"
              type="text"
              value={formData.postcode}
              onChange={(e) => setFormData({ ...formData, postcode: e.target.value })}
              className="form-input"
              placeholder="SW1A 1AA"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="telephone">Telephone number</label>
              <input
                id="telephone"
                type="tel"
                value={formData.telephone}
                onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
                className="form-input"
                placeholder="020 7123 4567"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="mobile">Mobile number</label>
              <input
                id="mobile"
                type="tel"
                value={formData.mobile}
                onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                className="form-input"
                placeholder="07700 900000"
              />
            </div>
          </div>
          
          <div className="form-group">
            <label htmlFor="email">
              Email 
              <span className="help-icon" title="What's this?">?</span>
            </label>
            <input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="form-input"
              placeholder="client@example.com"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="contact_first_name">Contact first name</label>
              <input
                id="contact_first_name"
                type="text"
                value={formData.contact_first_name}
                onChange={(e) => setFormData({ ...formData, contact_first_name: e.target.value })}
                className="form-input"
                placeholder="John"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="contact_last_name">Contact last name</label>
              <input
                id="contact_last_name"
                type="text"
                value={formData.contact_last_name}
                onChange={(e) => setFormData({ ...formData, contact_last_name: e.target.value })}
                className="form-input"
                placeholder="Smith"
              />
            </div>
          </div>

          {!client && (
            <div className="form-group checkbox-group">
              <label>
                <input
                  type="checkbox"
                  checked={addAsInstallation}
                  onChange={(e) => setAddAsInstallation(e.target.checked)}
                />
                <span>Add this Client as a new Installation</span>
              </label>
            </div>
          )}
          
          <div className="modal-actions">
            <button type="button" onClick={onClose} className="btn-cancel">
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              {client ? 'Update client' : 'Add client'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export const ClientsManagement: React.FC = () => {
  const navigate = useNavigate();
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingClient, setEditingClient] = useState<Client | null>(null);
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');

  useEffect(() => {
    fetchClients();
  }, []);

  const fetchClients = async () => {
    setLoading(true);
    try {
      const data = await apiClient.getClients();
      setClients(data.map(mapClientFromApi));
    } catch (error) {
      console.error('Error fetching clients:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateClient = async (clientData: any) => {
    try {
      const { addAsInstallation, ...clientFields } = clientData;

      const data = await apiClient.createClient(clientFields);
      setClients([...clients, mapClientFromApi(data)]);

      // If checkbox was checked, also create an installation
      if (addAsInstallation) {
        try {
          await apiClient.createInstallation({
            address: data.address,
            town: data.town,
            county: data.county,
            postcode: data.postcode,
            telephone: data.telephone,
            mobile: data.mobile,
            email: data.email,
            contact_first_name: data.contact_first_name,
            contact_last_name: data.contact_last_name,
            client_id: data.id,
          });
        } catch (installError) {
          console.error('Error creating installation:', installError);
        }
      }

      setShowModal(false);
    } catch (error) {
      console.error('Error creating client:', error);
      alert('Failed to create client');
    }
  };

  const handleUpdateClient = async (clientData: any) => {
    if (!editingClient) return;

    try {
      const { addAsInstallation, ...clientFields } = clientData;

      const data = await apiClient.updateClient(editingClient.id, clientFields);
      setClients(clients.map(c => c.id === editingClient.id ? mapClientFromApi(data) : c));
      setShowModal(false);
      setEditingClient(null);
    } catch (error) {
      console.error('Error updating client:', error);
      alert('Failed to update client');
    }
  };

  const handleDeleteClient = async (id: string) => {
    if (!confirm('Are you sure you want to delete this client?')) return;

    try {
      await apiClient.deleteClient(id);
      setClients(clients.filter(c => c.id !== id));
    } catch (error) {
      console.error('Error deleting client:', error);
      alert('Failed to delete client');
    }
  };

  const handleCreateCertificate = (client: Client) => {
    navigate(`/certificate-types?clientId=${client.id}`);
  };

  const filteredClients = clients.filter(client =>
    searchTerm === '' ||
    client.client_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.address?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.postcode?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="clients-management">
      <div className="page-header">
        <h1>Clients</h1>
        <div className="header-actions">
          <button className="btn-new" onClick={() => {
            setEditingClient(null);
            setShowModal(true);
          }}>
            + New
          </button>
          <button className="btn-refresh" onClick={fetchClients}>
            ↻ Refresh
          </button>
          <div className="search-container">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search clients..."
              className="search-input"
            />
            <span className="search-icon">🔍</span>
          </div>
          <button 
            className="view-toggle"
            onClick={() => setViewMode(viewMode === 'list' ? 'grid' : 'list')}
          >
            {viewMode === 'list' ? '⊞' : '☰'}
          </button>
        </div>
      </div>

      {loading ? (
        <div className="loading">Loading clients...</div>
      ) : filteredClients.length === 0 ? (
        <div className="empty-state">
          <p>No clients found</p>
          <button className="btn-primary" onClick={() => setShowModal(true)}>
            Add your first client
          </button>
        </div>
      ) : (
        <div className={`clients-${viewMode}`}>
          {viewMode === 'list' ? (
            <table className="clients-table">
              <thead>
                <tr>
                  <th></th>
                  <th>Client Name</th>
                  <th>Address</th>
                  <th>Email</th>
                  <th>Tel</th>
                  <th>Date Added</th>
                  <th>Last Modified</th>
                  <th>Contact</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredClients.map(client => (
                  <tr key={client.id}>
                    <td>
                      <button
                        className="btn-icon edit"
                        onClick={() => {
                          setEditingClient(client);
                          setShowModal(true);
                        }}
                        title="Edit client"
                      >
                        ✏️
                      </button>
                    </td>
                    <td>{client.client_name}</td>
                    <td>
                      {[client.address, client.town, client.county, client.postcode]
                        .filter(Boolean)
                        .join(', ')}
                    </td>
                    <td>{client.email || '-'}</td>
                    <td>{client.telephone || client.mobile || '-'}</td>
                    <td>{formatDate(client.created_at)}</td>
                    <td>{formatDate(client.updated_at)}</td>
                    <td>
                      {client.contact_first_name || client.contact_last_name
                        ? `${client.contact_first_name || ''} ${client.contact_last_name || ''}`
                        : '-'}
                    </td>
                    <td>
                      <div className="actions">
                        <button
                          className="btn-action"
                          onClick={() => handleCreateCertificate(client)}
                          title="Create certificate for this client"
                        >
                          📋 Certificate
                        </button>
                        <button
                          className="btn-icon delete"
                          onClick={() => handleDeleteClient(client.id)}
                          title="Delete client"
                        >
                          🗑️
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="clients-grid">
              {filteredClients.map(client => (
                <div key={client.id} className="client-card">
                  <div className="card-header">
                    <h3>{client.client_name}</h3>
                    <div className="card-actions">
                      <button
                        className="btn-icon edit"
                        onClick={() => {
                          setEditingClient(client);
                          setShowModal(true);
                        }}
                      >
                        ✏️
                      </button>
                      <button
                        className="btn-icon delete"
                        onClick={() => handleDeleteClient(client.id)}
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                  <div className="card-content">
                    <p className="address">
                      {[client.address, client.town, client.county, client.postcode]
                        .filter(Boolean)
                        .join(', ')}
                    </p>
                    {client.email && <p>📧 {client.email}</p>}
                    {(client.telephone || client.mobile) && 
                      <p>📞 {client.telephone || client.mobile}</p>
                    }
                    <button
                      className="btn-primary btn-full"
                      onClick={() => handleCreateCertificate(client)}
                    >
                      Create Certificate
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <ClientModal
        client={editingClient}
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          setEditingClient(null);
        }}
        onSave={editingClient ? handleUpdateClient : handleCreateClient}
      />

    </div>
  );
};