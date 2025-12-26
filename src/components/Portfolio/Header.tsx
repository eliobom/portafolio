// React import removed: using automatic JSX runtime
import { ChevronDown, Sparkles, Code, Zap } from 'lucide-react';
import { Profile } from '../../lib/supabase';

interface HeaderProps {
  profile: Profile | null;
}

export function Header({ profile }: HeaderProps) {
  return (
    <header className="relative min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-hidden">
      {/* Enhanced Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-25 animate-blob transform-gpu"></div>
        <div className="absolute top-40 right-10 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-25 animate-blob animation-delay-2000 transform-gpu"></div>
        <div className="absolute -bottom-8 left-20 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-25 animate-blob animation-delay-4000 transform-gpu"></div>
      </div>

      {/* Enhanced Floating Particles */}
      <div className="absolute inset-0">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-white rounded-full opacity-30 animate-float transform-gpu"
            style={{
              width: `${Math.random() * 4 + 1}px`,
              height: `${Math.random() * 4 + 1}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 5}s`
            }}
          />
        ))}
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-900/50"></div>

      <div className="relative z-10 container mx-auto px-6 flex items-center min-h-screen">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
          {/* Left Content */}
          <div className="text-center lg:text-left space-y-8">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-sm font-medium animate-fade-in-up hover:bg-white/20 transition-all duration-300 cursor-pointer animate-glow">
              <Sparkles className="w-4 h-4 text-yellow-400 animate-pulse" />
              <span>Disponible para proyectos</span>
            </div>

            <div className="space-y-6 animate-fade-in-up animation-delay-200">
              <h1 className="text-6xl md:text-8xl font-bold leading-tight tracking-tight">
                <span className="bg-gradient-to-r from-white via-purple-200 to-cyan-200 bg-clip-text text-transparent hover:from-purple-200 hover:via-cyan-200 hover:to-white transition-all duration-500">
                  {profile?.name ?? 'Elian Martinez'}
                </span>
                <br />
                <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent hover:from-cyan-400 hover:via-purple-400 hover:to-pink-400 transition-all duration-500">
                  {profile?.title ?? ''}
                </span>
              </h1>
              
              <div className="flex flex-wrap items-center gap-4 justify-center lg:justify-start">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-colors duration-300">
                  <Code className="w-5 h-5 text-purple-400" />
                  <span className="text-purple-200">React</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-colors duration-300">
                  <Zap className="w-5 h-5 text-cyan-400" />
                  <span className="text-cyan-200">Node.js</span>
                </div>
                <div className="px-3 py-1.5 rounded-full bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-colors duration-300">
                  <span className="text-yellow-200">JavaScript</span>
                </div>
              </div>
            </div>

            {profile?.description ? (
              <p className="text-xl text-gray-300 leading-relaxed max-w-2xl animate-fade-in-up animation-delay-400">
                {profile.description}
              </p>
            ) : null}

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in-up animation-delay-600">
              <a 
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="group relative inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full font-semibold text-white shadow-lg hover:shadow-xl hover:shadow-purple-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.02] active:scale-[0.98]"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Ver Proyectos
                  <ChevronDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-700 to-pink-700 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute inset-0 rounded-full shadow-inner"></div>
              </a>
              
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="group relative inline-flex items-center justify-center px-8 py-4 bg-transparent border-2 border-white/20 rounded-full font-semibold text-white hover:bg-white/10 transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.02] active:scale-[0.98] backdrop-blur-sm hover:border-white/40"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Contactar
                  <ChevronDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
                </span>
                <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-white/5 to-white/10"></div>
              </a>
            </div>
          </div>

          {/* Right Content - Profile Image */}
          <div className="flex justify-center lg:justify-end animate-fade-in-up animation-delay-800">
            <div className="relative">
              {/* Glowing Ring */}
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 rounded-full animate-spin-slow p-1">
                <div className="bg-slate-900 rounded-full w-full h-full"></div>
              </div>
              
              {/* Profile Image */}
              <div className="relative w-80 h-80 rounded-full overflow-hidden border-4 border-white/20 shadow-2xl">
                {profile?.profile_image_url ? (
                  <img
                    src={profile.profile_image_url}
                    alt={profile.name ?? 'Profile'}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                    onError={(e) => {
                      e.currentTarget.src = 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=600';
                    }}
                  />
                ) : null}
                
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/20 to-transparent"></div>
              </div>

              {/* Floating Status Indicator */}
              <div className="absolute -bottom-4 -right-4 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full p-4 shadow-lg animate-pulse">
                <div className="w-4 h-4 bg-white rounded-full"></div>
              </div>

              {/* Floating Tech Icons */}
              <div className="absolute -top-8 -left-8 bg-white/10 backdrop-blur-sm rounded-2xl p-3 animate-float animation-delay-1000">
                <Code className="w-6 h-6 text-purple-400" />
              </div>
              
              <div className="absolute top-1/2 -right-12 bg-white/10 backdrop-blur-sm rounded-2xl p-3 animate-float animation-delay-2000">
                <Zap className="w-6 h-6 text-cyan-400" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-8 h-8 text-white/60" />
      </div>

      {/* Custom Styles */}
  <style>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        .animate-blob {
          animation: blob 7s infinite;
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }
        
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
        
        .animation-delay-200 {
          animation-delay: 0.2s;
        }
        
        .animation-delay-400 {
          animation-delay: 0.4s;
        }
        
        .animation-delay-600 {
          animation-delay: 0.6s;
        }
        
        .animation-delay-800 {
          animation-delay: 0.8s;
        }
        
        .animation-delay-1000 {
          animation-delay: 1s;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        
        .animation-delay-4000 {
          animation-delay: 4s;
        }
  `}</style>
    </header>
  );
}