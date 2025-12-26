import { useState, useEffect } from 'react';
import { supabase, Profile, Skill, Project, ContactInfo, getPortfolioProfileId } from '../lib/supabase';

export function usePortfolioData() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [contactInfo, setContactInfo] = useState<ContactInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);

      console.log('Fetching portfolio data...');

      // Get portfolio profile ID first
      const portfolioProfileId = await getPortfolioProfileId();
      console.log('Portfolio profile ID:', portfolioProfileId);

      if (!portfolioProfileId) {
        console.log('No portfolio profile ID found, trying direct query');
        // Fallback: get any profile
        const { data: profileData, error: profileError } = await supabase
          .from('profiles')
          .select('*')
          .limit(1)
          .maybeSingle();

        console.log('Fallback profile query:', { profileData, profileError });

        if (profileError) throw profileError;
        setProfile(profileData);
        return; // Exit early if no profile found
      }

      // Fetch profile
      const { data: profileData, error: profileError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', portfolioProfileId)
        .maybeSingle();

      console.log('Profile query result:', { profileData, profileError });

      if (profileError) throw profileError;
      setProfile(profileData);

      if (profileData) {
        // Fetch skills
        const { data: skillsData, error: skillsError } = await supabase
          .from('skills')
          .select('*')
          .eq('profile_id', portfolioProfileId)
          .order('created_at', { ascending: true });

        console.log('Skills query result:', { skillsData, skillsError });

        if (skillsError) throw skillsError;
        setSkills(skillsData || []);

        // Fetch projects
        const { data: projectsData, error: projectsError } = await supabase
          .from('projects')
          .select('*')
          .eq('profile_id', portfolioProfileId)
          .order('created_at', { ascending: false });

        console.log('Projects query result:', { projectsData, projectsError });

        if (projectsError) throw projectsError;
        setProjects(projectsData || []);

        // Fetch contact info
        const { data: contactData, error: contactError } = await supabase
          .from('contact_info')
          .select('*')
          .eq('profile_id', portfolioProfileId)
          .maybeSingle();

        console.log('Contact query result:', { contactData, contactError });

        if (contactError) throw contactError;
        setContactInfo(contactData);
      }
    } catch (err) {
      console.error('Error fetching portfolio data:', err);
      setError(err instanceof Error ? err.message : 'Error loading data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return {
    profile,
    skills,
    projects,
    contactInfo,
    loading,
    error,
    refetch: fetchData
  };
}