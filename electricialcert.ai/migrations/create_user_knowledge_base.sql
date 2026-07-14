-- Create user-scoped knowledge base for RAG system
-- Each user has their own isolated knowledge base

-- Create the user knowledge base table
CREATE TABLE IF NOT EXISTS user_knowledge_base (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    
    -- Content and metadata
    content TEXT NOT NULL,
    metadata JSONB DEFAULT '{}',
    
    -- Vector embedding for similarity search (when using pgvector)
    -- Uncomment when pgvector extension is enabled:
    -- embedding vector(1536),
    
    -- Certificate context
    certificate_id UUID REFERENCES certificates(id) ON DELETE SET NULL,
    certificate_type VARCHAR(50),
    section VARCHAR(100),
    
    -- Source tracking
    source VARCHAR(50) CHECK (source IN ('voice', 'form', 'manual', 'import')),
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    -- Indexing
    CONSTRAINT unique_user_content UNIQUE(user_id, content, certificate_id)
);

-- Create indexes for better performance
CREATE INDEX idx_user_knowledge_user_id ON user_knowledge_base(user_id);
CREATE INDEX idx_user_knowledge_certificate_id ON user_knowledge_base(certificate_id);
CREATE INDEX idx_user_knowledge_created_at ON user_knowledge_base(created_at DESC);
CREATE INDEX idx_user_knowledge_metadata ON user_knowledge_base USING gin(metadata);

-- Enable RLS for user isolation
ALTER TABLE user_knowledge_base ENABLE ROW LEVEL SECURITY;

-- RLS Policies for user isolation
CREATE POLICY "Users can view own knowledge base" 
ON user_knowledge_base FOR SELECT 
TO authenticated 
USING (user_id = auth.uid());

CREATE POLICY "Users can insert own knowledge" 
ON user_knowledge_base FOR INSERT 
TO authenticated 
WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can update own knowledge" 
ON user_knowledge_base FOR UPDATE 
TO authenticated 
USING (user_id = auth.uid())
WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can delete own knowledge" 
ON user_knowledge_base FOR DELETE 
TO authenticated 
USING (user_id = auth.uid());

-- Create function to automatically update updated_at
CREATE OR REPLACE FUNCTION update_knowledge_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for updated_at
CREATE TRIGGER update_user_knowledge_updated_at
BEFORE UPDATE ON user_knowledge_base
FOR EACH ROW
EXECUTE FUNCTION update_knowledge_updated_at();

-- Create function to add knowledge with deduplication
CREATE OR REPLACE FUNCTION add_user_knowledge(
    p_user_id UUID,
    p_content TEXT,
    p_metadata JSONB DEFAULT '{}',
    p_certificate_id UUID DEFAULT NULL,
    p_source VARCHAR DEFAULT 'manual'
)
RETURNS UUID AS $$
DECLARE
    v_knowledge_id UUID;
BEGIN
    -- Check if similar content already exists for this user
    SELECT id INTO v_knowledge_id
    FROM user_knowledge_base
    WHERE user_id = p_user_id
    AND content = p_content
    AND (certificate_id = p_certificate_id OR (certificate_id IS NULL AND p_certificate_id IS NULL))
    LIMIT 1;
    
    IF v_knowledge_id IS NOT NULL THEN
        -- Update existing knowledge metadata
        UPDATE user_knowledge_base
        SET metadata = metadata || p_metadata,
            updated_at = NOW()
        WHERE id = v_knowledge_id;
        
        RETURN v_knowledge_id;
    ELSE
        -- Insert new knowledge
        INSERT INTO user_knowledge_base (
            user_id, content, metadata, certificate_id, source
        ) VALUES (
            p_user_id, p_content, p_metadata, p_certificate_id, p_source
        ) RETURNING id INTO v_knowledge_id;
        
        RETURN v_knowledge_id;
    END IF;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create function to search user knowledge
CREATE OR REPLACE FUNCTION search_user_knowledge(
    p_user_id UUID,
    p_query TEXT,
    p_limit INTEGER DEFAULT 10
)
RETURNS TABLE (
    id UUID,
    content TEXT,
    metadata JSONB,
    certificate_id UUID,
    relevance REAL
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        k.id,
        k.content,
        k.metadata,
        k.certificate_id,
        -- Simple text similarity for now (can be replaced with vector similarity)
        similarity(k.content, p_query) AS relevance
    FROM user_knowledge_base k
    WHERE k.user_id = p_user_id
    AND (
        k.content ILIKE '%' || p_query || '%'
        OR k.metadata::text ILIKE '%' || p_query || '%'
    )
    ORDER BY similarity(k.content, p_query) DESC
    LIMIT p_limit;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Enable pg_trgm extension for text similarity search
CREATE EXTENSION IF NOT EXISTS pg_trgm;

-- Create GIN index for faster text search
CREATE INDEX idx_user_knowledge_content_gin ON user_knowledge_base 
USING gin(content gin_trgm_ops);

-- Insert sample knowledge for testing (optional)
-- This would be done automatically as users interact with the system
/*
INSERT INTO user_knowledge_base (user_id, content, metadata, source)
SELECT 
    auth.uid(),
    'Maximum Zs for 32A Type B MCB is 1.37 ohms per BS7671',
    '{"regulation": "BS7671", "section": "411.4.5", "type": "max_zs"}'::jsonb,
    'manual'
WHERE auth.uid() IS NOT NULL
ON CONFLICT DO NOTHING;
*/

-- Grant necessary permissions
GRANT ALL ON user_knowledge_base TO authenticated;
GRANT EXECUTE ON FUNCTION add_user_knowledge TO authenticated;
GRANT EXECUTE ON FUNCTION search_user_knowledge TO authenticated;