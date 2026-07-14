import React, { useState, useEffect } from 'react';
import './HierarchicalDropdown.css';

export interface DropdownOption {
  value: string;
  label: string;
  parent?: string;
  metadata?: Record<string, any>;
}

export interface HierarchicalDropdownProps {
  id: string;
  label: string;
  options: DropdownOption[];
  value: string;
  onChange: (value: string, metadata?: Record<string, any>) => void;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  error?: string;
  parentValue?: string;
  level?: number;
}

export const HierarchicalDropdown: React.FC<HierarchicalDropdownProps> = ({
  id,
  label,
  options,
  value,
  onChange,
  placeholder = 'Select an option',
  required = false,
  disabled = false,
  error,
  parentValue,
  level = 0
}) => {
  const [filteredOptions, setFilteredOptions] = useState<DropdownOption[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Filter options based on parent value
    const filtered = parentValue
      ? options.filter(opt => opt.parent === parentValue)
      : options.filter(opt => !opt.parent);
    
    setFilteredOptions(filtered);
  }, [options, parentValue]);

  const handleSelect = (option: DropdownOption) => {
    onChange(option.value, option.metadata);
    setIsOpen(false);
    setSearchTerm('');
  };

  const getDisplayValue = () => {
    const selected = options.find(opt => opt.value === value);
    return selected ? selected.label : '';
  };

  const searchFilteredOptions = filteredOptions.filter(opt =>
    opt.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className={`hierarchical-dropdown level-${level}`}>
      <label htmlFor={id}>
        {label} {required && <span className="required">*</span>}
      </label>
      
      <div className={`dropdown-container ${isOpen ? 'open' : ''} ${error ? 'error' : ''}`}>
        <button
          type="button"
          className="dropdown-trigger"
          onClick={() => setIsOpen(!isOpen)}
          disabled={disabled}
        >
          <span className="dropdown-value">
            {getDisplayValue() || placeholder}
          </span>
          <span className="dropdown-arrow">▼</span>
        </button>

        {isOpen && (
          <div className="dropdown-menu">
            {filteredOptions.length > 10 && (
              <div className="dropdown-search">
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                />
              </div>
            )}
            
            <div className="dropdown-options">
              {searchFilteredOptions.length > 0 ? (
                searchFilteredOptions.map(option => (
                  <button
                    key={option.value}
                    type="button"
                    className={`dropdown-option ${value === option.value ? 'selected' : ''}`}
                    onClick={() => handleSelect(option)}
                  >
                    {option.label}
                  </button>
                ))
              ) : (
                <div className="dropdown-empty">No options available</div>
              )}
            </div>
          </div>
        )}
      </div>

      {error && <span className="form-error">{error}</span>}
    </div>
  );
};