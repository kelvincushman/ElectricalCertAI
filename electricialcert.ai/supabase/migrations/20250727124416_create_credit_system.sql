-- Create credit packages table
CREATE TABLE IF NOT EXISTS credit_packages (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    credits INTEGER NOT NULL,
    price_pence INTEGER NOT NULL, -- Store price in pence to avoid floating point issues
    stripe_price_id VARCHAR(255),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create user credits table
CREATE TABLE IF NOT EXISTS user_credits (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    balance INTEGER NOT NULL DEFAULT 0,
    total_purchased INTEGER NOT NULL DEFAULT 0,
    total_used INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id)
);

-- Create credit transactions table
CREATE TABLE IF NOT EXISTS credit_transactions (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    type VARCHAR(50) NOT NULL CHECK (type IN ('purchase', 'deduction', 'refund', 'bonus')),
    amount INTEGER NOT NULL,
    balance_after INTEGER NOT NULL,
    description TEXT,
    reference_type VARCHAR(50), -- 'certificate', 'image', 'purchase', etc.
    reference_id UUID, -- ID of the related item
    stripe_payment_intent_id VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create credit costs configuration table
CREATE TABLE IF NOT EXISTS credit_costs (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    feature VARCHAR(100) NOT NULL UNIQUE,
    cost INTEGER NOT NULL,
    description TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create stripe payments table
CREATE TABLE IF NOT EXISTS stripe_payments (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    stripe_payment_intent_id VARCHAR(255) UNIQUE NOT NULL,
    stripe_customer_id VARCHAR(255),
    credit_package_id UUID REFERENCES credit_packages(id),
    amount_pence INTEGER NOT NULL,
    currency VARCHAR(3) DEFAULT 'GBP',
    status VARCHAR(50) NOT NULL,
    credits_granted INTEGER,
    metadata JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert default credit packages
INSERT INTO credit_packages (name, description, credits, price_pence) VALUES
    ('Starter Pack', '10 credits - Perfect for trying out the service', 10, 999),
    ('Professional Pack', '50 credits - Best value for regular users', 50, 3999),
    ('Business Pack', '100 credits - Ideal for businesses', 100, 6999),
    ('Enterprise Pack', '500 credits - Maximum savings for high volume', 500, 29999);

-- Insert default credit costs
INSERT INTO credit_costs (feature, cost, description) VALUES
    ('certificate_generation', 1, 'Generate a new certificate'),
    ('certificate_pdf_download', 1, 'Download certificate as PDF'),
    ('certificate_email', 1, 'Email certificate to client'),
    ('image_analysis', 2, 'AI analysis of electrical installation image'),
    ('batch_certificate', 5, 'Generate multiple certificates in batch'),
    ('certificate_template_save', 1, 'Save certificate as template'),
    ('premium_validation', 2, 'Advanced BS 7671 compliance validation');

-- Create indexes for better performance
CREATE INDEX idx_user_credits_user_id ON user_credits(user_id);
CREATE INDEX idx_credit_transactions_user_id ON credit_transactions(user_id);
CREATE INDEX idx_credit_transactions_created_at ON credit_transactions(created_at DESC);
CREATE INDEX idx_stripe_payments_user_id ON stripe_payments(user_id);
CREATE INDEX idx_stripe_payments_intent_id ON stripe_payments(stripe_payment_intent_id);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at
CREATE TRIGGER update_credit_packages_updated_at BEFORE UPDATE ON credit_packages
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_user_credits_updated_at BEFORE UPDATE ON user_credits
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_credit_costs_updated_at BEFORE UPDATE ON credit_costs
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_stripe_payments_updated_at BEFORE UPDATE ON stripe_payments
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Create function to initialize user credits
CREATE OR REPLACE FUNCTION initialize_user_credits()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO user_credits (user_id, balance, total_purchased, total_used)
    VALUES (NEW.id, 5, 0, 0); -- Give 5 free credits to new users
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger to initialize credits for new users
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION initialize_user_credits();

-- Create function to deduct credits
CREATE OR REPLACE FUNCTION deduct_credits(
    p_user_id UUID,
    p_amount INTEGER,
    p_description TEXT,
    p_reference_type VARCHAR(50),
    p_reference_id UUID
) RETURNS BOOLEAN AS $$
DECLARE
    v_current_balance INTEGER;
    v_new_balance INTEGER;
BEGIN
    -- Get current balance with row lock
    SELECT balance INTO v_current_balance
    FROM user_credits
    WHERE user_id = p_user_id
    FOR UPDATE;

    -- Check if user has enough credits
    IF v_current_balance < p_amount THEN
        RETURN FALSE;
    END IF;

    -- Calculate new balance
    v_new_balance := v_current_balance - p_amount;

    -- Update user credits
    UPDATE user_credits
    SET balance = v_new_balance,
        total_used = total_used + p_amount
    WHERE user_id = p_user_id;

    -- Record transaction
    INSERT INTO credit_transactions (
        user_id, type, amount, balance_after, 
        description, reference_type, reference_id
    ) VALUES (
        p_user_id, 'deduction', -p_amount, v_new_balance,
        p_description, p_reference_type, p_reference_id
    );

    RETURN TRUE;
END;
$$ language 'plpgsql';

-- Create function to add credits
CREATE OR REPLACE FUNCTION add_credits(
    p_user_id UUID,
    p_amount INTEGER,
    p_description TEXT,
    p_reference_type VARCHAR(50),
    p_reference_id UUID,
    p_stripe_payment_intent_id VARCHAR(255) DEFAULT NULL
) RETURNS INTEGER AS $$
DECLARE
    v_current_balance INTEGER;
    v_new_balance INTEGER;
BEGIN
    -- Get current balance with row lock
    SELECT balance INTO v_current_balance
    FROM user_credits
    WHERE user_id = p_user_id
    FOR UPDATE;

    -- Calculate new balance
    v_new_balance := v_current_balance + p_amount;

    -- Update user credits
    UPDATE user_credits
    SET balance = v_new_balance,
        total_purchased = total_purchased + p_amount
    WHERE user_id = p_user_id;

    -- Record transaction
    INSERT INTO credit_transactions (
        user_id, type, amount, balance_after, 
        description, reference_type, reference_id,
        stripe_payment_intent_id
    ) VALUES (
        p_user_id, 'purchase', p_amount, v_new_balance,
        p_description, p_reference_type, p_reference_id,
        p_stripe_payment_intent_id
    );

    RETURN v_new_balance;
END;
$$ language 'plpgsql';

-- Create RLS policies
ALTER TABLE credit_packages ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_credits ENABLE ROW LEVEL SECURITY;
ALTER TABLE credit_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE credit_costs ENABLE ROW LEVEL SECURITY;
ALTER TABLE stripe_payments ENABLE ROW LEVEL SECURITY;

-- Everyone can view credit packages and costs
CREATE POLICY "Credit packages are viewable by everyone" ON credit_packages
    FOR SELECT USING (true);

CREATE POLICY "Credit costs are viewable by everyone" ON credit_costs
    FOR SELECT USING (true);

-- Users can only view their own credits and transactions
CREATE POLICY "Users can view own credits" ON user_credits
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can view own transactions" ON credit_transactions
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can view own payments" ON stripe_payments
    FOR SELECT USING (auth.uid() = user_id);

-- Only service role can modify credits (through functions)
CREATE POLICY "Service role can manage user credits" ON user_credits
    FOR ALL USING (auth.role() = 'service_role');

CREATE POLICY "Service role can manage transactions" ON credit_transactions
    FOR ALL USING (auth.role() = 'service_role');

CREATE POLICY "Service role can manage payments" ON stripe_payments
    FOR ALL USING (auth.role() = 'service_role');