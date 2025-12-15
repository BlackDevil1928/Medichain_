-- MediChain Supabase Database Schema
-- Run this in your Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Batches table
CREATE TABLE IF NOT EXISTS batches (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  batch_id TEXT UNIQUE NOT NULL,
  manufacturer_address TEXT NOT NULL,
  medicine_name TEXT NOT NULL,
  dosage TEXT NOT NULL,
  quantity INTEGER NOT NULL,
  manufacturing_date TIMESTAMPTZ NOT NULL,
  expiry_date TIMESTAMPTZ NOT NULL,
  status TEXT NOT NULL DEFAULT 'CREATED',
  trust_score INTEGER DEFAULT 100,
  keplo_hash TEXT,
  metadata_hash TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Transfers table
CREATE TABLE IF NOT EXISTS transfers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  batch_id TEXT NOT NULL REFERENCES batches(batch_id) ON DELETE CASCADE,
  from_address TEXT NOT NULL,
  to_address TEXT NOT NULL,
  from_role TEXT NOT NULL,
  to_role TEXT NOT NULL,
  location TEXT,
  transaction_hash TEXT,
  timestamp TIMESTAMPTZ DEFAULT NOW()
);

-- Scans table
CREATE TABLE IF NOT EXISTS scans (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  batch_id TEXT NOT NULL REFERENCES batches(batch_id) ON DELETE CASCADE,
  scanner_address TEXT,
  timestamp TIMESTAMPTZ DEFAULT NOW(),
  geo_hash TEXT,
  ip_address TEXT,
  qr_nonce TEXT,
  is_valid BOOLEAN DEFAULT TRUE,
  scan_location TEXT
);

-- Analytics table
CREATE TABLE IF NOT EXISTS analytics (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  event_type TEXT NOT NULL,
  batch_id TEXT,
  manufacturer_address TEXT,
  details JSONB,
  severity TEXT DEFAULT 'INFO',
  timestamp TIMESTAMPTZ DEFAULT NOW()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_batches_manufacturer ON batches(manufacturer_address);
CREATE INDEX IF NOT EXISTS idx_batches_status ON batches(status);
CREATE INDEX IF NOT EXISTS idx_batches_trust_score ON batches(trust_score);
CREATE INDEX IF NOT EXISTS idx_transfers_batch_id ON transfers(batch_id);
CREATE INDEX IF NOT EXISTS idx_scans_batch_id ON scans(batch_id);
CREATE INDEX IF NOT EXISTS idx_analytics_event_type ON analytics(event_type);
CREATE INDEX IF NOT EXISTS idx_analytics_batch_id ON analytics(batch_id);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Add trigger to batches table
CREATE TRIGGER update_batches_updated_at BEFORE UPDATE ON batches
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Row Level Security (RLS) Policies
ALTER TABLE batches ENABLE ROW LEVEL SECURITY;
ALTER TABLE transfers ENABLE ROW LEVEL SECURITY;
ALTER TABLE scans ENABLE ROW LEVEL SECURITY;
ALTER TABLE analytics ENABLE ROW LEVEL SECURITY;

-- Allow public read access for verification
CREATE POLICY "Allow public read access to batches" ON batches
  FOR SELECT USING (true);

CREATE POLICY "Allow public read access to transfers" ON transfers
  FOR SELECT USING (true);

CREATE POLICY "Allow public read access to scans" ON scans
  FOR SELECT USING (true);

-- Allow ALL inserts (for demo mode and API)
CREATE POLICY "Allow all inserts to batches" ON batches
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow all inserts to transfers" ON transfers
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow all inserts to scans" ON scans
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow all inserts to analytics" ON analytics
  FOR INSERT WITH CHECK (true);

-- Allow updates to batches
CREATE POLICY "Allow all updates to batches" ON batches
  FOR UPDATE USING (true);
