// React import removed: using automatic JSX runtime
import { usePortfolioData } from '../hooks/usePortfolioData';
import { Header } from './Portfolio/Header';
import { Skills } from './Portfolio/Skills';
import { Projects } from './Portfolio/Projects';
import { Contact } from './Portfolio/Contact';

export function Portfolio() {
  const { profile, skills, projects, contactInfo, loading, error } = usePortfolioData();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando portafolio...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">Error: {error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Intentar de nuevo
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-white">
      <Header profile={profile} />
      <Skills skills={skills} />
      <Projects projects={projects} />
      <Contact contactInfo={contactInfo} />
      
      {/* Footer */}
      <footer className="bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 text-white py-12 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
        </div>
        
        <div className="container mx-auto px-6 text-center relative z-10">
          <div className="mb-6">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-white via-purple-200 to-cyan-200 bg-clip-text text-transparent mb-2">
              {profile?.name ?? 'Elian Martinez Murillo'}
            </h3>
            <p className="text-purple-200">Creando el futuro, una línea de código a la vez</p>
          </div>
          
          <div className="border-t border-white/20 pt-6">
            <p className="text-gray-300">
              &copy; {new Date().getFullYear()} Todos los derechos reservados. 
              <span className="text-purple-300"> Hecho con ❤️ y mucho café</span>
            </p>
          </div>
        </div>
        
        {/* Custom Styles */}
  <style>{`
          .animation-delay-2000 {
            animation-delay: 2s;
          }
        `}</style>
      </footer>
    </div>
  );
}