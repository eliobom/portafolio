-- Fix RLS policies completely - disable RLS temporarily for debugging
ALTER TABLE profiles DISABLE ROW LEVEL SECURITY;
ALTER TABLE skills DISABLE ROW LEVEL SECURITY;
ALTER TABLE projects DISABLE ROW LEVEL SECURITY;
ALTER TABLE contact_info DISABLE ROW LEVEL SECURITY;

-- Test if updates work without RLS
-- After testing, re-enable with proper policies
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_info ENABLE ROW LEVEL SECURITY;

-- Create simple policies that allow all authenticated users
DROP POLICY IF EXISTS "Authenticated users can view profiles" ON profiles;
DROP POLICY IF EXISTS "Authenticated users can insert profiles" ON profiles;
DROP POLICY IF EXISTS "Authenticated users can update profiles" ON profiles;
DROP POLICY IF EXISTS "Authenticated users can delete profiles" ON profiles;

CREATE POLICY "Allow all operations for authenticated users" ON profiles
  FOR ALL USING (auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Authenticated users can view skills" ON skills;
DROP POLICY IF EXISTS "Authenticated users can insert skills" ON skills;
DROP POLICY IF EXISTS "Authenticated users can update skills" ON skills;
DROP POLICY IF EXISTS "Authenticated users can delete skills" ON skills;

CREATE POLICY "Allow all operations for authenticated users" ON skills
  FOR ALL USING (auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Authenticated users can view projects" ON projects;
DROP POLICY IF EXISTS "Authenticated users can insert projects" ON projects;
DROP POLICY IF EXISTS "Authenticated users can update projects" ON projects;
DROP POLICY IF EXISTS "Authenticated users can delete projects" ON projects;

CREATE POLICY "Allow all operations for authenticated users" ON projects
  FOR ALL USING (auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Authenticated users can view contact_info" ON contact_info;
DROP POLICY IF EXISTS "Authenticated users can insert contact_info" ON contact_info;
DROP POLICY IF EXISTS "Authenticated users can update contact_info" ON contact_info;
DROP POLICY IF EXISTS "Authenticated users can delete contact_info" ON contact_info;

CREATE POLICY "Allow all operations for authenticated users" ON contact_info
  FOR ALL USING (auth.role() = 'authenticated');
