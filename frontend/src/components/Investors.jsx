import { TrendingUp, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { ScrollReveal } from './ScrollReveal';

export const Investors = () => {
  const metrics = [
    { label: 'Ingresos mensuales recurrentes', value: '$4.2K+' },
    { label: 'Tasa de crecimiento mensual', value: '32%' },
    { label: 'Usuarios activos', value: '1,250+' },
  ];

  return (
    <section id="invertir" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 bg-[#0F172A]" />
      <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-[#121217] to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#121217] to-transparent" />

      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="glass-card p-8 sm:p-12 border-[rgba(142,209,252,0.12)]">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-[#0067FF]/10 border border-[#0067FF]/20 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-[#0067FF]" />
              </div>
              <p className="text-[#0067FF] font-semibold text-sm uppercase tracking-wider">Inversionistas</p>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
              Flowverso está creciendo. ¿Quieres ser parte?
            </h2>

            <p className="text-white/50 text-base sm:text-lg leading-relaxed mb-8 max-w-2xl">
              Nos posicionamos en el mercado de música generada con IA con un modelo de ingresos recurrentes
              (suscripciones + pedidos) y una comunidad activa en constante crecimiento.
            </p>

            {/* Metrics */}
            <div className="grid grid-cols-3 gap-4 mb-10">
              {metrics.map((m) => (
                <div key={m.label} className="text-center p-4 rounded-xl bg-white/[0.03] border border-white/5">
                  <p className="text-2xl sm:text-3xl font-extrabold text-white mb-1">{m.value}</p>
                  <p className="text-white/30 text-xs sm:text-sm">{m.label}</p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <a href="mailto:inversiones@flowverso.ai?subject=Solicitud%20Deck%20de%20Inversi%C3%B3n">
              <Button className="bg-[#0067FF] hover:bg-[#0055dd] text-white text-base px-8 py-6 rounded-xl transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,103,255,0.4)] border-0 font-semibold">
                Solicitar Deck de Inversión
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
