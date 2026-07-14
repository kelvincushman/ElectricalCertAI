import React, { useState, useEffect } from 'react';
import { HierarchicalDropdown, DropdownOption } from './HierarchicalDropdown';

export interface CascadeLevel {
  id: string;
  label: string;
  placeholder?: string;
  required?: boolean;
}

export interface CascadingDropdownsProps {
  levels: CascadeLevel[];
  options: DropdownOption[];
  values: Record<string, string>;
  onChange: (levelId: string, value: string, allValues: Record<string, string>) => void;
  errors?: Record<string, string>;
}

export const CascadingDropdowns: React.FC<CascadingDropdownsProps> = ({
  levels,
  options,
  values,
  onChange,
  errors = {}
}) => {
  const [cascadeValues, setCascadeValues] = useState<Record<string, string>>(values);

  useEffect(() => {
    setCascadeValues(values);
  }, [values]);

  const handleChange = (levelId: string, value: string, levelIndex: number) => {
    const newValues = { ...cascadeValues };
    
    // Set the current level value
    newValues[levelId] = value;
    
    // Clear all subsequent level values
    for (let i = levelIndex + 1; i < levels.length; i++) {
      newValues[levels[i].id] = '';
    }
    
    setCascadeValues(newValues);
    onChange(levelId, value, newValues);
  };

  const getParentValue = (levelIndex: number): string | undefined => {
    if (levelIndex === 0) return undefined;
    
    const parentLevel = levels[levelIndex - 1];
    return cascadeValues[parentLevel.id];
  };

  const isLevelDisabled = (levelIndex: number): boolean => {
    if (levelIndex === 0) return false;
    
    const parentValue = getParentValue(levelIndex);
    return !parentValue;
  };

  return (
    <div className="cascading-dropdowns">
      {levels.map((level, index) => (
        <HierarchicalDropdown
          key={level.id}
          id={level.id}
          label={level.label}
          options={options}
          value={cascadeValues[level.id] || ''}
          onChange={(value) => handleChange(level.id, value, index)}
          placeholder={level.placeholder}
          required={level.required}
          disabled={isLevelDisabled(index)}
          error={errors[level.id]}
          parentValue={getParentValue(index)}
          level={index}
        />
      ))}
    </div>
  );
};