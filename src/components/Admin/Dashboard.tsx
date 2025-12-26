import React, { useState } from 'react';
import { User, FileText, Briefcase, Phone, LogOut } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { ProfileManager } from './ProfileManager';
import { SkillsManager } from './SkillsManager';
import { ProjectsManager } from './ProjectsManager';
import { ContactManager } from './ContactManager';

const menuItems = [
  { id: 'profile', label: 'Perfil', icon: User },
  { id: 'skills', label: 'Habilidades', icon: FileText },
  { id: 'projects', label: 'Proyectos', icon: Briefcase },
  { id: 'contact', label: 'Contacto', icon: Phone },
];

export function Dashboard() {
  const [activeTab, setActiveTab] = useState('profile');
  const { signOut, user } = useAuth();

  const renderContent = () => {
    switch (activeTab) {
      case 'profile':
        return <ProfileManager />;
      case 'skills':
        return <SkillsManager />;
      case 'projects':
        return <ProjectsManager />;
      case 'contact':
        return <ContactManager />;
      default:
        return <ProfileManager />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg">
        <div className="p-6 border-b">
          <h1 className="text-xl font-bold text-gray-800">Panel de Admin</h1>
          <p className="text-sm text-gray-600">{user?.email}</p>
        </div>
        
        <nav className="mt-6">
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-6 py-3 text-left hover:bg-blue-50 transition-colors ${
                  activeTab === item.id ? 'bg-blue-50 text-blue-600 border-r-2 border-blue-600' : 'text-gray-700'
                }`}
              >
                <IconComponent className="w-5 h-5" />
                {item.label}
              </button>
            );
          })}
        </nav>
        
        <div className="absolute bottom-6 left-6">
          <button
            onClick={signOut}
            className="flex items-center gap-2 text-red-600 hover:text-red-800 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Cerrar Sesión
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">
        {renderContent()}
      </div>
    </div>
  );
}