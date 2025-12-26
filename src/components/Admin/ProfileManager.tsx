import { useState, useEffect } from 'react';
import { Save, User } from 'lucide-react';
import { supabase, Profile, getPortfolioProfileId } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';

export function ProfileManager() {
  const [profile, setProfile] = useState<Partial<Profile>>({
    name: '',
    title: '',
    description: '',
    profile_image_url: '',
  });
  const [profileId, setProfileId] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      loadProfile();
    }
  }, [user]);

  const loadProfile = async () => {
    console.log('Loading profile...');
    
    if (!user) {
      console.log('No user found, skipping loadProfile');
      return;
    }

    const portfolioProfileId = await getPortfolioProfileId();
    console.log('Portfolio profile ID:', portfolioProfileId);
    
    if (!portfolioProfileId) {
      console.log('No portfolio profile ID found');
      return;
    }

    setProfileId(portfolioProfileId);

    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', portfolioProfileId)
      .maybeSingle();

    console.log('Profile query result:', { data, error });

    if (error) {
      console.error('Error loading profile:', error);
      return;
    }

    if (data) {
      console.log('Setting profile data:', data);
      setProfile(data);
    } else {
      console.log('No profile data found');
    }
  };

  const handleSave = async () => {
    if (!user) return;
    
    console.log('Saving profile:', { profile, profileId });
    
    setLoading(true);
    setSuccess(false);

    try {
      // Remove undefined/null values to avoid issues
      const profileData = {
        name: profile.name?.trim() || null,
        title: profile.title?.trim() || null,
        description: profile.description?.trim() || null,
        profile_image_url: profile.profile_image_url?.trim() || null,
        updated_at: new Date().toISOString(),
      };
      
      console.log('Profile data to update:', profileData);
      
      // Direct update without RPC for now
      const { data, error } = await supabase
        .from('profiles')
        .update(profileData)
        .eq('id', profileId)
        .select();

      console.log('Profile update result:', { data, error });

      if (error) {
        console.error('Update failed:', error);
        throw error;
      }
      
      if (data && data.length > 0) {
        console.log('Updating local state with:', data[0]);
        setProfile(data[0]);
      }
      
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
      
    } catch (error) {
      console.error('Error saving profile:', error);
      alert('Error al guardar perfil: ' + (error as any)?.message || 'Error desconocido');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center gap-3 mb-6">
          <User className="w-6 h-6 text-blue-600" />
          <h2 className="text-2xl font-bold text-gray-800">Gestionar Perfil</h2>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nombre
            </label>
            <input
              type="text"
              value={profile.name || ''}
              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Tu nombre completo"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Título Profesional
            </label>
            <input
              type="text"
              value={profile.title || ''}
              onChange={(e) => setProfile({ ...profile, title: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Ej: Desarrollador Web Frontend"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Descripción Profesional
            </label>
            <textarea
              value={profile.description || ''}
              onChange={(e) => setProfile({ ...profile, description: e.target.value })}
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Describe tu experiencia y especialidades..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              URL de Foto de Perfil
            </label>
            <input
              type="url"
              value={profile.profile_image_url || ''}
              onChange={(e) => setProfile({ ...profile, profile_image_url: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="https://ejemplo.com/imagen.jpg"
            />
            {profile.profile_image_url && (
              <div className="mt-2">
                <img
                  src={profile.profile_image_url}
                  alt="Vista previa"
                  className="w-20 h-20 rounded-full object-cover"
                />
              </div>
            )}
          </div>

          {success && (
            <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg">
              ✅ Perfil guardado exitosamente
            </div>
          )}

          <button
            onClick={handleSave}
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
          >
            <Save className="w-5 h-5" />
            {loading ? 'Guardando...' : 'Guardar Perfil'}
          </button>
        </div>
      </div>
    </div>
  );
}