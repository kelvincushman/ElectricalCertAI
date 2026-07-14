-- Diagnose 406 errors for companies and engineers tables

-- 1. Check if tables exist and their structure
SELECT 
    table_name,
    column_name,
    data_type,
    is_nullable,
    column_default
FROM information_schema.columns
WHERE table_schema = 'public' 
AND table_name IN ('companies', 'engineers')
ORDER BY table_name, ordinal_position;

-- 2. Check actual data in companies
SELECT id, name, is_default, user_id, created_at
FROM companies;

-- 3. Check actual data in engineers  
SELECT id, name, is_default, user_id, created_at
FROM engineers;

-- 4. Check if any companies have is_default = true
SELECT COUNT(*) as default_companies_count
FROM companies 
WHERE is_default = true;

-- 5. Check if any engineers have is_default = true
SELECT COUNT(*) as default_engineers_count
FROM engineers 
WHERE is_default = true;

-- 6. Set default company for current user if none exists
UPDATE companies 
SET is_default = true 
WHERE user_id = auth.uid() 
AND id = (
    SELECT id 
    FROM companies 
    WHERE user_id = auth.uid() 
    ORDER BY created_at 
    LIMIT 1
)
AND NOT EXISTS (
    SELECT 1 
    FROM companies 
    WHERE user_id = auth.uid() 
    AND is_default = true
);

-- 7. Set default engineer for current user if none exists
UPDATE engineers 
SET is_default = true 
WHERE user_id = auth.uid() 
AND id = (
    SELECT id 
    FROM engineers 
    WHERE user_id = auth.uid() 
    ORDER BY created_at 
    LIMIT 1
)
AND NOT EXISTS (
    SELECT 1 
    FROM engineers 
    WHERE user_id = auth.uid() 
    AND is_default = true
);

-- 8. Verify the updates
SELECT 'Companies with is_default=true' as check_type, COUNT(*) as count
FROM companies WHERE is_default = true AND user_id = auth.uid()
UNION ALL
SELECT 'Engineers with is_default=true', COUNT(*)
FROM engineers WHERE is_default = true AND user_id = auth.uid();