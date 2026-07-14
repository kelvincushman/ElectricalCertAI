import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { stripeService } from '../services/stripeService';
import { mockStripeService } from '../services/mockStripeService';
import { creditService } from '../services/creditService';
import './PaymentSuccess.css';

// TODO: Remove this and use stripeService once Edge Functions are deployed
const paymentService = mockStripeService; // Change to stripeService when ready

export const PaymentSuccess: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [processing, setProcessing] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [newBalance, setNewBalance] = useState<number | null>(null);

  useEffect(() => {
    handlePaymentSuccess();
  }, []);

  const handlePaymentSuccess = async () => {
    const sessionId = searchParams.get('session_id');
    
    if (!sessionId) {
      setError('No session ID found');
      setProcessing(false);
      return;
    }

    try {
      // Handle the successful payment
      const result = await paymentService.handlePaymentSuccess(sessionId);
      
      if (result.success) {
        // Get updated balance
        const credits = await creditService.getUserCredits();
        setNewBalance(credits?.balance || 0);
      } else {
        setError(result.error || 'Payment processing failed');
      }
    } catch (error) {
      console.error('Error processing payment:', error);
      setError('An error occurred while processing your payment');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="payment-success-page">
      <div className="success-container">
        {processing ? (
          <div className="processing">
            <div className="spinner"></div>
            <h2>Processing your payment...</h2>
            <p>Please wait while we confirm your purchase</p>
          </div>
        ) : error ? (
          <div className="error-state">
            <div className="error-icon">❌</div>
            <h2>Payment Error</h2>
            <p>{error}</p>
            <button 
              className="action-btn"
              onClick={() => navigate('/buy-credits')}
            >
              Try Again
            </button>
          </div>
        ) : (
          <div className="success-state">
            <div className="success-icon">✅</div>
            <h1>Payment Successful!</h1>
            <p className="success-message">
              Your credits have been added to your account
            </p>
            
            {newBalance !== null && (
              <div className="balance-info">
                <span className="label">New Balance:</span>
                <span className="balance">{newBalance} credits</span>
              </div>
            )}
            
            <div className="action-buttons">
              <button 
                className="primary-btn"
                onClick={() => navigate('/certificate/new/EICR')}
              >
                Create Certificate
              </button>
              <button 
                className="secondary-btn"
                onClick={() => navigate('/dashboard')}
              >
                Go to Dashboard
              </button>
            </div>
            
            <div className="transaction-info">
              <p>A receipt has been sent to your email address</p>
              <p className="support-text">
                Need help? Contact support at support@electricalcert.ai
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};