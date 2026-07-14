-- Test if tables exist and check their structure
SELECT table_name, column_name, data_type 
FROM information_schema.columns
WHERE table_schema = 'public' 
AND table_name IN ('companies', 'engineers', 'clients', 'installations')
ORDER BY table_name, ordinal_position;

-- Test simple queries
SELECT * FROM companies LIMIT 1;
SELECT * FROM engineers LIMIT 1;

-- Check if is_default column exists
SELECT column_name, data_type 
FROM information_schema.columns
WHERE table_schema = 'public' 
AND table_name = 'companies'
AND column_name = 'is_default';

-- Try to select with boolean filter
SELECT * FROM companies WHERE is_default = true;

-- Check current user
SELECT auth.uid();