/*
  # Create contact form submissions table

  1. New Tables
    - `contact_form_submissions`
      - `id` (uuid, primary key)
      - `full_name` (text, required)
      - `email_address` (text, required)
      - `phone_number` (text, required)
      - `service_required` (text, required)
      - `property_address` (text, optional)
      - `message` (text, required)
      - `created_at` (timestamp)
      - `status` (text, default 'new')

  2. Security
    - Enable RLS on `contact_form_submissions` table
    - Add policy for anonymous users to insert submissions
    - Add policy for authenticated users to read all submissions
    - Add policy for authenticated users to update submission status

  3. Features
    - Auto-generated UUID primary key
    - Automatic timestamp on creation
    - Status field for tracking lead progress
    - All necessary fields for contact form data
*/

-- Create the contact form submissions table
CREATE TABLE IF NOT EXISTS contact_form_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz DEFAULT now(),
  full_name text NOT NULL,
  email_address text NOT NULL,
  phone_number text NOT NULL,
  service_required text NOT NULL,
  property_address text,
  message text NOT NULL,
  status text DEFAULT 'new'
);

-- Enable Row Level Security
ALTER TABLE contact_form_submissions ENABLE ROW LEVEL SECURITY;

-- Policy: Allow anonymous users to submit contact forms
CREATE POLICY "Allow anonymous contact form submissions"
  ON contact_form_submissions
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Policy: Allow authenticated users to read all submissions (for admin)
CREATE POLICY "Allow authenticated users to read submissions"
  ON contact_form_submissions
  FOR SELECT
  TO authenticated
  USING (true);

-- Policy: Allow authenticated users to update submission status
CREATE POLICY "Allow authenticated users to update submissions"
  ON contact_form_submissions
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Add constraint to ensure valid status values
ALTER TABLE contact_form_submissions 
ADD CONSTRAINT valid_status 
CHECK (status IN ('new', 'contacted', 'quoted', 'completed', 'archived'));

-- Create index for better performance on common queries
CREATE INDEX IF NOT EXISTS idx_contact_submissions_created_at 
ON contact_form_submissions(created_at DESC);

CREATE INDEX IF NOT EXISTS idx_contact_submissions_status 
ON contact_form_submissions(status);