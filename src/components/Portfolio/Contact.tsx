// React import removed: using automatic JSX runtime
import { MessageCircle, Mail, Facebook, Linkedin, Github, Send, Heart, Sparkles, Zap } from 'lucide-react';
import { ContactInfo } from '../../lib/supabase';
import { WhatsAppButton } from './WhatsAppButton';

interface ContactProps {
  contactInfo: ContactInfo | null;
}

export function Contact({ contactInfo }: ContactProps) {
  return (
  <section id="contact" className="py-24 bg-gradient-to-br from-purple-50 via-white to-pink-50 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-40 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-40 animate-pulse animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-200 rounded-full mix-blend-multiply filter blur-2xl opacity-20 animate-pulse animation-delay-4000"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${4 + Math.random() * 3}s`
            }}
          >
            <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full opacity-60"></div>
          </div>
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10">

        {/* Section Header */}
        <div className="text-center mb-20 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full px-6 py-2 mb-6">
            <Heart className="w-5 h-5 text-purple-600" />
            <span className="text-purple-800 font-medium">Conectemos</span>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-gray-800 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Hagamos Realidad
            </span>
            <br />
            <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 bg-clip-text text-transparent">
              Tu Próximo Proyecto
            </span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            ¿Tienes una idea increíble? Trabajemos juntos para convertirla en una experiencia digital extraordinaria
          </p>
        </div>
        
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Contact Info */}
            <div className="space-y-8 animate-fade-in-up animation-delay-200">
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/20">
                <h3 className="text-3xl font-bold mb-8 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Información de Contacto
                </h3>
                
                <div className="space-y-6">
                  {contactInfo?.whatsapp && (
                    <a
                      href={`https://wa.me/${contactInfo.whatsapp.replace(/[^\d]/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-4 p-4 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl text-white hover:from-green-600 hover:to-emerald-700 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-green-500/25"
                    >
                      <div className="bg-white/20 rounded-xl p-3">
                        <MessageCircle className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="font-semibold">WhatsApp</p>
                        <p className="text-green-100">{contactInfo.whatsapp}</p>
                      </div>
                      <Send className="w-5 h-5 ml-auto group-hover:translate-x-1 transition-transform duration-300" />
                    </a>
                  )}
                  
                  {contactInfo?.email && (
                    <a
                      href={`mailto:${contactInfo.email}`}
                      className="group flex items-center gap-4 p-4 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl text-white hover:from-blue-600 hover:to-indigo-700 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-blue-500/25"
                    >
                      <div className="bg-white/20 rounded-xl p-3">
                        <Mail className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="font-semibold">Email</p>
                        <p className="text-blue-100">{contactInfo.email}</p>
                      </div>
                      <Send className="w-5 h-5 ml-auto group-hover:translate-x-1 transition-transform duration-300" />
                    </a>
                  )}
                  
                  {contactInfo?.facebook && (
                    <a
                      href={`https://facebook.com/${contactInfo.facebook}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-4 p-4 bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl text-white hover:from-blue-700 hover:to-blue-900 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-blue-600/25"
                    >
                      <div className="bg-white/20 rounded-xl p-3">
                        <Facebook className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="font-semibold">Facebook</p>
                        <p className="text-blue-100">{contactInfo.facebook}</p>
                      </div>
                      <Send className="w-5 h-5 ml-auto group-hover:translate-x-1 transition-transform duration-300" />
                    </a>
                  )}
                </div>

                {/* Social Links */}
                <div className="mt-8 pt-8 border-t border-gray-200">
                  <p className="text-gray-600 mb-4 font-medium">Sígueme en:</p>
                  <div className="flex gap-4">
                    {contactInfo?.linkedin && (
                      <a
                        href={contactInfo.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group bg-gradient-to-r from-blue-500 to-blue-600 p-3 rounded-xl text-white hover:from-blue-600 hover:to-blue-700 transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-blue-500/25"
                      >
                        <Linkedin className="w-6 h-6 group-hover:rotate-12 transition-transform duration-300" />
                      </a>
                    )}
                    
                    {contactInfo?.github && (
                      <a
                        href={contactInfo.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group bg-gradient-to-r from-gray-700 to-gray-800 p-3 rounded-xl text-white hover:from-gray-800 hover:to-gray-900 transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-gray-700/25"
                      >
                        <Github className="w-6 h-6 group-hover:rotate-12 transition-transform duration-300" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - CTA */}
            <div className="animate-fade-in-up animation-delay-400">
              <div className="bg-gradient-to-br from-purple-600 via-pink-600 to-cyan-600 rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-4 right-4 w-32 h-32 border border-white rounded-full"></div>
                  <div className="absolute bottom-4 left-4 w-24 h-24 border border-white rounded-full"></div>
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 border border-white rounded-full"></div>
                </div>

                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <Sparkles className="w-8 h-8 text-yellow-300 animate-pulse" />
                    <h3 className="text-3xl font-bold">¿Listo para empezar?</h3>
                  </div>
                  
                  <p className="text-xl mb-8 text-purple-100 leading-relaxed">
                    Estoy disponible para nuevos proyectos y colaboraciones. 
                    Trabajemos juntos para crear soluciones digitales excepcionales 
                    que impulsen tu negocio al siguiente nivel.
                  </p>

                  <div className="space-y-4 mb-8">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-yellow-300 rounded-full animate-pulse"></div>
                      <span className="text-purple-100">Respuesta en menos de 24 horas</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-yellow-300 rounded-full animate-pulse animation-delay-1000"></div>
                      <span className="text-purple-100">Consulta inicial gratuita</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-yellow-300 rounded-full animate-pulse animation-delay-2000"></div>
                      <span className="text-purple-100">Soluciones personalizadas</span>
                    </div>
                  </div>

                  <button 
                    onClick={() => {
                      const phoneNumber = contactInfo?.whatsapp ?? "+34600000000";
                      const message = encodeURIComponent("¡Hola! Me interesa comenzar un proyecto contigo.");
                      window.open(`https://wa.me/${phoneNumber.replace(/\D/g, '')}?text=${message}`, '_blank');
                    }}
                    className="group w-full bg-gradient-to-r from-[#25D366] to-[#128C7E] text-white py-4 rounded-2xl font-bold text-lg hover:opacity-90 transition-all duration-300 hover:scale-105 shadow-lg flex items-center justify-center gap-3"
                  >
                    <MessageCircle className="w-6 h-6 transition-transform duration-300" />
                    <span>¡Comencemos tu proyecto!</span>
                    <Zap className="w-6 h-6 group-hover:rotate-12 transition-transform duration-300" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Quote */}
        <div className="text-center mt-20 animate-fade-in-up animation-delay-600">
          <div className="max-w-4xl mx-auto bg-white/60 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/20">
            <blockquote className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
              "La mejor manera de predecir el futuro es{' '}
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                creándolo
              </span>
              "
            </blockquote>
            <p className="text-gray-600 font-medium">- Filosofía de desarrollo</p>
          </div>
        </div>
      </div>

      {/* Custom Styles */}
  <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(180deg); }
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
        
        .animate-float {
          animation: float 5s ease-in-out infinite;
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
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
    </section>
  );
}