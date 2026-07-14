-- Add missing status column to certificates table if it doesn't exist
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns 
                   WHERE table_schema = 'public' 
                   AND table_name = 'certificates' 
                   AND column_name = 'status') THEN
        ALTER TABLE public.certificates 
        ADD COLUMN status TEXT DEFAULT 'draft' 
        CHECK (status IN ('draft', 'completed', 'review'));
    END IF;
END $$;

-- Add missing columns that might be needed
DO $$ 
BEGIN
    -- Add certificate_no if missing
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns 
                   WHERE table_schema = 'public' 
                   AND table_name = 'certificates' 
                   AND column_name = 'certificate_no') THEN
        ALTER TABLE public.certificates 
        ADD COLUMN certificate_no TEXT DEFAULT '';
        
        -- Generate certificate numbers for existing records
        UPDATE public.certificates 
        SET certificate_no = 'CERT-' || SUBSTR(id::TEXT, 1, 8)
        WHERE certificate_no = '';
        
        -- Make it NOT NULL after populating
        ALTER TABLE public.certificates 
        ALTER COLUMN certificate_no SET NOT NULL;
    END IF;
    
    -- Add type column if missing
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns 
                   WHERE table_schema = 'public' 
                   AND table_name = 'certificates' 
                   AND column_name = 'type') THEN
        ALTER TABLE public.certificates 
        ADD COLUMN type TEXT DEFAULT 'EICR';
        
        -- Make it NOT NULL after setting default
        ALTER TABLE public.certificates 
        ALTER COLUMN type SET NOT NULL;
    END IF;
    
    -- Add client_name if missing
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns 
                   WHERE table_schema = 'public' 
                   AND table_name = 'certificates' 
                   AND column_name = 'client_name') THEN
        ALTER TABLE public.certificates 
        ADD COLUMN client_name TEXT DEFAULT '';
        
        -- Make it NOT NULL after setting default
        ALTER TABLE public.certificates 
        ALTER COLUMN client_name SET NOT NULL;
    END IF;
    
    -- Add address if missing
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns 
                   WHERE table_schema = 'public' 
                   AND table_name = 'certificates' 
                   AND column_name = 'address') THEN
        ALTER TABLE public.certificates 
        ADD COLUMN address TEXT DEFAULT '';
        
        -- Make it NOT NULL after setting default
        ALTER TABLE public.certificates 
        ALTER COLUMN address SET NOT NULL;
    END IF;
END $$;

-- Success message
DO $$
BEGIN
  RAISE NOTICE 'Missing columns have been added successfully!';
END $$;