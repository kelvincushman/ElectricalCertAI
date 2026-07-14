
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Dynamically create and append the Google Maps script.
// This assumes the environment variable is available in the execution context.
const googleMapsApiKey = process.env.GOOGLE_MAPS_API_KEY;

if (googleMapsApiKey && !googleMapsApiKey.startsWith('YOUR_')) {
    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${googleMapsApiKey}&libraries=places`;
    script.async = true;
    script.defer = true;
    document.head.appendChild(script);
} else {
    console.warn('Google Maps API Key is not set in your environment variables. The address autocomplete feature will not work.');
}


const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);