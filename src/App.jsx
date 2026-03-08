import HeroSection from './components/HeroSection';
import BenefitsSection from './components/BenefitsSection';
import SolutionSteps from './components/SolutionSteps';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative">
      {/* Navbar Minimalista y Flotante */}
      <nav className="fixed top-0 w-full z-50 glass border-b-0 border-white/10 transition-all duration-300">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-neon-500/20 border border-neon-500/30 flex items-center justify-center">
              <span className="text-neon-400 font-bold text-lg">M</span>
            </div>
            <span className="text-xl font-bold tracking-tight text-white">MediaTech</span>
          </div>
          
          <div className="hidden md:flex space-x-8">
            <a href="#beneficios" className="text-sm font-medium text-gray-300 hover:text-neon-400 transition-colors">Beneficios</a>
            <a href="#solucion" className="text-sm font-medium text-gray-300 hover:text-neon-400 transition-colors">Solución</a>
            <a href="#testimonios" className="text-sm font-medium text-gray-300 hover:text-neon-400 transition-colors">Testimonios</a>
          </div>

          <button className="px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white text-sm font-medium rounded-full border border-white/10 transition-all backdrop-blur-md">
            Acceso Estudiantes
          </button>
        </div>
      </nav>

      <main>
        <HeroSection />
        <BenefitsSection />
        <SolutionSteps />
      </main>

      <Footer />
    </div>
  );
}
