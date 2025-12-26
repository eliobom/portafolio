import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://etmhvazrsxlbfzuagwhk.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV0bWh2YXpyc3hsYmZ6dWFnd2hrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc5NDM4MDAsImV4cCI6MjA3MzUxOTgwMH0.RMOj6OIPAaglqtKBJWUb2SUQB0dCt-WN12vrxITaDfQ';

export const supabase = createClient(supabaseUrl, supabaseKey);

export async function getPortfolioProfileId(): Promise<string | null> {
  try {
    console.log('Getting portfolio profile ID...');

    const { data: skillRow, error: skillErr } = await supabase
      .from('skills')
      .select('profile_id')
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle();

    console.log('Skill query result:', { skillRow, skillErr });

    if (skillErr) {
      console.error('Error getting portfolio profile from skills:', skillErr);
    }

    if (skillRow?.profile_id) {
      console.log('Found profile ID from skills:', skillRow.profile_id);
      return skillRow.profile_id;
    }

    const { data: projectRow, error: projectErr } = await supabase
      .from('projects')
      .select('profile_id')
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle();

    console.log('Project query result:', { projectRow, projectErr });

    if (projectErr) {
      console.error('Error getting portfolio profile from projects:', projectErr);
    }

    if (projectRow?.profile_id) {
      console.log('Found profile ID from projects:', projectRow.profile_id);
      return projectRow.profile_id;
    }

    const { data: contactRow, error: contactErr } = await supabase
      .from('contact_info')
      .select('profile_id')
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle();

    console.log('Contact query result:', { contactRow, contactErr });

    if (contactErr) {
      console.error('Error getting portfolio profile from contact_info:', contactErr);
    }

    if (contactRow?.profile_id) {
      console.log('Found profile ID from contact_info:', contactRow.profile_id);
      return contactRow.profile_id;
    }

    const { data: profileRow, error: profileErr } = await supabase
      .from('profiles')
      .select('id')
      .order('updated_at', { ascending: false })
      .limit(1)
      .maybeSingle();

    console.log('Profile query result:', { profileRow, profileErr });

    if (profileErr) {
      console.error('Error getting portfolio profile from profiles:', profileErr);
    }

    if (profileRow?.id) {
      console.log('Found profile ID from profiles:', profileRow.id);
      return profileRow.id;
    }

    console.log('No profile ID found anywhere');
    return null;
  } catch (err) {
    console.error('Error getting portfolio profile id:', err);
    return null;
  }
}

export type Profile = {
  id: string;
  user_id: string;
  name: string | null;
  title: string | null;
  description: string | null;
  profile_image_url: string | null;
  created_at: string;
  updated_at: string;
};

export type Skill = {
  id: string;
  profile_id: string;
  name: string;
  level: 'Básico' | 'Intermedio' | 'Avanzado';
  category: string | null;
  created_at: string;
};

export type Project = {
  id: string;
  profile_id: string;
  title: string;
  description: string | null;
  technologies: string[];
  link: string | null;
  image_url: string | null;
  featured: boolean;
  created_at: string;
  updated_at: string;
};

export type ContactInfo = {
  id: string;
  profile_id: string;
  whatsapp: string | null;
  email: string | null;
  facebook: string | null;
  linkedin: string | null;
  github: string | null;
  created_at: string;
  updated_at: string;
};