import { motion } from "motion/react";

const projects = [
  {
    name: "Balanço Financeiro",
    desc: "Relatórios de fechamento mensal e anual com análise de indicadores."
  },
  {
    name: "Lançamento no Razão",
    desc: "Controle meticuloso de entradas e saídas seguindo normativos contábeis."
  },
  {
    name: "Controle Financeiro",
    desc: "Implementação de sistemas de gestão de tesouraria para autônomos e PMEs."
  }
];

export default function Projects() {
  return (
    <section id="projetos" className="py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <motion.h2 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-sm font-bold text-brand-green uppercase tracking-[0.2em] mb-4"
        >
          Projetos Atuais
        </motion.h2>
        <h3 className="text-4xl font-bold text-white mb-16">O que tenho feito.</h3>

        <div className="max-w-4xl mx-auto space-y-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-zinc-900 border border-white/5 p-8 rounded-2xl flex flex-col md:flex-row md:items-center justify-between text-left group hover:border-brand-green transition-colors"
            >
              <div>
                <h4 className="text-xl font-bold text-white mb-2">{project.name}</h4>
                <p className="text-zinc-400 italic leading-relaxed">{project.desc}</p>
              </div>
              <div className="mt-4 md:mt-0 flex items-center text-brand-green font-bold text-sm tracking-widest uppercase">
                Em execução
                <span className="ml-2 w-2 h-2 rounded-full bg-brand-green animate-pulse" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
