import { Code, Database, Brain, Shield, BarChart3, Laptop, Sparkles, Zap, ChevronDown } from 'lucide-react';
import { Skill } from '../../lib/supabase';

interface SkillsProps {
  skills: Skill[];
}

const levelColors = {
  'Básico': 'from-yellow-400 to-orange-500',
  'Intermedio': 'from-blue-400 to-indigo-600',
  'Avanzado': 'from-green-400 to-emerald-600'
};

const levelWidths = {
  'Básico': 'w-1/3',
  'Intermedio': 'w-2/3',
  'Avanzado': 'w-full'
};

const categoryIcons = {
  Frontend: Laptop,
  Backend: Database,
  Data: BarChart3,
  AI: Brain,
  Security: Shield,
  default: Code
};

const categoryColors = {
  Frontend: 'from-purple-500 to-pink-500',
  Backend: 'from-blue-500 to-cyan-500',
  Data: 'from-green-500 to-teal-500',
  AI: 'from-orange-500 to-red-500',
  Security: 'from-gray-500 to-slate-600',
  default: 'from-indigo-500 to-purple-500'
};

export function Skills({ skills }: SkillsProps) {
  return (
    <section className="py-24 bg-gradient-to-br from-slate-50 via-white to-purple-50 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-10 w-64 h-64 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
        <div className="absolute bottom-20 left-10 w-64 h-64 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse animation-delay-2000"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full px-6 py-2 mb-6">
            <Sparkles className="w-5 h-5 text-purple-600" />
            <span className="text-purple-800 font-medium">Habilidades Técnicas</span>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-gray-800 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Mis Superpoderes
            </span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Dominio de tecnologías modernas para crear experiencias digitales excepcionales
          </p>
        </div>
        
        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {skills.map((skill, index) => {
            const IconComponent = categoryIcons[skill.category as keyof typeof categoryIcons] || categoryIcons.default;
            const iconGradient = categoryColors[skill.category as keyof typeof categoryColors] || categoryColors.default;
            
            return (
              <div
                key={skill.id}
                className="group relative bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-white/20 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Glowing Border Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 via-pink-500/20 to-cyan-500/20 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm"></div>
                
                <div className="relative z-10">
                  {/* Icon */}
                  <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${iconGradient} rounded-2xl mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  
                  {/* Skill Name */}
                  <h3 className="text-2xl font-bold text-gray-800 mb-4 group-hover:text-purple-600 transition-colors duration-300">
                    {skill.name}
                  </h3>
                  
                  {/* Category */}
                  <div className="flex items-center gap-2 mb-6">
                    <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                    <span className="text-gray-600 font-medium">{skill.category}</span>
                  </div>
                  
                  {/* Level Indicator */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-600">Nivel de Dominio</span>
                      <span className={`px-3 py-1 rounded-full text-sm font-bold text-white bg-gradient-to-r ${levelColors[skill.level]} shadow-lg`}>
                        {skill.level}
                      </span>
                    </div>
                    
                    {/* Progress Bar */}
                    <div className="relative w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                      <div 
                        className={`h-full bg-gradient-to-r ${levelColors[skill.level]} ${levelWidths[skill.level]} rounded-full transition-all duration-1000 shadow-lg relative overflow-hidden group-hover:animate-pulse`}
                      >
                        {/* Shimmer Effect */}
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 animate-shimmer"></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Decoration */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Zap className="w-5 h-5 text-purple-400 animate-pulse" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-20 animate-fade-in-up animation-delay-800">
          <button
            onClick={() => {
              const contactSection = document.getElementById('contact');
              if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="inline-flex items-center gap-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-purple-500/25 transition-all duration-300 hover:scale-105 hover:-translate-y-1 active:scale-[0.98] cursor-pointer"
          >
            <Code className="w-5 h-5" />
            <span>¿Listo para crear algo increíble?</span>
            <ChevronDown className="w-5 h-5 transition-transform group-hover:translate-y-0.5" />
          </button>
        </div>
      </div>

      {/* Custom Styles */}
      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%) skewX(-12deg); }
          100% { transform: translateX(200%) skewX(-12deg); }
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
        
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }
        
        .animation-delay-800 {
          animation-delay: 0.8s;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </section>
  );
}