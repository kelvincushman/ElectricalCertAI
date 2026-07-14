import React, { useEffect, useRef, useState } from 'react';
import type { Address } from '../types';

// Augment the window object to include the google property
declare global {
  interface Window {
    google: any;
  }
}

interface PlacesAutocompleteProps {
  onAddressSelect: (address: Address | null) => void;
  defaultValue?: string;
}

export const PlacesAutocomplete: React.FC<PlacesAutocompleteProps> = ({ onAddressSelect, defaultValue }) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [inputValue, setInputValue] = useState(defaultValue || '');

  useEffect(() => {
    if (defaultValue) {
        setInputValue(defaultValue);
    }
  }, [defaultValue]);
  
  useEffect(() => {
    if (!window.google || !window.google.maps || !inputRef.current) {
      console.warn("Google Maps script not loaded yet.");
      return;
    }

    const autocomplete = new window.google.maps.places.Autocomplete(inputRef.current, {
      fields: ["formatted_address", "place_id", "address_components"],
      types: ["address"],
      componentRestrictions: { country: "gb" }, // Restrict to United Kingdom
    });

    const listener = autocomplete.addListener('place_changed', () => {
      const place = autocomplete.getPlace();
      if (place.formatted_address) {
        // Parse UK address components
        const addressComponents = place.address_components || [];
        const getComponent = (type: string) => {
          const component = addressComponents.find((comp: any) => comp.types.includes(type));
          return component ? component.long_name : undefined;
        };

        const selectedAddress: Address = {
          description: place.formatted_address,
          placeId: place.place_id,
          // UK-specific address components
          streetNumber: getComponent('street_number'),
          route: getComponent('route'),
          locality: getComponent('locality') || getComponent('postal_town'),
          administrativeAreaLevel2: getComponent('administrative_area_level_2'),
          postalCode: getComponent('postal_code'),
          country: getComponent('country')
        };
        
        onAddressSelect(selectedAddress);
        setInputValue(selectedAddress.description);
      }
    });

    return () => {
        // Important: `removeListener` is a static method on `event`.
        window.google.maps.event.removeListener(listener);
    }
  }, [onAddressSelect]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    // If user clears the input, we should notify the parent
    if (e.target.value === '') {
        onAddressSelect(null);
    }
  }

  return (
    <input
      ref={inputRef}
      type="text"
      value={inputValue}
      onChange={handleChange}
      placeholder="Start typing UK address..."
      className="w-full px-4 py-2 bg-gray-700 border-2 border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent transition"
    />
  );
};