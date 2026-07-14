-- Create certificates table if it doesn't exist
CREATE TABLE IF NOT EXISTS certificates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    
    -- Certificate identification
    certificate_no TEXT NOT NULL,
    type TEXT NOT NULL, -- EICR, MW, EIC, etc.
    status TEXT DEFAULT 'draft', -- draft, completed, archived
    
    -- Client details
    client_name TEXT,
    client_address TEXT,
    client_phone TEXT,
    client_email TEXT,
    
    -- Installation details
    installation_address TEXT,
    installation_postcode TEXT,
    
    -- Inspector details
    inspector_name TEXT,
    inspector_registration TEXT,
    inspection_date DATE,
    
    -- Certificate data (JSON storage for flexibility)
    data JSONB DEFAULT '{}',
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    modified_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    completed_date TIMESTAMP WITH TIME ZONE,
    
    -- Additional fields
    company_id UUID REFERENCES companies(id),
    client_id UUID REFERENCES clients(id),
    installation_id UUID REFERENCES installations(id),
    
    CONSTRAINT certificate_no_unique UNIQUE (certificate_no)
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_certificates_user_id ON certificates(user_id);
CREATE INDEX IF NOT EXISTS idx_certificates_type ON certificates(type);
CREATE INDEX IF NOT EXISTS idx_certificates_status ON certificates(status);
CREATE INDEX IF NOT EXISTS idx_certificates_created_at ON certificates(created_at);

-- Enable RLS
ALTER TABLE certificates ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if any
DROP POLICY IF EXISTS "Users can view own certificates" ON certificates;
DROP POLICY IF EXISTS "Users can create own certificates" ON certificates;
DROP POLICY IF EXISTS "Users can update own certificates" ON certificates;
DROP POLICY IF EXISTS "Users can delete own certificates" ON certificates;

-- Create RLS policies
CREATE POLICY "Users can view own certificates" 
ON certificates FOR SELECT 
TO authenticated 
USING (user_id = auth.uid());

CREATE POLICY "Users can create own certificates" 
ON certificates FOR INSERT 
TO authenticated 
WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can update own certificates" 
ON certificates FOR UPDATE 
TO authenticated 
USING (user_id = auth.uid())
WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can delete own certificates" 
ON certificates FOR DELETE 
TO authenticated 
USING (user_id = auth.uid());