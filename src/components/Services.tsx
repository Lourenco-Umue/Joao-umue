import { motion } from "motion/react";
import { FileText, BarChart3, PieChart, ShieldCheck } from "lucide-react";

const services = [
  {
    title: "Elaboração de Balanços",
    desc: "Análise precisa e detalhada da situação patrimonial da sua empresa.",
    icon: BarChart3
  },
  {
    title: "Lançamentos Contabilísticos",
    desc: "Registro rigoroso de todas as operações financeiras da sua organização.",
    icon: FileText
  },
  {
    title: "Organização Financeira",
    desc: "Estruturação de fluxos de caixa e controle de despesas para maior rentabilidade.",
    icon: PieChart
  },
  {
    title: "Consultoria Básica",
    desc: "Apoio estratégico para tomada de decisões financeiras fundamentadas.",
    icon: ShieldCheck
  }
];

export default function Services() {
  return (
    <section id="servicos" className="py-24 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold text-brand-green uppercase tracking-[0.2em] mb-4"
          >
            Serviços
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl font-bold text-white"
          >
            Soluções completas para sua gestão financeira.
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-zinc-900/50 p-8 rounded-2xl border border-white/5 hover:border-brand-green/30 transition-all hover:shadow-2xl hover:shadow-emerald-500/5 group"
            >
              <div className="w-14 h-14 bg-zinc-800 rounded-xl shadow-sm flex items-center justify-center mb-6 border border-white/5 group-hover:bg-brand-green group-hover:text-black transition-colors">
                <service.icon className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold text-white mb-4 tracking-tight">{service.title}</h4>
              <p className="text-zinc-400 leading-relaxed text-sm">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
