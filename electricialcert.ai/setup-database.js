import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config({ path: '.env.local' });

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY || process.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('Missing Supabase credentials in .env.local');
  console.error('Please ensure VITE_SUPABASE_URL and SUPABASE_SERVICE_KEY are set');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function runMigrations() {
  console.log('🚀 Starting database setup...\n');

  const migrationsDir = path.join(__dirname, 'supabase', 'migrations');
  
  try {
    // Create migrations directory if it doesn't exist
    if (!fs.existsSync(migrationsDir)) {
      console.log('Creating migrations directory...');
      fs.mkdirSync(migrationsDir, { recursive: true });
    }

    // Get all SQL files
    const sqlFiles = fs.readdirSync(migrationsDir)
      .filter(file => file.endsWith('.sql'))
      .sort();

    if (sqlFiles.length === 0) {
      console.log('No migration files found.');
      return;
    }

    for (const file of sqlFiles) {
      console.log(`Running migration: ${file}`);
      const sql = fs.readFileSync(path.join(migrationsDir, file), 'utf8');
      
      // Split by semicolons but ignore semicolons inside functions
      const statements = sql
        .split(/;(?=\s*(?:--|CREATE|ALTER|DROP|INSERT|UPDATE|DELETE|$))/i)
        .filter(stmt => stmt.trim());

      for (const statement of statements) {
        if (statement.trim()) {
          try {
            const { error } = await supabase.rpc('exec_sql', { 
              sql: statement.trim() + ';' 
            }).single();
            
            if (error) {
              // If exec_sql doesn't exist, try direct query
              console.log('Note: exec_sql function not found, please run the SQL manually in Supabase dashboard');
              console.log('SQL to run:', statement.trim() + ';');
            }
          } catch (err) {
            console.error(`Error executing statement: ${err.message}`);
          }
        }
      }
      console.log(`✅ ${file} completed\n`);
    }

    console.log('✨ Database setup completed!');
    console.log('\nNote: If you see errors above, you may need to run the SQL manually in your Supabase dashboard:');
    console.log('1. Go to https://app.supabase.com/project/YOUR_PROJECT/sql/new');
    console.log('2. Copy and paste the contents of each .sql file in the supabase/migrations folder');
    console.log('3. Run each migration in order');
    
  } catch (error) {
    console.error('Error during setup:', error);
    process.exit(1);
  }
}

// Also provide a simple check function
async function checkTables() {
  console.log('\n📊 Checking database tables...\n');
  
  try {
    // Check user_profiles table
    const { data: profiles, error: profilesError } = await supabase
      .from('user_profiles')
      .select('count');
    
    if (profilesError) {
      console.log('❌ user_profiles table: NOT FOUND');
    } else {
      console.log('✅ user_profiles table: EXISTS');
    }

    // Check certificates table
    const { data: certs, error: certsError } = await supabase
      .from('certificates')
      .select('count');
    
    if (certsError) {
      console.log('❌ certificates table: NOT FOUND');
    } else {
      console.log('✅ certificates table: EXISTS');
    }
    
  } catch (error) {
    console.error('Error checking tables:', error);
  }
}

// Run the setup
console.log('ElectricalCertAI Database Setup\n');
console.log('This script will help you set up the required database tables.\n');

runMigrations().then(() => {
  checkTables();
});