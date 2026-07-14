-- Fix RLS policies for credit_transactions table

-- Drop existing policies
DROP POLICY IF EXISTS "Users can view own credit transactions" ON credit_transactions;
DROP POLICY IF EXISTS "System can insert credit transactions" ON credit_transactions;

-- Create new policies that allow authenticated users to insert their own transactions
CREATE POLICY "Users can view own credit transactions" 
ON credit_transactions FOR SELECT 
TO authenticated 
USING (user_id = auth.uid());

CREATE POLICY "Users can insert own credit transactions" 
ON credit_transactions FOR INSERT 
TO authenticated 
WITH CHECK (user_id = auth.uid());

-- Also ensure user_credits policies allow updates
DROP POLICY IF EXISTS "Users can view own credits" ON user_credits;
DROP POLICY IF EXISTS "System can update user credits" ON user_credits;
DROP POLICY IF EXISTS "System can insert user credits" ON user_credits;

CREATE POLICY "Users can view own credits" 
ON user_credits FOR SELECT 
TO authenticated 
USING (user_id = auth.uid());

CREATE POLICY "Users can update own credits" 
ON user_credits FOR UPDATE 
TO authenticated 
USING (user_id = auth.uid())
WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can insert own credits" 
ON user_credits FOR INSERT 
TO authenticated 
WITH CHECK (user_id = auth.uid());

-- Ensure the add_credits function has proper permissions
GRANT EXECUTE ON FUNCTION add_credits TO authenticated;
GRANT EXECUTE ON FUNCTION deduct_credits TO authenticated;