/*
  # Create contact info management table

  1. New Tables
    - `contact_info`
      - `id` (uuid, primary key)
      - `phone` (text) - Business phone number
      - `email` (text) - Business email address
      - `address` (text) - Business address
      - `working_hours` (jsonb) - Working hours for each day
      - `emergency_services_available` (boolean) - 24/7 emergency availability
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Security
    - Enable RLS on `contact_info` table
    - Add policy for authenticated users to read and update contact info
    - Add policy for anonymous users to read contact info (for website display)
*/

CREATE TABLE IF NOT EXISTS contact_info (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  phone text NOT NULL DEFAULT '+44 771 234 5678',
  email text NOT NULL DEFAULT 'info@gsjplumbing.co.uk',
  address text NOT NULL DEFAULT 'Greater London, UK',
  working_hours jsonb DEFAULT '{
    "monday": "8:00 AM - 6:00 PM",
    "tuesday": "8:00 AM - 6:00 PM", 
    "wednesday": "8:00 AM - 6:00 PM",
    "thursday": "8:00 AM - 6:00 PM",
    "friday": "8:00 AM - 6:00 PM",
    "saturday": "9:00 AM - 4:00 PM",
    "sunday": "Emergency calls only"
  }'::jsonb,
  emergency_services_available boolean DEFAULT true
);

-- Enable RLS
ALTER TABLE contact_info ENABLE ROW LEVEL SECURITY;

-- Policy for authenticated users (admins) to read and update
CREATE POLICY "Authenticated users can manage contact info"
  ON contact_info
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Policy for anonymous users to read contact info (for website display)
CREATE POLICY "Anonymous users can read contact info"
  ON contact_info
  FOR SELECT
  TO anon
  USING (true);

-- Insert default contact info
INSERT INTO contact_info (phone, email, address) 
VALUES ('+44 771 234 5678', 'info@gsjplumbing.co.uk', 'Greater London, UK')
ON CONFLICT DO NOTHING;

-- Function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger to automatically update updated_at
CREATE TRIGGER update_contact_info_updated_at 
    BEFORE UPDATE ON contact_info 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();