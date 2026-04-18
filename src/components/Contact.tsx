import { motion } from "motion/react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { FormEvent, useState } from "react";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);
    setError("");

    const form = e.currentTarget; // 🔥 guarda referência aqui

    const formData = new FormData(form);

    const name = formData.get("name");
    const message = formData.get("message");

    try {
      if (!name || !message) {
        throw new Error("Preenche todos os campos");
      }

      // 🔥 EMAILJS SEND (AQUI ESTÁ A LIGAÇÃO REAL)
      await emailjs.send(
        "service_gf170ai",   // <- troca aqui
        "template_k13kmcb",  // <- troca aqui
        {
          from_name: name,
          message: message,
        },
        "5HHNYr3cx3KksNRrx"    // <- troca aqui
      );

      setSuccess(true);
      form.reset(); //
    } catch (err: any) {
      setError(err.message || "Erro ao enviar mensagem");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contacto" className="py-24 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">

          {/* Info Side (SEM MUDANÇA) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-brand-dark p-12 rounded-[2rem] text-white flex flex-col justify-between border border-white/5 shadow-2xl shadow-emerald-950/20"
          >
            <div>
              <h2 className="text-4xl font-bold mb-8">
                Vamos conversar sobre o seu futuro financeiro.
              </h2>

              <div className="space-y-8">
                <div className="flex items-center gap-6">
                  <Mail className="w-6 h-6 text-brand-green" />
                  <div>
                    <p className="text-white/40 text-sm font-bold uppercase tracking-widest">Email</p>
                    <p className="text-lg font-medium">husseinwinner10@gmai.com</p>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <Phone className="w-6 h-6 text-brand-green" />
                  <div>
                    <p className="text-white/40 text-sm font-bold uppercase tracking-widest">WhatsApp</p>
                    <p className="text-lg font-medium">943 954 923</p>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <MapPin className="w-6 h-6 text-brand-green" />
                  <div>
                    <p className="text-white/40 text-sm font-bold uppercase tracking-widest">Localização</p>
                    <p className="text-lg font-medium">Luanda, Angola</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form Side */}
          <div className="py-8">
            <h3 className="text-3xl font-bold text-white mb-8">Envie uma mensagem</h3>

            <form onSubmit={handleSubmit} className="space-y-6">

              <div>
                <label className="block text-sm font-bold text-zinc-400 uppercase tracking-widest mb-2">
                  Nome
                </label>
                <input
                  name="name"
                  type="text"
                  required
                  placeholder="Seu nome completo"
                  className="w-full bg-zinc-900 border border-white/5 rounded-xl px-4 py-4 focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green text-white transition-all outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-zinc-400 uppercase tracking-widest mb-2">
                  Mensagem
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder="Como posso te ajudar?"
                  className="w-full bg-zinc-900 border border-white/5 rounded-xl px-4 py-4 focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green text-white transition-all outline-none resize-none"
                />
              </div>

              {error && (
                <p className="text-red-400 text-sm">{error}</p>
              )}

              {success && (
                <p className="text-green-400 text-sm">
                  Mensagem enviada com sucesso!
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-brand-green text-black font-bold py-5 rounded-xl flex items-center justify-center gap-2 hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/10 active:scale-[0.98]"
              >
                {loading ? "Enviando..." : "Enviar Mensagem"}
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}