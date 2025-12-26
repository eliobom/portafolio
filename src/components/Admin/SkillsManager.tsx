import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, FileText } from 'lucide-react';
import { supabase, Skill, getPortfolioProfileId } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';

export function SkillsManager() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingSkill, setEditingSkill] = useState<Skill | null>(null);
  const [profileId, setProfileId] = useState<string>('');
  const [formData, setFormData] = useState({
    name: '',
    level: 'Básico' as 'Básico' | 'Intermedio' | 'Avanzado',
    category: '',
  });
  const { user } = useAuth();

  console.log('SkillsManager render - user:', user?.id, 'profileId:', profileId);

  useEffect(() => {
    console.log('useEffect triggered - user changed:', user?.id);
    loadSkills();
  }, [user]);

  const loadSkills = async () => {
    console.log('loadSkills called');
    
    if (!user) {
      console.log('No user found, skipping loadSkills');
      return;
    }

    console.log('Loading skills for user:', user.id);
    
    const portfolioProfileId = await getPortfolioProfileId();
    console.log('Portfolio profile ID:', portfolioProfileId);
    
    if (!portfolioProfileId) {
      console.log('No portfolio profile ID found');
      return;
    }

    setProfileId(portfolioProfileId);

    console.log('Fetching skills for profile:', portfolioProfileId);
    
    const { data: skillsData, error } = await supabase
      .from('skills')
      .select('*')
      .eq('profile_id', portfolioProfileId)
      .order('created_at', { ascending: true });

    console.log('Skills query result:', { skillsData, error });

    if (error) {
      console.error('Error loading skills:', error);
      return;
    }

    setSkills(skillsData || []);
    console.log('Skills loaded:', skillsData?.length || 0);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    console.log('Submitting skill:', { formData, editingSkill, profileId });
    console.log('Current user session:', user);
    console.log('Current auth session:', await supabase.auth.getSession());
    
    if (!profileId) {
      console.error('No profileId available');
      alert('Error: No se pudo determinar el perfil del portafolio');
      return;
    }
    
    try {
      // Test auth with a simple query first
      const { data: testData, error: testError } = await supabase
        .from('profiles')
        .select('id')
        .limit(1);
      
      console.log('Auth test result:', { testData, testError });
      
      if (editingSkill) {
        console.log('Updating skill:', editingSkill.id, formData);
        const { data, error } = await supabase
          .from('skills')
          .update(formData)
          .eq('id', editingSkill.id)
          .select();
        
        console.log('Update result:', { data, error });
        if (error) throw error;
        alert('Habilidad actualizada exitosamente');
      } else {
        console.log('Inserting new skill:', { ...formData, profile_id: profileId });
        const { data, error } = await supabase
          .from('skills')
          .insert({
            ...formData,
            profile_id: profileId,
          })
          .select();
        
        console.log('Insert result:', { data, error });
        if (error) throw error;
        alert('Habilidad agregada exitosamente');
      }

      setFormData({ name: '', level: 'Básico', category: '' });
      setShowForm(false);
      setEditingSkill(null);
      loadSkills();
    } catch (error) {
      console.error('Error saving skill:', error);
      alert('Error al guardar la habilidad: ' + (error as any)?.message || 'Error desconocido');
    }
  };

  const handleEdit = (skill: Skill) => {
    setEditingSkill(skill);
    setFormData({
      name: skill.name,
      level: skill.level,
      category: skill.category || '',
    });
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    console.log('Deleting skill:', id);
    if (confirm('¿Estás seguro de eliminar esta habilidad?')) {
      try {
        const { data, error } = await supabase
          .from('skills')
          .delete()
          .eq('id', id)
          .select();
        
        console.log('Delete result:', { data, error });
        
        if (error) {
          throw error;
        }
        
        alert('Habilidad eliminada exitosamente');
        loadSkills();
      } catch (error) {
        console.error('Error deleting skill:', error);
        alert('Error al eliminar la habilidad: ' + (error as any)?.message || 'Error desconocido');
      }
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <FileText className="w-6 h-6 text-blue-600" />
            <h2 className="text-2xl font-bold text-gray-800">Gestionar Habilidades</h2>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Agregar Habilidad
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleSubmit} className="bg-gray-50 p-6 rounded-lg mb-6">
            <h3 className="text-lg font-semibold mb-4">
              {editingSkill ? 'Editar Habilidad' : 'Nueva Habilidad'}
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nombre
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="Ej: React"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nivel
                </label>
                <select
                  value={formData.level}
                  onChange={(e) => setFormData({ ...formData, level: e.target.value as 'Básico' | 'Intermedio' | 'Avanzado' })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Básico">Básico</option>
                  <option value="Intermedio">Intermedio</option>
                  <option value="Avanzado">Avanzado</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Categoría
                </label>
                <input
                  type="text"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="Ej: Frontend"
                />
              </div>
            </div>
            
            <div className="flex gap-2">
              <button
                type="submit"
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
              >
                {editingSkill ? 'Actualizar' : 'Guardar'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingSkill(null);
                  setFormData({ name: '', level: 'Básico', category: '' });
                }}
                className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors"
              >
                Cancelar
              </button>
            </div>
          </form>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {skills.map((skill) => (
            <div key={skill.id} className="bg-white border border-gray-200 rounded-lg p-4">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-semibold text-gray-800">{skill.name}</h3>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(skill)}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(skill.id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-2">Categoría: {skill.category}</p>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                skill.level === 'Avanzado' ? 'bg-green-100 text-green-800' :
                skill.level === 'Intermedio' ? 'bg-blue-100 text-blue-800' :
                'bg-yellow-100 text-yellow-800'
              }`}>
                {skill.level}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}