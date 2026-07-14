// Script to run the Supabase setup SQL using the MCP server
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Configuration
const PROJECT_REF = 'khuzdeuwqdrjhxgzbgjr'; // From your Supabase URL
const PAT = 'YOUR_SUPABASE_ACCESS_TOKEN'; // Your personal access token
const SQL_FILE_PATH = path.join(__dirname, 'supabase', 'setup-all-tables.sql');

// Read the SQL file
console.log(`Reading SQL file from: ${SQL_FILE_PATH}`);
const sqlContent = fs.readFileSync(SQL_FILE_PATH, 'utf8');

console.log('Starting Supabase MCP server to execute SQL...');

// Set up the environment for the MCP server
process.env.SUPABASE_ACCESS_TOKEN = PAT;

// Execute the SQL using the Supabase MCP server
try {
  // Start the MCP server and execute the SQL
  const command = `npx -y @supabase/mcp-server-supabase@latest --project-ref=${PROJECT_REF} execute_sql '${sqlContent.replace(/'/g, "''")}'`;
  
  console.log('Executing SQL script...');
  const output = execSync(command, { stdio: 'inherit' });
  
  console.log('SQL script executed successfully!');
} catch (error) {
  console.error('Error executing SQL script:', error);
  process.exit(1);
}
