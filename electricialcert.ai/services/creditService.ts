/**
 * Credit Service - DEPRECATED (Compatibility Wrapper)
 *
 * This service now acts as a compatibility wrapper that checks subscription status
 * instead of credit balance. All features are unlimited with an active subscription.
 *
 * @deprecated Use subscriptionService instead for new code
 */

import { subscriptionService } from './subscriptionService';

export interface CreditPackage {
  id: string;
  name: string;
  description: string;
  credits: number;
  price_pence: number;
  stripe_price_id?: string;
  is_active: boolean;
}

export interface UserCredits {
  id: string;
  user_id: string;
  balance: number;
  total_purchased: number;
  total_used: number;
}

export interface CreditTransaction {
  id: string;
  user_id: string;
  type: 'purchase' | 'deduction' | 'refund' | 'bonus';
  amount: number;
  balance_after: number;
  description: string;
  reference_type?: string;
  reference_id?: string;
  created_at: string;
}

export interface CreditCost {
  id: string;
  feature: string;
  cost: number;
  description: string;
  is_active: boolean;
}

export const CREDIT_FEATURES = {
  CERTIFICATE_GENERATION: 'certificate_generation',
  CERTIFICATE_PDF_DOWNLOAD: 'certificate_pdf_download',
  CERTIFICATE_EMAIL: 'certificate_email',
  IMAGE_ANALYSIS: 'image_analysis',
  BATCH_CERTIFICATE: 'batch_certificate',
  CERTIFICATE_TEMPLATE_SAVE: 'certificate_template_save',
  PREMIUM_VALIDATION: 'premium_validation',
  AI_IMAGE_ANALYSIS: 'ai_image_analysis',
  AI_VIDEO_ANALYSIS: 'ai_video_analysis',
  AI_VOICE_ASSISTANT: 'ai_voice_assistant',
  AI_CHAT: 'ai_chat'
} as const;

export type CreditFeature = typeof CREDIT_FEATURES[keyof typeof CREDIT_FEATURES];

/**
 * @deprecated Credit system replaced by subscriptions.
 * This class maintains API compatibility for existing code.
 * All methods now check subscription status instead of credits.
 */
class CreditService {
  /**
   * @deprecated Returns unlimited credits if user has active subscription
   */
  async getUserCredits(): Promise<UserCredits | null> {
    try {
      const hasSubscription = await subscriptionService.hasActiveSubscription();

      // Return "unlimited" credits (999999) if subscribed, 0 if not
      return {
        id: '',
        user_id: '',
        balance: hasSubscription ? 999999 : 0,
        total_purchased: 0,
        total_used: 0,
      };
    } catch (error) {
      console.error('Error checking subscription status:', error);
      return null;
    }
  }

  /**
   * @deprecated Returns subscription plans instead of credit packages
   */
  async getCreditPackages(): Promise<CreditPackage[]> {
    console.warn('getCreditPackages is deprecated. Use subscriptionService.getPlans() instead.');
    return [];
  }

  /**
   * @deprecated All features are included with subscription
   */
  async getCreditCosts(): Promise<CreditCost[]> {
    // Return costs of 0 since all features are unlimited with subscription
    return Object.keys(CREDIT_FEATURES).map(key => ({
      id: key.toLowerCase(),
      feature: CREDIT_FEATURES[key as keyof typeof CREDIT_FEATURES],
      cost: 0,
      description: `${key.replace(/_/g, ' ')} (Included with subscription)`,
      is_active: true,
    }));
  }

  /**
   * @deprecated All features cost 0 with subscription
   */
  async getCreditCostForFeature(_feature: CreditFeature): Promise<number> {
    return 0; // Unlimited with subscription
  }

  /**
   * @deprecated No longer deducts credits - just checks subscription
   */
  async deductCredits(
    _feature: CreditFeature,
    _referenceId?: string,
    _customDescription?: string
  ): Promise<{ success: boolean; newBalance?: number; error?: string }> {
    try {
      const hasSubscription = await subscriptionService.hasActiveSubscription();

      if (!hasSubscription) {
        return {
          success: false,
          error: 'Active subscription required. Please subscribe to continue.',
        };
      }

      // With subscription model, no credits are actually deducted
      return {
        success: true,
        newBalance: 999999, // Unlimited
      };
    } catch (error) {
      console.error('Error checking subscription:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }

  /**
   * @deprecated Checks subscription status instead of credit balance
   */
  async checkSufficientCredits(_feature: CreditFeature): Promise<boolean> {
    try {
      return await subscriptionService.hasActiveSubscription();
    } catch (error) {
      console.error('Error checking subscription:', error);
      return false;
    }
  }

  /**
   * @deprecated Transaction history no longer applicable
   */
  async getTransactionHistory(_limit = 50): Promise<CreditTransaction[]> {
    console.warn('getTransactionHistory is deprecated. Credit transactions are no longer tracked.');
    return [];
  }

  /**
   * @deprecated Credits are no longer added - use subscription
   */
  async addCredits(
    _amount: number,
    _description: string,
    _transactionType: 'purchase' | 'refund' | 'bonus' | 'admin_adjustment',
    _creditPackageId?: string,
    _stripePaymentId?: string
  ): Promise<{ success: boolean; newBalance?: number; error?: string }> {
    return {
      success: false,
      error: 'Credit system has been replaced by subscriptions. Use subscriptionService.createCheckout() instead.',
    };
  }

  formatPrice(pence: number): string {
    return `£${(pence / 100).toFixed(2)}`;
  }

  calculatePricePerCredit(_pricePence: number, _credits: number): string {
    return '£0.00'; // Not applicable with subscription
  }
}

export const creditService = new CreditService();
