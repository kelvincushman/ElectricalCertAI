-- Drop and recreate the deduct_credits function
DROP FUNCTION IF EXISTS deduct_credits CASCADE;

CREATE OR REPLACE FUNCTION deduct_credits(
    p_user_id UUID,
    p_amount INTEGER,
    p_description TEXT,
    p_reference_type TEXT DEFAULT NULL,
    p_reference_id TEXT DEFAULT NULL
)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    v_current_balance INTEGER;
    v_new_balance INTEGER;
BEGIN
    -- Lock the row to prevent concurrent modifications
    SELECT balance INTO v_current_balance
    FROM user_credits
    WHERE user_id = p_user_id
    FOR UPDATE;
    
    -- Check if user has sufficient credits
    IF v_current_balance IS NULL OR v_current_balance < p_amount THEN
        RETURN FALSE;
    END IF;
    
    -- Update the balance
    UPDATE user_credits
    SET 
        balance = balance - p_amount,
        total_used = total_used + p_amount,
        updated_at = NOW()
    WHERE user_id = p_user_id
    RETURNING balance INTO v_new_balance;
    
    -- Record the transaction
    INSERT INTO credit_transactions (
        user_id,
        type,
        transaction_type,
        amount,
        balance_after,
        description,
        reference_type,
        reference_id
    ) VALUES (
        p_user_id,
        'deduction',
        'deduction',
        -p_amount, -- Negative amount for deductions
        v_new_balance,
        p_description,
        p_reference_type,
        p_reference_id
    );
    
    RETURN TRUE;
END;
$$;

-- Grant execute permission
GRANT EXECUTE ON FUNCTION deduct_credits TO authenticated;

-- Also ensure the credit costs are set up
INSERT INTO credit_costs (feature, cost, description, is_active) 
VALUES 
    ('certificate_generation', 1, 'Generate a certificate', true),
    ('certificate_pdf_download', 0, 'Download certificate as PDF', true),
    ('certificate_email', 1, 'Email certificate', true),
    ('image_analysis', 2, 'Analyze uploaded image', true),
    ('batch_certificate', 5, 'Batch process certificates', true),
    ('certificate_template_save', 1, 'Save certificate template', true),
    ('premium_validation', 2, 'Premium validation checks', true)
ON CONFLICT (feature) DO UPDATE 
SET cost = EXCLUDED.cost, 
    description = EXCLUDED.description,
    is_active = EXCLUDED.is_active;