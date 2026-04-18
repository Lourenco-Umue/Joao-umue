import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";

export default function About() {
  const points = [
    "Experiência consolidada em contabilidade analítica",
    "Foco absoluto na organização e fluxo financeiro",
    "Apoio estratégico para pequenas e médias empresas",
    "Consultoria personalizada para gestão de patrimônio"
  ];

  return (
    <section id="sobre" className="py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-sm font-bold text-brand-green uppercase tracking-[0.2em]">Sobre</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-white leading-tight">
              Especialista dedicado ao seu sucesso financeiro.
            </h3>
            <p className="text-lg text-zinc-400 leading-relaxed">
              João Umue é um profissional apaixonado por números e resultados. Com foco em integridade e eficiência, ele ajuda empresas e indivíduos a navegarem pelos desafios contábeis com transparência e precisão.
            </p>
            <div className="space-y-4 pt-4">
              {points.map((point) => (
                <div key={point} className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-brand-green flex-shrink-0 mt-1" />
                  <span className="text-zinc-300 font-medium">{point}</span>
                </div>
              ))}
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="space-y-4">
              <div className="h-64 bg-zinc-900 border border-white/5 rounded-2xl shadow-sm p-8 flex flex-col justify-end">
                <span className="text-4xl font-bold text-brand-green mb-2">+5</span>
                <span className="text-sm font-bold text-zinc-500 uppercase tracking-widest">Anos de Experiência</span>
              </div>
              <div className="h-48 bg-brand-dark rounded-2xl shadow-lg p-8 flex flex-col justify-end">
                <span className="text-white text-lg font-medium">Confiança e Rigor</span>
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="h-48 border-2 border-white/5 rounded-2xl p-8 flex flex-col justify-end">
                <span className="text-zinc-100 text-lg font-medium">Soluções Reais</span>
              </div>
              <div className="h-64 bg-zinc-900 border border-white/5 rounded-2xl shadow-sm p-8 flex flex-col justify-end">
                <span className="text-4xl font-bold text-brand-green mb-2">100%</span>
                <span className="text-sm font-bold text-zinc-500 uppercase tracking-widest">Dedicação</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
