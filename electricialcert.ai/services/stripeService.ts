/**
 * Stripe Service - Uses new Express backend API
 */

import { loadStripe, Stripe } from '@stripe/stripe-js';
import { apiClient } from './apiClient';

// Initialize Stripe - this will need to be configured with your publishable key
const STRIPE_PUBLISHABLE_KEY = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || '';

let stripePromise: Promise<Stripe | null>;

class StripeService {
  getStripe() {
    if (!stripePromise) {
      stripePromise = loadStripe(STRIPE_PUBLISHABLE_KEY);
    }
    return stripePromise;
  }

  async createCheckoutSession(
    creditPackageId: string,
    successUrl: string,
    cancelUrl: string
  ): Promise<{ sessionId?: string; url?: string; error?: string }> {
    try {
      if (!apiClient.isAuthenticated()) {
        return { error: 'User not authenticated' };
      }

      // Call backend API to create checkout session
      const result = await apiClient.createCheckoutSession(creditPackageId);

      return { sessionId: result.sessionId, url: result.url };
    } catch (error) {
      console.error('Error in createCheckoutSession:', error);
      return {
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }

  async redirectToCheckout(sessionId: string): Promise<{ error?: string }> {
    try {
      const stripe = await this.getStripe();
      if (!stripe) {
        return { error: 'Stripe not initialized' };
      }

      const { error } = await stripe.redirectToCheckout({ sessionId });

      if (error) {
        console.error('Stripe redirect error:', error);
        return { error: error.message };
      }

      return {};
    } catch (error) {
      console.error('Error in redirectToCheckout:', error);
      return {
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }

  async handlePaymentSuccess(sessionId: string): Promise<{ success: boolean; credits?: number; balance?: number; error?: string }> {
    try {
      // Call backend API to verify payment and add credits
      const result = await apiClient.verifyPayment(sessionId);

      return {
        success: result.success,
        credits: result.credits,
        balance: result.balance
      };
    } catch (error) {
      console.error('Error in handlePaymentSuccess:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }

  async createPaymentIntent(
    amount: number,
    currency = 'gbp'
  ): Promise<{ clientSecret?: string; error?: string }> {
    try {
      if (!apiClient.isAuthenticated()) {
        return { error: 'User not authenticated' };
      }

      // Note: Payment intents are typically created on the backend
      // This is kept for compatibility but may need a backend endpoint
      console.warn('createPaymentIntent should be handled via checkout session');

      return { error: 'Use checkout session instead' };
    } catch (error) {
      console.error('Error in createPaymentIntent:', error);
      return {
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }

  async getCustomerPortalUrl(): Promise<{ url?: string; error?: string }> {
    try {
      if (!apiClient.isAuthenticated()) {
        return { error: 'User not authenticated' };
      }

      // Note: This would need a backend endpoint for customer portal
      // For now, return an error as this isn't implemented yet
      console.warn('Customer portal requires backend implementation');

      return { error: 'Customer portal not yet implemented' };
    } catch (error) {
      console.error('Error in getCustomerPortalUrl:', error);
      return {
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }
}

export const stripeService = new StripeService();
