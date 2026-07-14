# Supabase MCP Setup Guide

## What is Supabase MCP?

The Supabase MCP (Model Context Protocol) allows Claude to directly interact with your Supabase database, making it easier to:
- Query and update data
- Manage database schema
- Execute SQL queries
- Handle authentication and RLS policies

## Setup Instructions

### 1. Get Your Service Role Key

1. Go to your Supabase Dashboard
2. Navigate to Settings → API
3. Find the "service_role" key (keep this secret!)
4. Copy the key

### 2. Update the MCP Configuration

Edit `.mcp/config.json` and replace `YOUR_SERVICE_ROLE_KEY_HERE` with your actual service role key.

**⚠️ IMPORTANT**: Never commit the service role key to git! Add `.mcp/` to your `.gitignore`:

```bash
echo ".mcp/" >> .gitignore
```

### 3. Install MCP Dependencies

```bash
npm install -g @modelcontextprotocol/cli
```

### 4. Start Using Supabase MCP

Once configured, Claude Desktop will have direct access to:

- **Database Operations**:
  - `supabase_query`: Execute SQL queries
  - `supabase_select`: Select data from tables
  - `supabase_insert`: Insert data
  - `supabase_update`: Update records
  - `supabase_delete`: Delete records

- **Schema Management**:
  - `supabase_list_tables`: List all tables
  - `supabase_table_schema`: Get table structure

- **RLS Management**:
  - `supabase_rls_policies`: View RLS policies
  - `supabase_rls_create`: Create new policies

## Example Usage

Once set up, you can ask Claude to:

- "Show me all users in the database"
- "Update the credit balance for user X"
- "Create a new table for storing templates"
- "Show me the schema for the certificates table"
- "Fix the RLS policies for the companies table"

## Security Notes

1. **Service Role Key**: This key bypasses RLS, so keep it secure
2. **Local Only**: Only use this in Claude Desktop, not in production
3. **Git Ignore**: Always exclude `.mcp/` from version control

## Alternative: Using Anon Key

If you prefer not to use the service role key, you can use the anon key instead:

```json
{
  "mcpServers": {
    "supabase": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-supabase"
      ],
      "env": {
        "SUPABASE_URL": "https://khuzdeuwqdrjhxgzbgjr.supabase.co",
        "SUPABASE_ANON_KEY": "YOUR_ANON_KEY_HERE"
      }
    }
  }
}
```

Note: With anon key, operations will respect RLS policies.

## Troubleshooting

If MCP isn't working:

1. Check Claude Desktop settings
2. Ensure the config file is in the correct location
3. Verify your Supabase URL and key are correct
4. Check Claude Desktop logs for errors

## Benefits for Your Project

With Supabase MCP, you can:

1. **Debug Issues Faster**: Directly query the database to see what's happening
2. **Fix Data Problems**: Update records without writing SQL manually
3. **Schema Management**: Create/modify tables on the fly
4. **Test Queries**: Test SQL before implementing in code
5. **Monitor Credit System**: Check user balances and transactions directly

This makes development much faster as Claude can directly see and interact with your database!