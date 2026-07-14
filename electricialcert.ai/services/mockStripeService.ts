// Mock Stripe Service for Testing
// This simulates Stripe behavior without needing deployed Edge Functions

import { creditService } from './creditService';

class MockStripeService {
  async createCheckoutSession(
    creditPackageId: string,
    successUrl: string,
    cancelUrl: string
  ): Promise<{ sessionId?: string; error?: string }> {
    try {
      // Simulate a delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // For testing, we'll use a mock session ID
      const mockSessionId = `cs_test_mock_${Date.now()}`;
      
      // Store the package ID in sessionStorage for the success page
      sessionStorage.setItem('mockCheckout', JSON.stringify({
        sessionId: mockSessionId,
        creditPackageId,
        timestamp: Date.now()
      }));
      
      return { sessionId: mockSessionId };
    } catch (error) {
      return { error: 'Mock checkout failed' };
    }
  }

  async redirectToCheckout(sessionId: string): Promise<{ error?: string }> {
    try {
      // For testing, simulate redirect to success page
      const successUrl = `/credits/success?session_id=${sessionId}`;
      
      // Show a mock Stripe checkout dialog
      const confirmed = window.confirm(
        'MOCK STRIPE CHECKOUT\n\n' +
        'This is a test checkout. In production, you would be redirected to Stripe.\n\n' +
        'Click OK to simulate a successful payment.\n' +
        'Click Cancel to simulate a cancelled payment.'
      );
      
      if (confirmed) {
        // Simulate successful payment
        window.location.href = successUrl;
      }
      
      return {};
    } catch (error) {
      return { error: 'Mock redirect failed' };
    }
  }

  async handlePaymentSuccess(sessionId: string): Promise<{ success: boolean; error?: string }> {
    try {
      // Get mock checkout data
      const mockData = sessionStorage.getItem('mockCheckout');
      if (!mockData) {
        return { success: false, error: 'No checkout data found' };
      }
      
      const { creditPackageId } = JSON.parse(mockData);
      
      // Get package details
      const packages = await creditService.getCreditPackages();
      const selectedPackage = packages.find(p => p.id === creditPackageId);
      
      if (!selectedPackage) {
        return { success: false, error: 'Package not found' };
      }
      
      // Add credits to user account
      const result = await creditService.addCredits(
        selectedPackage.credits,
        `Purchased ${selectedPackage.name} (TEST MODE)`,
        'purchase',
        creditPackageId,
        sessionId
      );
      
      if (result.success) {
        // Clear mock data
        sessionStorage.removeItem('mockCheckout');
        return { success: true };
      }
      
      return { success: false, error: result.error };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Unknown error' 
      };
    }
  }

  getCustomerPortalUrl(): Promise<{ url?: string; error?: string }> {
    return Promise.resolve({ 
      url: '#',
      error: 'Customer portal not available in test mode' 
    });
  }
}

export const mockStripeService = new MockStripeService();