import { Instagram, Copyright } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start">
            <h2 className="text-xl font-bold text-brand-green mb-2">João Umue</h2>
            <p className="text-zinc-500 text-sm">Contabilidade & Finanças</p>
          </div>

          <div className="flex gap-6">
            <a 
              href="https://www.instagram.com/iamhusseinmiguel10/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-10 h-10 bg-zinc-900 border border-white/5 rounded-full flex items-center justify-center hover:border-brand-green hover:text-brand-green transition-all text-white"
            >
              <Instagram className="w-5 h-5" />
            </a>
          </div>

          <div className="flex flex-col items-center md:items-end gap-2 text-zinc-600 text-sm">
            <div className="flex items-center gap-2">
              <Copyright className="w-4 h-4" />
              <span>2026 João Umue. Todos os direitos reservados.</span>
            </div>
            <p className="text-zinc-700 text-xs font-medium uppercase tracking-[0.1em]">
              Criador do sistema: Lourenço Umue
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
