-- Check if table exists and drop it if needed
DROP TABLE IF EXISTS certificates CASCADE;

-- Create certificates table with correct structure
CREATE TABLE certificates (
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
    company_id UUID,
    client_id UUID,
    installation_id UUID,
    
    CONSTRAINT certificate_no_unique UNIQUE (certificate_no)
);

-- Create indexes
CREATE INDEX idx_certificates_user_id ON certificates(user_id);
CREATE INDEX idx_certificates_type ON certificates(type);
CREATE INDEX idx_certificates_status ON certificates(status);
CREATE INDEX idx_certificates_created_at ON certificates(created_at);

-- Enable RLS
ALTER TABLE certificates ENABLE ROW LEVEL SECURITY;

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