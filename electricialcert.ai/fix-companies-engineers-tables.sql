-- Fix companies and engineers tables
-- Drop existing tables if they exist
DROP TABLE IF EXISTS companies CASCADE;
DROP TABLE IF EXISTS engineers CASCADE;

-- Create companies table with correct column names
CREATE TABLE companies (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    name TEXT NOT NULL, -- Changed from company_name to name
    address TEXT,
    phone TEXT,
    email TEXT,
    is_default BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create engineers table  
CREATE TABLE engineers (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    qualification TEXT, -- This is what the code expects, not 'position'
    registration_number TEXT,
    phone TEXT,
    email TEXT,
    is_default BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE engineers ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for companies
CREATE POLICY "Users can view their own companies" ON companies
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own companies" ON companies
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own companies" ON companies
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own companies" ON companies
    FOR DELETE USING (auth.uid() = user_id);

-- Create RLS policies for engineers
CREATE POLICY "Users can view their own engineers" ON engineers
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own engineers" ON engineers
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own engineers" ON engineers
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own engineers" ON engineers
    FOR DELETE USING (auth.uid() = user_id);

-- Create indexes
CREATE INDEX companies_user_id_idx ON companies(user_id);
CREATE INDEX companies_is_default_idx ON companies(is_default);
CREATE INDEX engineers_user_id_idx ON engineers(user_id);
CREATE INDEX engineers_is_default_idx ON engineers(is_default);

-- Insert default data for current user (if authenticated)
DO $$
BEGIN
    -- Only insert if user is authenticated
    IF auth.uid() IS NOT NULL THEN
        -- Insert default company if none exists
        INSERT INTO companies (user_id, name, address, phone, email, is_default)
        SELECT 
            auth.uid(),
            'My Electrical Company',
            '123 Main Street, London, UK',
            '020 1234 5678',
            'info@myelectricalcompany.com',
            true
        WHERE NOT EXISTS (
            SELECT 1 FROM companies WHERE user_id = auth.uid()
        );

        -- Insert default engineer if none exists
        INSERT INTO engineers (user_id, name, qualification, registration_number, phone, email, is_default)
        SELECT 
            auth.uid(),
            'John Smith',
            'Qualified Electrician',
            'REG123456',
            '07123 456789',
            'john.smith@myelectricalcompany.com',
            true
        WHERE NOT EXISTS (
            SELECT 1 FROM engineers WHERE user_id = auth.uid()
        );
    END IF;
END $$;