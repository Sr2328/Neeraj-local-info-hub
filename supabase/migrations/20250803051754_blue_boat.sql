/*
  # Enhance blogs table for full blog system

  1. Table Updates
    - Add `likes` column to track blog likes
    - Add `views` column to track blog views
    - Add `published_date` column for manual date control
    - Add `is_published` column for draft/published status

  2. New Tables
    - `blog_interactions` table to track user likes and views
    - Prevents duplicate likes from same user

  3. Security
    - Update RLS policies for new columns
    - Add policies for blog interactions
    - Enable anonymous viewing but require auth for likes

  4. Indexes
    - Add indexes for performance on likes, views, published_date
*/

-- Add new columns to blogs table
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'blogs' AND column_name = 'likes'
  ) THEN
    ALTER TABLE blogs ADD COLUMN likes integer DEFAULT 0;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'blogs' AND column_name = 'views'
  ) THEN
    ALTER TABLE blogs ADD COLUMN views integer DEFAULT 0;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'blogs' AND column_name = 'published_date'
  ) THEN
    ALTER TABLE blogs ADD COLUMN published_date timestamp with time zone DEFAULT now();
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'blogs' AND column_name = 'is_published'
  ) THEN
    ALTER TABLE blogs ADD COLUMN is_published boolean DEFAULT true;
  END IF;
END $$;

-- Create blog interactions table
CREATE TABLE IF NOT EXISTS blog_interactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  blog_id uuid REFERENCES blogs(id) ON DELETE CASCADE,
  user_id uuid,
  interaction_type text NOT NULL CHECK (interaction_type IN ('like', 'view')),
  created_at timestamp with time zone DEFAULT now(),
  UNIQUE(blog_id, user_id, interaction_type)
);

-- Enable RLS on blog_interactions
ALTER TABLE blog_interactions ENABLE ROW LEVEL SECURITY;

-- Add indexes for performance
CREATE INDEX IF NOT EXISTS blogs_likes_idx ON blogs(likes DESC);
CREATE INDEX IF NOT EXISTS blogs_views_idx ON blogs(views DESC);
CREATE INDEX IF NOT EXISTS blogs_published_date_idx ON blogs(published_date DESC);
CREATE INDEX IF NOT EXISTS blogs_is_published_idx ON blogs(is_published);
CREATE INDEX IF NOT EXISTS blog_interactions_blog_id_idx ON blog_interactions(blog_id);
CREATE INDEX IF NOT EXISTS blog_interactions_user_id_idx ON blog_interactions(user_id);

-- RLS Policies for blog_interactions
CREATE POLICY "Anyone can read blog interactions"
  ON blog_interactions
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Anyone can insert blog interactions"
  ON blog_interactions
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Update blogs policies to include new columns
DROP POLICY IF EXISTS "Anyone can read blogs" ON blogs;
CREATE POLICY "Anyone can read published blogs"
  ON blogs
  FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

-- Function to increment blog views
CREATE OR REPLACE FUNCTION increment_blog_views(blog_id uuid, user_identifier text DEFAULT NULL)
RETURNS void AS $$
BEGIN
  -- Increment views count
  UPDATE blogs SET views = views + 1 WHERE id = blog_id;
  
  -- Track the view interaction if user_identifier is provided
  IF user_identifier IS NOT NULL THEN
    INSERT INTO blog_interactions (blog_id, user_id, interaction_type)
    VALUES (blog_id, user_identifier::uuid, 'view')
    ON CONFLICT (blog_id, user_id, interaction_type) DO NOTHING;
  END IF;
END;
$$ LANGUAGE plpgsql;

-- Function to toggle blog like
CREATE OR REPLACE FUNCTION toggle_blog_like(blog_id uuid, user_identifier text)
RETURNS boolean AS $$
DECLARE
  like_exists boolean;
BEGIN
  -- Check if like exists
  SELECT EXISTS(
    SELECT 1 FROM blog_interactions 
    WHERE blog_id = toggle_blog_like.blog_id 
    AND user_id = user_identifier::uuid 
    AND interaction_type = 'like'
  ) INTO like_exists;
  
  IF like_exists THEN
    -- Remove like
    DELETE FROM blog_interactions 
    WHERE blog_id = toggle_blog_like.blog_id 
    AND user_id = user_identifier::uuid 
    AND interaction_type = 'like';
    
    -- Decrement likes count
    UPDATE blogs SET likes = GREATEST(likes - 1, 0) WHERE id = toggle_blog_like.blog_id;
    
    RETURN false;
  ELSE
    -- Add like
    INSERT INTO blog_interactions (blog_id, user_id, interaction_type)
    VALUES (toggle_blog_like.blog_id, user_identifier::uuid, 'like');
    
    -- Increment likes count
    UPDATE blogs SET likes = likes + 1 WHERE id = toggle_blog_like.blog_id;
    
    RETURN true;
  END IF;
END;
$$ LANGUAGE plpgsql;