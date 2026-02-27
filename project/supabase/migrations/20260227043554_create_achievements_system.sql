/*
  # NBA Criterion 4 Student Achievement System

  1. New Tables
    - `achievements`
      - `id` (uuid, primary key)
      - `student_name` (text) - Name of the student
      - `roll_number` (text) - Student roll number
      - `academic_year` (text) - Academic year of achievement
      - `event_category` (text) - Type of event (Hackathon, Workshop, etc.)
      - `event_name` (text) - Name of the event
      - `achievement_level` (text) - Level achieved (Winner, Runner-up, Participant)
      - `certificate_url` (text) - URL to uploaded certificate image
      - `created_at` (timestamptz) - Submission timestamp
      - `updated_at` (timestamptz) - Last update timestamp

  2. Storage
    - Create `certificates` bucket for storing certificate images

  3. Security
    - Enable RLS on `achievements` table
    - Add policy for public insert (students can submit)
    - Add policy for public read (admin can view all)
*/

CREATE TABLE IF NOT EXISTS achievements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_name text NOT NULL,
  roll_number text NOT NULL,
  academic_year text NOT NULL,
  event_category text NOT NULL,
  event_name text NOT NULL,
  achievement_level text NOT NULL,
  certificate_url text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE achievements ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public to insert achievements"
  ON achievements
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow public to read achievements"
  ON achievements
  FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow public to update achievements"
  ON achievements
  FOR UPDATE
  TO anon
  USING (true)
  WITH CHECK (true);

CREATE INDEX IF NOT EXISTS idx_achievements_academic_year ON achievements(academic_year);
CREATE INDEX IF NOT EXISTS idx_achievements_event_category ON achievements(event_category);
CREATE INDEX IF NOT EXISTS idx_achievements_created_at ON achievements(created_at DESC);

INSERT INTO storage.buckets (id, name, public) 
VALUES ('certificates', 'certificates', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Allow public to upload certificates"
  ON storage.objects
  FOR INSERT
  TO anon
  WITH CHECK (bucket_id = 'certificates');

CREATE POLICY "Allow public to read certificates"
  ON storage.objects
  FOR SELECT
  TO anon
  USING (bucket_id = 'certificates');

CREATE POLICY "Allow public to update certificates"
  ON storage.objects
  FOR UPDATE
  TO anon
  USING (bucket_id = 'certificates')
  WITH CHECK (bucket_id = 'certificates');

CREATE POLICY "Allow public to delete certificates"
  ON storage.objects
  FOR DELETE
  TO anon
  USING (bucket_id = 'certificates');