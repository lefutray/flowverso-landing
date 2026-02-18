import { useState } from 'react';
import { Check, GraduationCap, Star } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { ScrollReveal } from './ScrollReveal';
import { proProducerBenefits } from '../mock';
import { toast } from 'sonner';

export const University = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      toast.error('Por favor ingresa un email válido');
      return;
    }
    setLoading(true);
    // Mock submission
    setTimeout(() => {
      toast.success('¡Listo! Te enviaremos un video exclusivo pronto.');
      setEmail('');
      setLoading(false);
    }, 800);
  };

  return (
    <section id="mentoria" className="relative py-24 sm:py-32">
      {/* Background */}
      <div className="absolute inset-0 bg-[#121217]" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-16">
          <p className="text-[#8ED1FC] text-sm font-semibold tracking-widest uppercase mb-3">Educación</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4">
            Universidad Flowverso
          </h2>
          <p className="text-white/50 max-w-xl mx-auto text-base sm:text-lg">
            Aprende a producir música con IA de la mano de expertos.
          </p>
        </ScrollReveal>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {/* Pro-Producer Card */}
          <ScrollReveal delay={0}>
            <div className="glass-card glass-card-hover p-8 h-full border-[rgba(0,103,255,0.2)] shadow-[0_0_30px_rgba(0,103,255,0.06)] relative overflow-hidden">
              <div className="absolute -top-16 -right-16 w-32 h-32 rounded-full bg-[#0067FF] opacity-[0.06] blur-[50px]" />
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#0067FF]/10 border border-[#0067FF]/20 flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-[#0067FF]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Pro-Producer</h3>
                  <p className="text-white/40 text-sm">Plan mensual</p>
                </div>
              </div>

              <div className="mb-6">
                <span className="text-4xl font-extrabold text-white">$29.90</span>
                <span className="text-white/40 ml-1">/mes</span>
              </div>

              <ul className="space-y-3 mb-8">
                {proProducerBenefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#0067FF]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-[#0067FF]" />
                    </div>
                    <span className="text-white/60 text-sm">{benefit}</span>
                  </li>
                ))}
              </ul>

              <a href="#">
                <Button className="w-full bg-[#0067FF] hover:bg-[#0055dd] text-white rounded-xl py-5 transition-all duration-300 hover:shadow-[0_0_24px_rgba(0,103,255,0.4)] border-0 font-semibold">
                  Empezar Ahora
                </Button>
              </a>
            </div>
          </ScrollReveal>

          {/* Mentoría VIP Card */}
          <ScrollReveal delay={150}>
            <div className="glass-card glass-card-hover p-8 h-full border-[rgba(142,209,252,0.25)] shadow-[0_0_30px_rgba(142,209,252,0.08)] relative overflow-hidden">
              <div className="absolute -top-16 -right-16 w-32 h-32 rounded-full bg-[#8ED1FC] opacity-[0.06] blur-[50px]" />
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#8ED1FC]/10 border border-[#8ED1FC]/20 flex items-center justify-center">
                  <Star className="w-5 h-5 text-[#8ED1FC]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Mentoría VIP</h3>
                  <p className="text-white/40 text-sm">Asesoría Privada</p>
                </div>
              </div>

              <p className="text-white/60 text-base leading-relaxed mb-6">
                En 2 semanas aprenderás todos los secretos de la producción musical con IA. Plazas limitadas.
              </p>

              <div className="glass-card p-6 mb-6 bg-[rgba(142,209,252,0.03)] border-[rgba(142,209,252,0.1)]">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <Input
                    type="email"
                    placeholder="Tu email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-[#8ED1FC]/40 rounded-xl py-5"
                  />
                  <Button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#8ED1FC]/15 hover:bg-[#8ED1FC]/25 text-[#8ED1FC] border border-[#8ED1FC]/20 hover:border-[#8ED1FC]/40 rounded-xl py-5 transition-all duration-300 font-semibold"
                  >
                    {loading ? 'Enviando...' : 'Quiero saber más'}
                  </Button>
                </form>
              </div>

              <p className="text-white/30 text-sm text-center">
                Te enviaremos un video exclusivo explicando todo lo que aprenderás.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
