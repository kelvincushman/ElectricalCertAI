/**
 * BuyCredits Page - DEPRECATED
 *
 * The credit system has been replaced with a monthly subscription model.
 * This page redirects to the Subscription page.
 */

import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export const BuyCredits: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Redirect to subscription page
    navigate('/subscription', { replace: true });
  }, [navigate]);

  return (
    <div style={{ padding: '40px', textAlign: 'center' }}>
      <p>Redirecting to subscription page...</p>
    </div>
  );
};
