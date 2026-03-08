import { motion } from 'framer-motion';
import { Target, Zap, Shield, Layout } from 'lucide-react';

const benefits = [
  {
    title: "Gestión Inteligente",
    description: "Tableros Kanban y calendarios iterativos para dominar tus proyectos escolares sin estrés.",
    icon: Layout,
  },
  {
    title: "Análisis de Datos",
    description: "Visualiza el progreso de tus horas sociales con gráficos dinámicos y métricas exactas.",
    icon: Target,
  },
  {
    title: "Eficiencia Académica",
    description: "Utiliza técnicas de éxito estudiantil para maximizar tu rendimiento en las pruebas de estado.",
    icon: Zap,
  },
  {
    title: "Navegación Segura",
    description: "Compara opciones universitarias respaldado por una IA que prioriza tu relación costo-beneficio.",
    icon: Shield,
  }
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

export default function BenefitsSection() {
  return (
    <section className="py-24 bg-background relative z-10 w-full" id="beneficios">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-bold mb-6"
          >
            Beneficios Exclusivos
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-gray-400 text-lg"
          >
            Integrando metodologías SaaS para revolucionar la forma en que los estudiantes de Media Técnica afrontan su año escolar.
          </motion.p>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {benefits.map((benefit, idx) => (
            <motion.div 
              key={idx}
              variants={itemVariants}
              className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-colors group relative overflow-hidden"
            >
              {/* Hover Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-neon-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="w-14 h-14 bg-neon-500/10 text-neon-400 rounded-2xl flex items-center justify-center mb-6 border border-neon-500/20 group-hover:scale-110 transition-transform duration-300">
                <benefit.icon className="w-7 h-7" />
              </div>
              
              <h3 className="text-xl font-semibold text-white mb-3">
                {benefit.title}
              </h3>
              
              <p className="text-gray-400 text-sm leading-relaxed">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
