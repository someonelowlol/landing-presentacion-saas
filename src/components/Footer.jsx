import { Leaf, Github, Twitter, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-dark-950 border-t border-white/10 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <div className="bg-neon-500/10 p-2 rounded-lg border border-neon-500/20">
                <Leaf className="w-6 h-6 text-neon-400" />
              </div>
              <span className="text-xl font-bold text-white">MediaTech</span>
            </div>
            <p className="text-gray-400 max-w-sm leading-relaxed mb-6">
              Maximizando el potencial de los estudiantes de Media Técnica a través de herramientas de software de vanguardia.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-neon-500 hover:text-black transition-all">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-neon-500 hover:text-black transition-all">
                <Github className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-neon-500 hover:text-black transition-all">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Plataforma</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-400 hover:text-neon-400 transition-colors">Características</a></li>
              <li><a href="#" className="text-gray-400 hover:text-neon-400 transition-colors">Documentación</a></li>
              <li><a href="#" className="text-gray-400 hover:text-neon-400 transition-colors">Seguridad</a></li>
              <li><a href="#" className="text-gray-400 hover:text-neon-400 transition-colors">Precios</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Comunidad</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-400 hover:text-neon-400 transition-colors">Foro de Alumnos</a></li>
              <li><a href="#" className="text-gray-400 hover:text-neon-400 transition-colors">Discord</a></li>
              <li><a href="#" className="text-gray-400 hover:text-neon-400 transition-colors">Guías ICFES</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-gray-500">
          <p>© {new Date().getFullYear()} MediaTech. Todos los derechos reservados.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-gray-300">Privacidad</a>
            <a href="#" className="hover:text-gray-300">Términos</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
