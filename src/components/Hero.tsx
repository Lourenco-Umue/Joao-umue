import { motion } from "motion/react";
import { ArrowRight, MessageCircle } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[#050505]">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-light/50 -z-10 skew-x-[-12deg] translate-x-1/2" />
      
      <div className="max-w-7xl mx-auto px-6 w-full flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 text-brand-green text-xs font-bold uppercase tracking-widest mb-8 border border-emerald-500/20">
            <span className="w-2 h-2 rounded-full bg-brand-green animate-pulse" />
            Especialista em Contabilidade e Finanças
          </div>
          
          <h1 className="text-7xl md:text-9xl font-bold text-white leading-[1.1] tracking-tighter mb-10">
            João Umue
          </h1>
          
          <p className="text-xl md:text-2xl text-zinc-400 max-w-2xl mx-auto mb-12 leading-relaxed font-light">
            Transformando complexidade em clareza financeira com rigor e transparência. Organização, balanços e consultoria estratégica para o seu crescimento.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a
              href="#servicos"
              className="flex items-center justify-center gap-3 bg-brand-green text-black px-10 py-5 rounded-2xl font-bold hover:bg-emerald-400 transition-all shadow-xl shadow-emerald-500/20 group text-lg"
            >
              Ver Serviços
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="https://wa.me/244943954923"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-zinc-900 border border-white/10 text-white px-10 py-5 rounded-2xl font-bold hover:bg-zinc-800 transition-all text-lg"
            >
              <MessageCircle className="w-6 h-6 text-brand-green" />
              WhatsApp
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
