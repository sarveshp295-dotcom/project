/*
  # AI Farming Advisor Database Schema

  1. New Tables
    - `farming_queries`
      - `id` (uuid, primary key) - Unique identifier for each query
      - `crop` (text) - Type of crop (Wheat, Rice, Cotton, Sugarcane, Vegetables)
      - `language` (text) - Language selected (Hindi, Marathi, Kannada, English)
      - `question` (text) - Farmer's question
      - `answer` (text) - AI-generated advice
      - `created_at` (timestamptz) - Timestamp when query was created
  
  2. Security
    - Enable RLS on `farming_queries` table
    - Add policy for anyone to insert queries (public access)
    - Add policy for anyone to read queries (public access)
  
  3. Indexes
    - Index on created_at for efficient sorting by date
    - Index on crop for filtering by crop type

  Note: Public access is enabled as this is a community farming advisory tool.
  Farmers should be able to see all queries and learn from others' questions.
*/

CREATE TABLE IF NOT EXISTS farming_queries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  crop text NOT NULL,
  language text NOT NULL,
  question text NOT NULL,
  answer text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE farming_queries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert farming queries"
  ON farming_queries
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Anyone can read farming queries"
  ON farming_queries
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE INDEX IF NOT EXISTS idx_farming_queries_created_at 
  ON farming_queries(created_at DESC);

CREATE INDEX IF NOT EXISTS idx_farming_queries_crop 
  ON farming_queries(crop);