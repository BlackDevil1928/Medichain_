-- Fix RLS Policy for Analytics Table
-- Run this in your Supabase SQL Editor

-- Drop existing policy if it exists
DROP POLICY IF EXISTS "Allow all inserts to analytics" ON analytics;

-- Recreate the policy to allow all inserts
CREATE POLICY "Allow all inserts to analytics" ON analytics
  FOR INSERT WITH CHECK (true);

-- Also add read and update policies for completeness
DROP POLICY IF EXISTS "Allow public read access to analytics" ON analytics;
CREATE POLICY "Allow public read access to analytics" ON analytics
  FOR SELECT USING (true);

DROP POLICY IF EXISTS "Allow all updates to analytics" ON analytics;
CREATE POLICY "Allow all updates to analytics" ON analytics
  FOR UPDATE USING (true);

-- Verify policies are created
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual
FROM pg_policies
WHERE tablename = 'analytics';
