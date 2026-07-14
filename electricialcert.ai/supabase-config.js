// Supabase configuration for accessing your project
// This file sets up the necessary environment variables for the Supabase MCP server

// Your personal access token (PAT)
process.env.SUPABASE_ACCESS_TOKEN = 'YOUR_SUPABASE_ACCESS_TOKEN';

// Your project reference ID (from the URL)
const PROJECT_REF = 'khuzdeuwqdrjhxgzbgjr';

console.log('Supabase configuration set up with:');
console.log(`- Project Reference: ${PROJECT_REF}`);
console.log('- Personal Access Token: [configured]');
console.log('\nReady to execute Supabase commands.');

module.exports = {
  projectRef: PROJECT_REF
};
