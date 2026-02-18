import { Check, Crown } from 'lucide-react';
import { Button } from './ui/button';
import { ScrollReveal } from './ScrollReveal';
import { fanClubBenefits } from '../mock';

export const FanClub = () => {
  return (
    <section id="club-fans" className="relative py-24 sm:py-32">
      {/* Background */}
      <div className="absolute inset-0 bg-[#121217]" />
      {/* Glow blob */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-[0.04] blur-[140px]"
        style={{ background: '#0067FF' }}
      />

      <div className="relative z-10 max-w-3xl mx-auto px-5 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="glass-card p-8 sm:p-12 border-[rgba(0,103,255,0.2)] shadow-[0_0_50px_rgba(0,103,255,0.08)] relative overflow-hidden">
            {/* Corner glow */}
            <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-[#0067FF] opacity-[0.08] blur-[60px]" />

            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0067FF]/10 border border-[#0067FF]/20 mb-6">
              <Crown className="w-4 h-4 text-[#0067FF]" />
              <span className="text-sm text-[#0067FF] font-semibold">Fan-Base · $9.99/mes</span>
            </div>

            {/* Title */}
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">
              Únete al Club de Fans
            </h2>
            <p className="text-white/50 text-base sm:text-lg mb-8 max-w-lg">
              ¿Te gusta nuestro contenido? Obtén beneficios exclusivos por menos de lo que cuesta un café semanal.
            </p>

            {/* Benefits */}
            <ul className="space-y-4 mb-10">
              {fanClubBenefits.map((benefit, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#8ED1FC]/10 border border-[#8ED1FC]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-[#8ED1FC]" />
                  </div>
                  <span className="text-white/70 text-base">{benefit}</span>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <a href="#">
              <Button className="bg-[#0067FF] hover:bg-[#0055dd] text-white text-base px-8 py-6 rounded-xl transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,103,255,0.45)] w-full sm:w-auto border-0 font-semibold">
                Unirme al Club — $9.99/mes
              </Button>
            </a>

            {/* Reinforcement */}
            <p className="text-white/30 text-sm mt-4">
              Tu primer cover gratis ya paga la suscripción.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
