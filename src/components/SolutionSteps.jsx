import { motion } from 'framer-motion';

const steps = [
  {
    number: "01",
    title: "Sube tu Data",
    description: "Carga tus reportes de horas sociales mensuales de forma ágil y segura."
  },
  {
    number: "02",
    title: "Análisis IA",
    description: "Deja que el sistema detecte patrones y proyecte tus fechas de culminación escolar."
  },
  {
    number: "03",
    title: "Cumple la Meta",
    description: "Sigue los insights iterativos para organizar mejor tu tiempo y asegurar tu grado."
  }
];

export default function SolutionSteps() {
  return (
    <section className="py-24 bg-dark-950 relative overflow-hidden" id="solucion">
      {/* Background radial gradient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-96 bg-emerald-900/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-4"
          >
            Nuestra Solución en 3 Pasos
          </motion.h2>
          <p className="text-gray-400">Tan fácil que parece magia.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto relative">
          
          {/* Connector Line for Desktop */}
          <div className="hidden md:block absolute top-[45px] left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-neon-500/20 via-emerald-500/50 to-neon-500/20 -z-10" />

          {steps.map((step, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="relative flex flex-col items-center text-center group"
            >
              <div className="w-24 h-24 rounded-full bg-background border-2 border-neon-500/30 flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(34,197,94,0.1)] group-hover:border-neon-500 group-hover:shadow-[0_0_30px_rgba(34,197,94,0.3)] transition-all duration-300">
                <span className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-500 group-hover:text-neon-400 transition-colors">
                  {step.number}
                </span>
              </div>
              
              <h3 className="text-2xl font-semibold text-white mb-3">{step.title}</h3>
              <p className="text-gray-400 leading-relaxed max-w-xs">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
