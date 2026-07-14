-- First, drop existing tables if they have issues
DROP TABLE IF EXISTS installations CASCADE;
DROP TABLE IF EXISTS clients CASCADE;
DROP TABLE IF EXISTS engineers CASCADE;
DROP TABLE IF EXISTS companies CASCADE;
DROP TABLE IF EXISTS test_instruments CASCADE;

-- Create companies table with correct structure
CREATE TABLE companies (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    address TEXT,
    phone TEXT,
    email TEXT,
    registration_number TEXT,
    is_default BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create engineers table with correct structure
CREATE TABLE engineers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    registration_number TEXT,
    qualification TEXT,
    phone TEXT,
    email TEXT,
    is_default BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create clients table
CREATE TABLE clients (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    client_name TEXT NOT NULL,
    client_address TEXT,
    client_phone TEXT,
    client_email TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create installations table
CREATE TABLE installations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    client_id UUID REFERENCES clients(id) ON DELETE CASCADE,
    address TEXT NOT NULL,
    postcode TEXT,
    type TEXT,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create test_instruments table
CREATE TABLE test_instruments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    serial_number TEXT,
    calibration_date DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS on all tables
ALTER TABLE companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE engineers ENABLE ROW LEVEL SECURITY;
ALTER TABLE clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE installations ENABLE ROW LEVEL SECURITY;
ALTER TABLE test_instruments ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for companies
DROP POLICY IF EXISTS "Users can view own companies" ON companies;
DROP POLICY IF EXISTS "Users can create own companies" ON companies;
DROP POLICY IF EXISTS "Users can update own companies" ON companies;
DROP POLICY IF EXISTS "Users can delete own companies" ON companies;

CREATE POLICY "Users can view own companies" ON companies FOR SELECT TO authenticated USING (user_id = auth.uid());
CREATE POLICY "Users can create own companies" ON companies FOR INSERT TO authenticated WITH CHECK (user_id = auth.uid());
CREATE POLICY "Users can update own companies" ON companies FOR UPDATE TO authenticated USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());
CREATE POLICY "Users can delete own companies" ON companies FOR DELETE TO authenticated USING (user_id = auth.uid());

-- Create RLS policies for engineers
DROP POLICY IF EXISTS "Users can view own engineers" ON engineers;
DROP POLICY IF EXISTS "Users can create own engineers" ON engineers;
DROP POLICY IF EXISTS "Users can update own engineers" ON engineers;
DROP POLICY IF EXISTS "Users can delete own engineers" ON engineers;

CREATE POLICY "Users can view own engineers" ON engineers FOR SELECT TO authenticated USING (user_id = auth.uid());
CREATE POLICY "Users can create own engineers" ON engineers FOR INSERT TO authenticated WITH CHECK (user_id = auth.uid());
CREATE POLICY "Users can update own engineers" ON engineers FOR UPDATE TO authenticated USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());
CREATE POLICY "Users can delete own engineers" ON engineers FOR DELETE TO authenticated USING (user_id = auth.uid());

-- Create RLS policies for clients
DROP POLICY IF EXISTS "Users can view own clients" ON clients;
DROP POLICY IF EXISTS "Users can create own clients" ON clients;
DROP POLICY IF EXISTS "Users can update own clients" ON clients;
DROP POLICY IF EXISTS "Users can delete own clients" ON clients;

CREATE POLICY "Users can view own clients" ON clients FOR SELECT TO authenticated USING (user_id = auth.uid());
CREATE POLICY "Users can create own clients" ON clients FOR INSERT TO authenticated WITH CHECK (user_id = auth.uid());
CREATE POLICY "Users can update own clients" ON clients FOR UPDATE TO authenticated USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());
CREATE POLICY "Users can delete own clients" ON clients FOR DELETE TO authenticated USING (user_id = auth.uid());

-- Create RLS policies for installations
DROP POLICY IF EXISTS "Users can view own installations" ON installations;
DROP POLICY IF EXISTS "Users can create own installations" ON installations;
DROP POLICY IF EXISTS "Users can update own installations" ON installations;
DROP POLICY IF EXISTS "Users can delete own installations" ON installations;

CREATE POLICY "Users can view own installations" ON installations FOR SELECT TO authenticated USING (user_id = auth.uid());
CREATE POLICY "Users can create own installations" ON installations FOR INSERT TO authenticated WITH CHECK (user_id = auth.uid());
CREATE POLICY "Users can update own installations" ON installations FOR UPDATE TO authenticated USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());
CREATE POLICY "Users can delete own installations" ON installations FOR DELETE TO authenticated USING (user_id = auth.uid());

-- Create RLS policies for test_instruments
DROP POLICY IF EXISTS "Users can view own test_instruments" ON test_instruments;
DROP POLICY IF EXISTS "Users can create own test_instruments" ON test_instruments;
DROP POLICY IF EXISTS "Users can update own test_instruments" ON test_instruments;
DROP POLICY IF EXISTS "Users can delete own test_instruments" ON test_instruments;

CREATE POLICY "Users can view own test_instruments" ON test_instruments FOR SELECT TO authenticated USING (user_id = auth.uid());
CREATE POLICY "Users can create own test_instruments" ON test_instruments FOR INSERT TO authenticated WITH CHECK (user_id = auth.uid());
CREATE POLICY "Users can update own test_instruments" ON test_instruments FOR UPDATE TO authenticated USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());
CREATE POLICY "Users can delete own test_instruments" ON test_instruments FOR DELETE TO authenticated USING (user_id = auth.uid());

-- Insert default company and engineer for testing
INSERT INTO companies (user_id, name, address, email, is_default)
SELECT auth.uid(), 'Default Electrical Company', '123 Main St', 'info@default.com', true
WHERE NOT EXISTS (
    SELECT 1 FROM companies WHERE user_id = auth.uid() AND is_default = true
);

INSERT INTO engineers (user_id, name, registration_number, qualification, is_default)
SELECT auth.uid(), 'Default Engineer', 'REG123', 'Qualified Electrician', true
WHERE NOT EXISTS (
    SELECT 1 FROM engineers WHERE user_id = auth.uid() AND is_default = true
);