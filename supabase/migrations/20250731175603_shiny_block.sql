/*
  # Financial Express News Portal Database Schema

  1. New Tables
    - `blogs`
      - `id` (uuid, primary key)
      - `title` (text, required)
      - `slug` (text, unique, required)
      - `description` (text)
      - `content` (text)
      - `image_url` (text)
      - `category` (text, default 'general')
      - `author` (text, required)
      - `created_at` (timestamp)
    
    - `videos`
      - `id` (uuid, primary key)
      - `title` (text, required)
      - `youtube_link` (text, required)
      - `thumbnail` (text)
      - `category` (text, default 'general')
      - `created_at` (timestamp)
    
    - `tools`
      - `id` (uuid, primary key)
      - `title` (text, required)
      - `url` (text, required)
      - `description` (text)
      - `category` (text, default 'general')
      - `icon` (text)
      - `created_at` (timestamp)
    
    - `schemes`
      - `id` (uuid, primary key)
      - `title` (text, required)
      - `description` (text)
      - `target_audience` (text)
      - `document_link` (text)
      - `category` (text, default 'general')
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated users to read/write their own data
    - Add policies for public read access
*/

-- Create blogs table
CREATE TABLE IF NOT EXISTS blogs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text,
  content text,
  image_url text,
  category text DEFAULT 'general',
  author text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create videos table
CREATE TABLE IF NOT EXISTS videos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  youtube_link text NOT NULL,
  thumbnail text,
  category text DEFAULT 'general',
  created_at timestamptz DEFAULT now()
);

-- Create tools table
CREATE TABLE IF NOT EXISTS tools (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  url text NOT NULL,
  description text,
  category text DEFAULT 'general',
  icon text,
  created_at timestamptz DEFAULT now()
);

-- Create schemes table
CREATE TABLE IF NOT EXISTS schemes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  target_audience text,
  document_link text,
  category text DEFAULT 'general',
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE blogs ENABLE ROW LEVEL SECURITY;
ALTER TABLE videos ENABLE ROW LEVEL SECURITY;
ALTER TABLE tools ENABLE ROW LEVEL SECURITY;
ALTER TABLE schemes ENABLE ROW LEVEL SECURITY;

-- Create policies for blogs
CREATE POLICY "Anyone can read blogs"
  ON blogs
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert blogs"
  ON blogs
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update blogs"
  ON blogs
  FOR UPDATE
  TO authenticated
  USING (true);

-- Create policies for videos
CREATE POLICY "Anyone can read videos"
  ON videos
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert videos"
  ON videos
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update videos"
  ON videos
  FOR UPDATE
  TO authenticated
  USING (true);

-- Create policies for tools
CREATE POLICY "Anyone can read tools"
  ON tools
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert tools"
  ON tools
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update tools"
  ON tools
  FOR UPDATE
  TO authenticated
  USING (true);

-- Create policies for schemes
CREATE POLICY "Anyone can read schemes"
  ON schemes
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert schemes"
  ON schemes
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update schemes"
  ON schemes
  FOR UPDATE
  TO authenticated
  USING (true);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS blogs_category_idx ON blogs(category);
CREATE INDEX IF NOT EXISTS blogs_created_at_idx ON blogs(created_at DESC);
CREATE INDEX IF NOT EXISTS videos_category_idx ON videos(category);
CREATE INDEX IF NOT EXISTS videos_created_at_idx ON videos(created_at DESC);
CREATE INDEX IF NOT EXISTS tools_category_idx ON tools(category);
CREATE INDEX IF NOT EXISTS tools_created_at_idx ON tools(created_at DESC);
CREATE INDEX IF NOT EXISTS schemes_category_idx ON schemes(category);
CREATE INDEX IF NOT EXISTS schemes_created_at_idx ON schemes(created_at DESC);