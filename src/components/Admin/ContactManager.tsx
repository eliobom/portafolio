import { useState, useEffect } from 'react';
import { Save, Phone } from 'lucide-react';
import { supabase, ContactInfo, getPortfolioProfileId } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';

export function ContactManager() {
  const [contactInfo, setContactInfo] = useState<Partial<ContactInfo>>({
    whatsapp: '',
    email: '',
    facebook: '',
    linkedin: '',
    github: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [profileId, setProfileId] = useState<string>('');
  const { user } = useAuth();

  useEffect(() => {
    loadContactInfo();
  }, [user]);

  const loadContactInfo = async () => {
    if (!user) return;

    const portfolioProfileId = await getPortfolioProfileId();
    if (!portfolioProfileId) return;

    setProfileId(portfolioProfileId);

    const { data: contactData, error: contactError } = await supabase
      .from('contact_info')
      .select('*')
      .eq('profile_id', portfolioProfileId)
      .maybeSingle();

    if (contactError) {
      console.error('Error loading contact info:', contactError);
      return;
    }

    if (contactData) {
      setContactInfo(contactData);
    }
  };

  const handleSave = async () => {
    setLoading(true);
    setSuccess(false);

    try {
      const { error } = await supabase
        .from('contact_info')
        .upsert({
          profile_id: profileId,
          ...contactInfo,
          updated_at: new Date().toISOString(),
        });

      if (error) throw error;
      
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (error) {
      console.error('Error saving contact info:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center gap-3 mb-6">
          <Phone className="w-6 h-6 text-blue-600" />
          <h2 className="text-2xl font-bold text-gray-800">Información de Contacto</h2>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              WhatsApp
            </label>
            <input
              type="tel"
              value={contactInfo.whatsapp || ''}
              onChange={(e) => setContactInfo({ ...contactInfo, whatsapp: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="+573013590755"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              type="email"
              value={contactInfo.email || ''}
              onChange={(e) => setContactInfo({ ...contactInfo, email: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="tu@email.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Facebook
            </label>
            <input
              type="text"
              value={contactInfo.facebook || ''}
              onChange={(e) => setContactInfo({ ...contactInfo, facebook: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Tu perfil de Facebook"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              LinkedIn
            </label>
            <input
              type="url"
              value={contactInfo.linkedin || ''}
              onChange={(e) => setContactInfo({ ...contactInfo, linkedin: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="https://linkedin.com/in/tu-perfil"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              GitHub
            </label>
            <input
              type="url"
              value={contactInfo.github || ''}
              onChange={(e) => setContactInfo({ ...contactInfo, github: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="https://github.com/tu-usuario"
            />
          </div>

          {success && (
            <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg">
              ✅ Información de contacto guardada exitosamente
            </div>
          )}

          <button
            onClick={handleSave}
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
          >
            <Save className="w-5 h-5" />
            {loading ? 'Guardando...' : 'Guardar Información'}
          </button>
        </div>
      </div>
    </div>
  );
}