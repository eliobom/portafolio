-- Create RPC function to bypass RLS for profile updates
CREATE OR REPLACE FUNCTION update_profile(
  profile_id UUID,
  profile_name TEXT DEFAULT NULL,
  profile_title TEXT DEFAULT NULL,
  profile_description TEXT DEFAULT NULL,
  profile_image_url_param TEXT DEFAULT NULL
)
RETURNS TABLE (
  id UUID,
  user_id UUID,
  name TEXT,
  title TEXT,
  description TEXT,
  profile_image_url TEXT,
  created_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  UPDATE profiles 
  SET 
    name = COALESCE(profile_name, name),
    title = COALESCE(profile_title, title),
    description = COALESCE(profile_description, description),
    profile_image_url = COALESCE(profile_image_url_param, profile_image_url),
    updated_at = NOW()
  WHERE id = profile_id
  RETURNING *;
END;
$$;
