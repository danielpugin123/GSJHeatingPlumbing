/*
  # Create testimonials table

  1. New Tables
    - `testimonials`
      - `id` (uuid, primary key)
      - `created_at` (timestamp)
      - `name` (text) - Customer name
      - `location` (text) - Customer location
      - `service` (text) - Service provided
      - `rating` (integer) - Star rating 1-5
      - `text` (text) - Testimonial content
      - `approved` (boolean) - Whether to show publicly

  2. Security
    - Enable RLS on `testimonials` table
    - Add policy for anonymous users to read approved testimonials
    - Add policy for authenticated users to manage all testimonials
*/

CREATE TABLE IF NOT EXISTS testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz DEFAULT now(),
  name text NOT NULL,
  location text NOT NULL,
  service text NOT NULL,
  rating integer NOT NULL CHECK (rating >= 1 AND rating <= 5),
  text text NOT NULL,
  approved boolean DEFAULT false
);

ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anonymous users can read approved testimonials"
  ON testimonials
  FOR SELECT
  TO anon
  USING (approved = true);

CREATE POLICY "Authenticated users can manage testimonials"
  ON testimonials
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Create index for better performance
CREATE INDEX IF NOT EXISTS idx_testimonials_approved ON testimonials (approved);
CREATE INDEX IF NOT EXISTS idx_testimonials_created_at ON testimonials (created_at DESC);