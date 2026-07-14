import { createClient } from '@supabase/supabase-js';

// Supabase configuration
const supabaseUrl = 'https://khuzdeuwqdrjhxgzbgjr.supabase.co';
const supabaseServiceRoleKey = 'REDACTED_JWT';

const supabase = createClient(supabaseUrl, supabaseServiceRoleKey);

async function applyMigration() {
  console.log('Adding Electraform fields to certificates table...');

  try {
    // Test if we can query the certificates table
    const { data, error } = await supabase
      .from('certificates')
      .select('id')
      .limit(1);

    if (error) {
      console.error('Error accessing certificates table:', error);
      return;
    }

    console.log('Certificates table accessible.');
    console.log('\nPlease run the following SQL in the Supabase SQL Editor:');
    console.log('1. Go to https://supabase.com/dashboard/project/khuzdeuwqdrjhxgzbgjr/sql/new');
    console.log('2. Copy and paste the contents of supabase/migrations/20250127_add_electraform_fields.sql');
    console.log('3. Click "Run" to execute the migration');
    
  } catch (error) {
    console.error('Error:', error);
  }
}

applyMigration();