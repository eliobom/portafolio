/*
  # Professional Portfolio Database Schema

  1. New Tables
    - `profiles` - Store user profile information
      - `id` (uuid, primary key)
      - `name` (text)
      - `title` (text) 
      - `description` (text)
      - `profile_image_url` (text)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
    
    - `skills` - Store technical skills and levels
      - `id` (uuid, primary key)
      - `profile_id` (uuid, foreign key)
      - `name` (text)
      - `level` (text) - Basic, Intermediate, Advanced
      - `category` (text)
      - `created_at` (timestamp)
    
    - `projects` - Store portfolio projects
      - `id` (uuid, primary key)
      - `profile_id` (uuid, foreign key)
      - `title` (text)
      - `description` (text)
      - `technologies` (text array)
      - `link` (text)
      - `image_url` (text)
      - `featured` (boolean)
      - `created_at` (timestamp)
    
    - `contact_info` - Store contact information
      - `id` (uuid, primary key)
      - `profile_id` (uuid, foreign key)
      - `whatsapp` (text)
      - `email` (text)
      - `facebook` (text)
      - `linkedin` (text)
      - `github` (text)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated users to manage their own data
*/

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users DEFAULT auth.uid(),
  name text,
  title text,
  description text,
  profile_image_url text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create skills table
CREATE TABLE IF NOT EXISTS skills (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  name text NOT NULL,
  level text NOT NULL CHECK (level IN ('Básico', 'Intermedio', 'Avanzado')),
  category text,
  created_at timestamptz DEFAULT now()
);

-- Create projects table
CREATE TABLE IF NOT EXISTS projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  title text NOT NULL,
  description text,
  technologies text[] DEFAULT '{}',
  link text,
  image_url text,
  featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create contact_info table
CREATE TABLE IF NOT EXISTS contact_info (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  whatsapp text,
  email text,
  facebook text,
  linkedin text,
  github text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_info ENABLE ROW LEVEL SECURITY;

-- RLS Policies for profiles
CREATE POLICY "Users can view all profiles"
  ON profiles
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Users can manage own profile"
  ON profiles
  FOR ALL
  TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

-- RLS Policies for skills
CREATE POLICY "Skills are viewable by everyone"
  ON skills
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Users can manage skills for own profile"
  ON skills
  FOR ALL
  TO authenticated
  USING (profile_id IN (SELECT id FROM profiles WHERE user_id = auth.uid()))
  WITH CHECK (profile_id IN (SELECT id FROM profiles WHERE user_id = auth.uid()));

-- RLS Policies for projects
CREATE POLICY "Projects are viewable by everyone"
  ON projects
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Users can manage projects for own profile"
  ON projects
  FOR ALL
  TO authenticated
  USING (profile_id IN (SELECT id FROM profiles WHERE user_id = auth.uid()))
  WITH CHECK (profile_id IN (SELECT id FROM profiles WHERE user_id = auth.uid()));

-- RLS Policies for contact_info
CREATE POLICY "Contact info is viewable by everyone"
  ON contact_info
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Users can manage contact info for own profile"
  ON contact_info
  FOR ALL
  TO authenticated
  USING (profile_id IN (SELECT id FROM profiles WHERE user_id = auth.uid()))
  WITH CHECK (profile_id IN (SELECT id FROM profiles WHERE user_id = auth.uid()));

-- Insert sample data
INSERT INTO profiles (name, title, description, profile_image_url) VALUES (
  'Desarrollador Frontend',
  'Desarrollador Web Frontend especializado en React, Node.js y JavaScript',
  'Desarrollador web con enfoque en frontend y experiencia en análisis de datos, automatizaciones con IA, bases de datos y ciberseguridad. Me especializo en crear soluciones digitales modernas, seguras y funcionales que generen impacto real.',
  'https://images.pexels.com/photos/3184639/pexels-photo-3184639.jpeg?auto=compress&cs=tinysrgb&w=400'
);

-- Get the profile ID for sample data
DO $$
DECLARE
    profile_uuid uuid;
BEGIN
    SELECT id INTO profile_uuid FROM profiles LIMIT 1;
    
    -- Insert sample skills
    INSERT INTO skills (profile_id, name, level, category) VALUES
    (profile_uuid, 'React', 'Avanzado', 'Frontend'),
    (profile_uuid, 'Node.js', 'Avanzado', 'Frontend'),
    (profile_uuid, 'JavaScript', 'Avanzado', 'Frontend'),
    (profile_uuid, 'Análisis de datos', 'Intermedio', 'Data'),
    (profile_uuid, 'Automatizaciones con IA', 'Avanzado', 'AI'),
    (profile_uuid, 'Bases de datos', 'Intermedio', 'Backend'),
    (profile_uuid, 'Ciberseguridad', 'Básico', 'Security');
    
    -- Insert sample projects
    INSERT INTO projects (profile_id, title, description, technologies, link, featured) VALUES
    (profile_uuid, 'Aplicación web para carnicería con delivery', 'Sistema completo de e-commerce para carnicería con funcionalidades de delivery a domicilio, gestión de inventario y procesamiento de pedidos.', '{"React", "Node.js", "MongoDB", "Stripe"}', '#', true),
    (profile_uuid, 'App web para hotel "Luxury"', 'Plataforma de gestión hotelera con sistema de reservas, check-in/check-out digital y panel administrativo completo.', '{"React", "TypeScript", "PostgreSQL", "Express"}', '#', true),
    (profile_uuid, 'Plataforma de apuestas deportivas', 'Sistema de apuestas en tiempo real con integración de APIs deportivas, gestión de usuarios y sistema de pagos seguro.', '{"React", "Node.js", "Socket.io", "Redis"}', '#', false),
    (profile_uuid, 'Sistema de alquiler de vehículos', 'Plataforma completa para alquiler de vehículos con sistema de reservas, gestión de flota y procesamiento de pagos.', '{"React", "Next.js", "Supabase", "Tailwind"}', '#', false),
    (profile_uuid, 'E-commerce para productos Hotmart', 'Tienda online integrada con Hotmart para venta de productos digitales con sistema de afiliados y análisis de ventas.', '{"React", "Node.js", "Hotmart API", "PayPal"}', '#', false);
    
    -- Insert sample contact info
    INSERT INTO contact_info (profile_id, whatsapp, email, facebook) VALUES
    (profile_uuid, '+573013590755', 'eliantlm123@gmail.com', 'Elian Elian');
END $$;