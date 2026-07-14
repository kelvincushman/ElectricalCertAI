import React from 'react';
import type { Address } from '../types';

interface UKAddressFormatterProps {
  address: Address;
  className?: string;
}

export const UKAddressFormatter: React.FC<UKAddressFormatterProps> = ({ address, className = '' }) => {
  // Format UK address in standard format
  const formatUKAddress = (addr: Address): string[] => {
    const lines: string[] = [];
    
    // Line 1: Street number and street name
    if (addr.streetNumber && addr.route) {
      lines.push(`${addr.streetNumber} ${addr.route}`);
    } else if (addr.route) {
      lines.push(addr.route);
    }
    
    // Line 2: Locality (town/city)
    if (addr.locality) {
      lines.push(addr.locality);
    }
    
    // Line 3: County (if different from locality)
    if (addr.administrativeAreaLevel2 && addr.administrativeAreaLevel2 !== addr.locality) {
      lines.push(addr.administrativeAreaLevel2);
    }
    
    // Line 4: Postcode
    if (addr.postalCode) {
      lines.push(addr.postalCode);
    }
    
    // If we couldn't parse components, fall back to the full description
    if (lines.length === 0) {
      return [addr.description];
    }
    
    return lines;
  };

  const addressLines = formatUKAddress(address);

  return (
    <div className={`uk-address ${className}`}>
      {addressLines.map((line, index) => (
        <div key={index} className="address-line">
          {line}
        </div>
      ))}
    </div>
  );
};

// Utility function to format address as a single string with proper UK formatting
export const formatUKAddressString = (address: Address): string => {
  const lines: string[] = [];
  
  // Build address components in UK format
  if (address.streetNumber && address.route) {
    lines.push(`${address.streetNumber} ${address.route}`);
  } else if (address.route) {
    lines.push(address.route);
  }
  
  if (address.locality) {
    lines.push(address.locality);
  }
  
  if (address.administrativeAreaLevel2 && address.administrativeAreaLevel2 !== address.locality) {
    lines.push(address.administrativeAreaLevel2);
  }
  
  if (address.postalCode) {
    lines.push(address.postalCode);
  }
  
  // If we have parsed components, join them; otherwise use the full description
  return lines.length > 0 ? lines.join(', ') : address.description;
};

// Utility function to validate UK postcode format
export const isValidUKPostcode = (postcode: string): boolean => {
  // UK postcode regex pattern
  const ukPostcodeRegex = /^[A-Z]{1,2}[0-9][A-Z0-9]?\s?[0-9][A-Z]{2}$/i;
  return ukPostcodeRegex.test(postcode.trim());
};
