#!/bin/bash

# Script to create user_profiles table in Supabase

echo "Creating user_profiles table..."
echo "Please run the following SQL in your Supabase SQL editor:"
echo ""
cat supabase/create-user-profiles.sql
echo ""
echo "To run this:"
echo "1. Go to https://supabase.com/dashboard/project/khuzdeuwqdrjhxgzbgjr/editor"
echo "2. Copy and paste the SQL above"
echo "3. Click 'Run' to execute"
echo ""
echo "This will create:"
echo "- user_profiles table"
echo "- Row Level Security policies"
echo "- Automatic trigger to create profile on signup"