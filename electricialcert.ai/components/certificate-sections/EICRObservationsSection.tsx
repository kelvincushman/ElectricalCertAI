import React, { useState } from 'react';
import { CertificateBase, EICRCertificate } from '../../types/certificates';
import { 
  eicrInspectionSections, 
  getObservationByCode, 
  observationCategories,
  InspectionSection,
  ObservationItem
} from '../../data/eicrObservations';

interface EICRObservationsSectionProps {
  certificate: CertificateBase;
  onFieldUpdate: (updates: Record<string, any>) => void;
  errors: Record<string, string>;
  aiSuggestions: Record<string, any>;
  onRequestAISuggestion: (field: string) => void;
}

interface SelectedObservation {
  item: ObservationItem;
  location?: string;
  notes?: string;
}

export const EICRObservationsSection: React.FC<EICRObservationsSectionProps> = ({
  certificate,
  onFieldUpdate,
  errors,
}) => {
  const [selectedObservations, setSelectedObservations] = useState<SelectedObservation[]>(
    (certificate as EICRCertificate).observations || []
  );
  const [expandedSections, setExpandedSections] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [showQuickAccess, setShowQuickAccess] = useState(true);

  const toggleSection = (sectionId: string) => {
    setExpandedSections(prev =>
      prev.includes(sectionId)
        ? prev.filter(id => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  const addObservation = (item: ObservationItem) => {
    const newObservation: SelectedObservation = {
      item,
      location: '',
      notes: ''
    };
    const updated = [...selectedObservations, newObservation];
    setSelectedObservations(updated);
    onFieldUpdate({ observations: updated });
  };

  const removeObservation = (index: number) => {
    const updated = selectedObservations.filter((_, i) => i !== index);
    setSelectedObservations(updated);
    onFieldUpdate({ observations: updated });
  };

  const updateObservation = (index: number, updates: Partial<SelectedObservation>) => {
    const updated = selectedObservations.map((obs, i) =>
      i === index ? { ...obs, ...updates } : obs
    );
    setSelectedObservations(updated);
    onFieldUpdate({ observations: updated });
  };

  const isObservationSelected = (itemId: string) => {
    return selectedObservations.some(obs => obs.item.id === itemId);
  };

  const filteredSections = eicrInspectionSections.map(section => {
    const filteredItems = section.items.filter(item => {
      const matchesSearch = searchTerm === '' || 
        item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.code.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = categoryFilter === 'all' || item.category === categoryFilter;
      
      return matchesSearch && matchesCategory;
    });

    return filteredItems.length > 0 ? { ...section, items: filteredItems } : null;
  }).filter(Boolean) as InspectionSection[];

  // Common observations for quick access
  const commonObservations = [
    { code: '1.2', name: 'Service head damaged' },
    { code: '2.1', name: 'No adequate earthing' },
    { code: '3.1', name: 'Consumer unit requires replacement' },
    { code: '3.14', name: 'No RCD protection for sockets' },
    { code: '5.4', name: 'RCD fails test button' },
    { code: '6.1', name: 'Cable insulation damaged' },
    { code: '7.1', name: 'Accessories damaged' },
    { code: '8.2', name: 'Socket in bathroom zone' },
  ];

  // Count observations by category
  const observationCounts = selectedObservations.reduce((acc, obs) => {
    acc[obs.item.category] = (acc[obs.item.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const getOverallCondition = () => {
    if (observationCounts['C1'] > 0) return 'UNSATISFACTORY';
    if (observationCounts['C2'] > 0) return 'UNSATISFACTORY';
    return 'SATISFACTORY';
  };

  return (
    <div className="section-form observations-section">
      <h2>Observations & Recommendations</h2>

      {/* Summary Panel */}
      <div className="observation-summary">
        <h3>Inspection Summary</h3>
        <div className="summary-grid">
          <div className="summary-item">
            <span className="label">Overall Condition:</span>
            <span className={`value ${getOverallCondition().toLowerCase()}`}>
              {getOverallCondition()}
            </span>
          </div>
          <div className="summary-item">
            <span className="label">Total Observations:</span>
            <span className="value">{selectedObservations.length}</span>
          </div>
          {Object.entries(observationCategories).map(([key, cat]) => {
            const count = observationCounts[key] || 0;
            if (count === 0) return null;
            return (
              <div key={key} className="summary-item">
                <span className="label">{cat.code} - {cat.description}:</span>
                <span className="value" style={{ color: cat.color }}>{count}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Observations */}
      {selectedObservations.length > 0 && (
        <div className="selected-observations">
          <h3>Recorded Observations</h3>
          <div className="observation-list">
            {selectedObservations.map((obs, index) => (
              <div key={index} className="observation-item">
                <div className="observation-header">
                  <span 
                    className="category-badge" 
                    style={{ backgroundColor: observationCategories[obs.item.category].color }}
                  >
                    {obs.item.category}
                  </span>
                  <span className="code">{obs.item.code}</span>
                  <span className="description">{obs.item.description}</span>
                  <button
                    type="button"
                    className="btn-remove"
                    onClick={() => removeObservation(index)}
                  >
                    Remove
                  </button>
                </div>
                <div className="observation-details">
                  <input
                    type="text"
                    placeholder="Location (e.g., Kitchen, Bedroom 1)"
                    value={obs.location || ''}
                    onChange={(e) => updateObservation(index, { location: e.target.value })}
                    className="location-input"
                  />
                  <textarea
                    placeholder="Additional notes or specific details"
                    value={obs.notes || ''}
                    onChange={(e) => updateObservation(index, { notes: e.target.value })}
                    className="notes-input"
                    rows={2}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quick Access Panel */}
      {showQuickAccess && (
        <div className="quick-access-panel">
          <h3>Common Observations</h3>
          <div className="quick-access-grid">
            {commonObservations.map(obs => {
              const item = getObservationByCode(obs.code);
              if (!item || isObservationSelected(item.id)) return null;
              
              return (
                <button
                  key={obs.code}
                  type="button"
                  className="quick-access-btn"
                  onClick={() => addObservation(item)}
                >
                  <span 
                    className="category-indicator" 
                    style={{ backgroundColor: observationCategories[item.category].color }}
                  />
                  <span className="code">{obs.code}</span>
                  <span className="name">{obs.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Search and Filter */}
      <div className="observation-controls">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search observations by code or description..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        <div className="filter-buttons">
          <button
            type="button"
            className={`filter-btn ${categoryFilter === 'all' ? 'active' : ''}`}
            onClick={() => setCategoryFilter('all')}
          >
            All
          </button>
          {Object.entries(observationCategories).map(([key, cat]) => (
            <button
              key={key}
              type="button"
              className={`filter-btn ${categoryFilter === key ? 'active' : ''}`}
              onClick={() => setCategoryFilter(key)}
              style={{ 
                borderColor: categoryFilter === key ? cat.color : undefined,
                backgroundColor: categoryFilter === key ? `${cat.color}20` : undefined
              }}
            >
              {cat.code}
            </button>
          ))}
        </div>
      </div>

      {/* Inspection Sections */}
      <div className="inspection-sections">
        {filteredSections.map(section => (
          <div key={section.id} className="inspection-section">
            <button
              type="button"
              className="section-header"
              onClick={() => toggleSection(section.id)}
            >
              <span className="section-number">{section.number}</span>
              <span className="section-title">{section.title}</span>
              <span className="section-count">({section.items.length} items)</span>
              <span className="toggle-icon">
                {expandedSections.includes(section.id) ? '−' : '+'}
              </span>
            </button>
            
            {expandedSections.includes(section.id) && (
              <div className="section-items">
                {section.items.map(item => (
                  <div key={item.id} className="inspection-item">
                    <span 
                      className="category-badge" 
                      style={{ backgroundColor: observationCategories[item.category].color }}
                    >
                      {item.category}
                    </span>
                    <span className="item-code">{item.code}</span>
                    <span className="item-description">{item.description}</span>
                    <button
                      type="button"
                      className="btn-add"
                      onClick={() => addObservation(item)}
                      disabled={isObservationSelected(item.id)}
                    >
                      {isObservationSelected(item.id) ? 'Added' : 'Add'}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <style>{`
        .observations-section {
          max-width: 1200px;
        }

        .observation-summary {
          background: #f5f5f7;
          border-radius: 12px;
          padding: 24px;
          margin-bottom: 32px;
        }

        .observation-summary h3 {
          margin: 0 0 16px 0;
          font-size: 18px;
        }

        .summary-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 16px;
        }

        .summary-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 12px;
          background: white;
          border-radius: 8px;
        }

        .summary-item .label {
          font-size: 14px;
          color: #1a1a1a;
        }

        .summary-item .value {
          font-size: 18px;
          font-weight: 600;
        }

        .value.satisfactory {
          color: #34C759;
        }

        .value.unsatisfactory {
          color: #FF3B30;
        }

        .selected-observations {
          margin-bottom: 32px;
        }

        .selected-observations h3 {
          margin: 0 0 16px 0;
          font-size: 18px;
        }

        .observation-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .observation-item {
          background: white;
          border: 1px solid #d1d1d6;
          border-radius: 8px;
          padding: 16px;
        }

        .observation-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 12px;
        }

        .category-badge {
          padding: 4px 8px;
          border-radius: 4px;
          color: white;
          font-size: 12px;
          font-weight: 600;
        }

        .code {
          font-weight: 600;
          color: #1d1d1f;
        }

        .description {
          flex: 1;
          color: #1d1d1f;
        }

        .btn-remove {
          padding: 6px 12px;
          background: #FF3B30;
          color: white;
          border: none;
          border-radius: 6px;
          font-size: 12px;
          cursor: pointer;
        }

        .btn-remove:hover {
          background: #d70015;
        }

        .observation-details {
          display: grid;
          grid-template-columns: 1fr 2fr;
          gap: 12px;
        }

        .location-input,
        .notes-input {
          padding: 8px 12px;
          border: 1px solid #d1d1d6;
          border-radius: 6px;
          font-size: 14px;
        }

        .quick-access-panel {
          background: #f5f5f7;
          border-radius: 12px;
          padding: 24px;
          margin-bottom: 32px;
        }

        .quick-access-panel h3 {
          margin: 0 0 16px 0;
          font-size: 18px;
        }

        .quick-access-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
          gap: 12px;
        }

        .quick-access-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px;
          background: white;
          border: 1px solid #d1d1d6;
          border-radius: 8px;
          cursor: pointer;
          text-align: left;
          transition: all 0.2s;
        }

        .quick-access-btn:hover {
          background: #007AFF;
          color: white;
          transform: translateY(-1px);
        }

        .category-indicator {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }

        .observation-controls {
          display: flex;
          gap: 16px;
          margin-bottom: 24px;
          flex-wrap: wrap;
        }

        .search-box {
          flex: 1;
          min-width: 300px;
        }

        .search-input {
          width: 100%;
          padding: 12px 16px;
          border: 1px solid #d1d1d6;
          border-radius: 8px;
          font-size: 16px;
        }

        .filter-buttons {
          display: flex;
          gap: 8px;
          align-items: center;
        }

        .filter-btn {
          padding: 8px 16px;
          background: white;
          border: 1px solid #d1d1d6;
          border-radius: 20px;
          cursor: pointer;
          font-size: 14px;
          transition: all 0.2s;
        }

        .filter-btn:hover {
          background: #f5f5f7;
        }

        .filter-btn.active {
          background: #007AFF;
          color: white;
          border-color: #007AFF;
        }

        .inspection-sections {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .inspection-section {
          background: white;
          border: 1px solid #d1d1d6;
          border-radius: 8px;
          overflow: hidden;
        }

        .section-header {
          width: 100%;
          padding: 16px;
          background: none;
          border: none;
          display: flex;
          align-items: center;
          gap: 12px;
          cursor: pointer;
          text-align: left;
          transition: background 0.2s;
        }

        .section-header:hover {
          background: #f5f5f7;
        }

        .section-number {
          background: #007AFF;
          color: white;
          padding: 4px 12px;
          border-radius: 4px;
          font-weight: 600;
        }

        .section-title {
          flex: 1;
          font-size: 16px;
          font-weight: 500;
        }

        .section-count {
          color: #1a1a1a;
          font-size: 14px;
        }

        .toggle-icon {
          font-size: 24px;
          color: #1a1a1a;
        }

        .section-items {
          padding: 0 16px 16px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .inspection-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px;
          background: #f5f5f7;
          border-radius: 6px;
        }

        .item-code {
          font-weight: 600;
          color: #1d1d1f;
          min-width: 50px;
        }

        .item-description {
          flex: 1;
          color: #1d1d1f;
        }

        .btn-add {
          padding: 6px 16px;
          background: #007AFF;
          color: white;
          border: none;
          border-radius: 6px;
          font-size: 14px;
          cursor: pointer;
          transition: all 0.2s;
        }

        .btn-add:hover {
          background: #0051D5;
        }

        .btn-add:disabled {
          background: #34C759;
          cursor: not-allowed;
        }

        @media (max-width: 768px) {
          .observation-controls {
            flex-direction: column;
          }

          .search-box {
            min-width: 100%;
          }

          .filter-buttons {
            overflow-x: auto;
            padding-bottom: 8px;
          }

          .observation-details {
            grid-template-columns: 1fr;
          }

          .quick-access-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};