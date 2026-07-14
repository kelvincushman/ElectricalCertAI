import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './CertificateTypes.css';

interface CertificateType {
  code: string;
  name: string;
  description?: string;
  popular?: boolean;
}

interface CertificateCategory {
  name: string;
  types: CertificateType[];
}

const certificateCategories: CertificateCategory[] = [
  {
    name: 'BS 7671 Electrical',
    types: [
      { code: 'EICR', name: 'Electrical Installation Condition Report', description: 'Periodic inspection and testing', popular: true },
      { code: 'EICS', name: 'Electrical Installation Certificate (Short)', description: 'For single circuits or small installations', popular: true },
      { code: 'MW', name: 'Minor Works Certificate', description: 'For minor electrical work', popular: true },
      { code: 'MW3', name: 'Minor Works Certificate (3 Circuits)', description: 'For up to 3 circuits' },
      { code: 'SCC', name: 'Single Circuit Certificate', description: 'For single circuit installations' },
      { code: 'EDN', name: 'Electrical Danger Notice', description: 'To notify of electrical dangers' },
      { code: 'EVCR', name: 'Electrical Visual Condition Report', description: 'Visual inspection only' },
      { code: 'EIC', name: 'Electrical Installation Certificate', description: 'For new installations or major alterations' }
    ]
  },
  {
    name: 'Fire Alarm',
    types: [
      { code: 'FA-COMM', name: 'Fire Alarm Commissioning', description: 'Initial fire alarm system commissioning' },
      { code: 'FA-SERVICE', name: 'Fire Alarm Service', description: 'Routine fire alarm service certificate' },
      { code: 'FA-WEEKLY', name: 'Fire Alarm Weekly Test', description: 'Weekly fire alarm test record' },
      { code: 'FA-MONTHLY', name: 'Fire Alarm Monthly Test', description: 'Monthly fire alarm test record' }
    ]
  },
  {
    name: 'Emergency Lighting',
    types: [
      { code: 'EL-SMALL', name: 'Emergency Lighting (< 50 points)', description: 'For smaller installations' },
      { code: 'EL-LARGE', name: 'Emergency Lighting (> 50 points)', description: 'For larger installations' },
      { code: 'EL-ANNUAL', name: 'Emergency Lighting Annual Test', description: 'Annual duration test' },
      { code: 'EL-MONTHLY', name: 'Emergency Lighting Monthly Test', description: 'Monthly functional test' }
    ]
  },
  {
    name: 'Specialized',
    types: [
      { code: 'PAT', name: 'PAT Testing', description: 'Portable appliance testing', popular: true },
      { code: 'EV', name: 'EV Charging Installation', description: 'Electric vehicle charger installation' },
      { code: 'SOLAR', name: 'Solar PV Installation', description: 'Solar photovoltaic system certificate' },
      { code: 'BATTERY', name: 'Battery Storage System', description: 'Battery storage installation certificate' },
      { code: 'LANDLORD', name: 'Landlord Safety Certificate', description: 'For rental properties' },
      { code: 'LOGBOOK', name: 'Electrical Logbook', description: 'Ongoing maintenance record' }
    ]
  }
];

const CertificateTypeCard: React.FC<{
  type: CertificateType;
  isPopular: boolean;
  onClick: () => void;
}> = ({ type, isPopular, onClick }) => (
  <button 
    className={`certificate-type-card ${isPopular ? 'popular' : ''}`}
    onClick={onClick}
  >
    {isPopular && <span className="popular-badge">Popular</span>}
    <h3>{type.name}</h3>
    <p className="type-code">{type.code}</p>
    {type.description && (
      <p className="type-description">{type.description}</p>
    )}
  </button>
);

export const CertificateTypes: React.FC = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const handleCreateCertificate = (typeCode: string) => {
    // Navigate to certificate creation with the selected type
    // Check if we have any query params to pass along (e.g., clientId, installationId)
    const urlParams = new URLSearchParams(window.location.search);
    const queryString = urlParams.toString();
    const url = `/certificate/new/${typeCode.toLowerCase()}${queryString ? `?${queryString}` : ''}`;
    navigate(url);
  };

  const filteredCategories = certificateCategories.map(category => ({
    ...category,
    types: category.types.filter(type =>
      searchTerm === '' ||
      type.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      type.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      type.description?.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => 
    selectedCategory === null || 
    category.name === selectedCategory || 
    category.types.length > 0
  );

  return (
    <div className="certificate-types-page">
      <div className="page-header">
        <h1>Certificate Types</h1>
      </div>
      
      <div className="types-info">
        <p>Select a certificate type to create a new certificate. Popular types are highlighted.</p>
      </div>
      
      <div className="types-controls">
        <div className="search-container">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search certificate types..."
            className="search-input"
          />
        </div>
        
        <div className="category-filters">
          <button
            className={`category-btn ${selectedCategory === null ? 'active' : ''}`}
            onClick={() => setSelectedCategory(null)}
          >
            All Categories
          </button>
          {certificateCategories.map(category => (
            <button
              key={category.name}
              className={`category-btn ${selectedCategory === category.name ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category.name)}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>
      
      {filteredCategories.length === 0 ? (
        <div className="empty-state">
          <p>No certificate types found matching your search.</p>
        </div>
      ) : (
        filteredCategories.map(category => (
          category.types.length > 0 && (
            <div key={category.name} className="certificate-category">
              <h2>{category.name}</h2>
              <div className="types-grid">
                {category.types.map(type => (
                  <CertificateTypeCard
                    key={type.code}
                    type={type}
                    isPopular={type.popular || false}
                    onClick={() => handleCreateCertificate(type.code)}
                  />
                ))}
              </div>
            </div>
          )
        ))
      )}
      
    </div>
  );
};