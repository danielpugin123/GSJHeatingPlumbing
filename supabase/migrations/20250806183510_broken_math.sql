/*
  # Fix contact form RLS policy

  1. Security Updates
    - Drop existing INSERT policy for contact_form_submissions
    - Create new INSERT policy that properly allows anonymous submissions
    - Ensure the policy allows public contact form submissions

  This fixes the RLS violation error when anonymous users try to submit contact forms.
*/

-- Drop the existing INSERT policy if it exists
DROP POLICY IF EXISTS "Allow anonymous contact form submissions" ON contact_form_submissions;

-- Create a new INSERT policy that allows anonymous users to submit contact forms
CREATE POLICY "Allow anonymous contact form submissions"
  ON contact_form_submissions
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Ensure RLS is enabled (should already be enabled)
ALTER TABLE contact_form_submissions ENABLE ROW LEVEL SECURITY;