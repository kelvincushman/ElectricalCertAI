-- Fix certificates table to match what the application expects
-- This script checks current structure and adds missing columns

-- First, let's see what columns currently exist
DO $$
DECLARE
    column_exists boolean;
BEGIN
    -- Check and add status column
    SELECT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_schema = 'public' 
        AND table_name = 'certificates' 
        AND column_name = 'status'
    ) INTO column_exists;
    
    IF NOT column_exists THEN
        ALTER TABLE public.certificates ADD COLUMN status TEXT DEFAULT 'draft';
        ALTER TABLE public.certificates ADD CONSTRAINT certificates_status_check 
            CHECK (status IN ('draft', 'completed', 'review'));
        RAISE NOTICE 'Added status column';
    END IF;

    -- Check and add certificate_no column
    SELECT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_schema = 'public' 
        AND table_name = 'certificates' 
        AND column_name = 'certificate_no'
    ) INTO column_exists;
    
    IF NOT column_exists THEN
        ALTER TABLE public.certificates ADD COLUMN certificate_no TEXT;
        UPDATE public.certificates SET certificate_no = 'CERT-' || LEFT(id::TEXT, 8) WHERE certificate_no IS NULL;
        ALTER TABLE public.certificates ALTER COLUMN certificate_no SET NOT NULL;
        RAISE NOTICE 'Added certificate_no column';
    END IF;

    -- Check and add type column
    SELECT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_schema = 'public' 
        AND table_name = 'certificates' 
        AND column_name = 'type'
    ) INTO column_exists;
    
    IF NOT column_exists THEN
        ALTER TABLE public.certificates ADD COLUMN type TEXT DEFAULT 'EICR' NOT NULL;
        RAISE NOTICE 'Added type column';
    END IF;

    -- Check and add client_name column
    SELECT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_schema = 'public' 
        AND table_name = 'certificates' 
        AND column_name = 'client_name'
    ) INTO column_exists;
    
    IF NOT column_exists THEN
        ALTER TABLE public.certificates ADD COLUMN client_name TEXT DEFAULT '' NOT NULL;
        RAISE NOTICE 'Added client_name column';
    END IF;

    -- Check and add address column
    SELECT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_schema = 'public' 
        AND table_name = 'certificates' 
        AND column_name = 'address'
    ) INTO column_exists;
    
    IF NOT column_exists THEN
        ALTER TABLE public.certificates ADD COLUMN address TEXT DEFAULT '' NOT NULL;
        RAISE NOTICE 'Added address column';
    END IF;

    -- Check and add modified_date column if it doesn't exist
    SELECT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_schema = 'public' 
        AND table_name = 'certificates' 
        AND column_name = 'modified_date'
    ) INTO column_exists;
    
    IF NOT column_exists THEN
        ALTER TABLE public.certificates ADD COLUMN modified_date TIMESTAMP WITH TIME ZONE DEFAULT NOW();
        RAISE NOTICE 'Added modified_date column';
    END IF;

END $$;

-- Show the final table structure
SELECT 
    column_name, 
    data_type, 
    is_nullable,
    column_default
FROM information_schema.columns
WHERE table_schema = 'public' 
AND table_name = 'certificates'
ORDER BY ordinal_position;