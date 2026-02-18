import { MessageSquare, Sparkles, Send, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ScrollReveal } from './ScrollReveal';

const steps = [
  {
    icon: MessageSquare,
    number: '01',
    title: 'Describe tu cover',
    description: 'Elige la canción, el género y si quieres voz masculina o femenina.',
  },
  {
    icon: Sparkles,
    number: '02',
    title: 'Nosotros lo creamos',
    description: 'Nuestro equipo produce tu cover personalizado con tecnología IA.',
  },
  {
    icon: Send,
    number: '03',
    title: 'Recíbelo por WhatsApp o Mail',
    description: 'Te enviamos tu cover listo. Si quieres visualizer, elige el plan Premium.',
  },
];

export const HowItWorks = () => {
  return (
    <section id="pedidos" className="relative py-24 sm:py-32">
      {/* Background */}
      <div className="absolute inset-0 bg-[#121217]" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-16">
          <p className="text-[#0067FF] text-sm font-semibold tracking-widest uppercase mb-3">Proceso simple</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4">
            ¿Cómo funciona?
          </h2>
          <p className="text-white/50 max-w-xl mx-auto text-base sm:text-lg">
            Pedir tu cover personalizado es más fácil de lo que piensas.
          </p>
        </ScrollReveal>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-16">
          {steps.map((step, idx) => (
            <ScrollReveal key={step.number} delay={idx * 120}>
              <div className="glass-card glass-card-hover p-8 h-full group">
                {/* Icon */}
                <div className="w-14 h-14 rounded-2xl bg-[#0067FF]/10 border border-[#0067FF]/20 flex items-center justify-center mb-6 group-hover:bg-[#0067FF]/20 group-hover:border-[#0067FF]/30 transition-all duration-300">
                  <step.icon className="w-6 h-6 text-[#0067FF]" />
                </div>
                {/* Number */}
                <span className="text-[#0067FF]/30 text-5xl font-extrabold absolute top-6 right-8 select-none">
                  {step.number}
                </span>
                {/* Text */}
                <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-white/50 leading-relaxed">{step.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Pricing Cards */}
        <ScrollReveal>
          <div className="grid sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {/* Basic */}
            <div className="glass-card glass-card-hover p-8 text-center">
              <h3 className="text-lg font-bold text-white mb-2">Básico</h3>
              <div className="mb-4">
                <span className="text-4xl font-extrabold text-white">$10</span>
                <span className="text-white/40 ml-1 text-sm">USD</span>
              </div>
              <p className="text-white/50 text-sm mb-6">Cover IA personalizado</p>
              <a href="#">
                <Button className="w-full bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-[#0067FF]/40 rounded-xl py-5 transition-all duration-300">
                  Pedir Básico
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </a>
            </div>

            {/* Premium */}
            <div className="glass-card glass-card-hover p-8 text-center relative border-[rgba(142,209,252,0.25)] shadow-[0_0_30px_rgba(0,103,255,0.1)]">
              <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#8ED1FC] text-[#0F172A] border-0 px-4 py-1 text-xs font-bold rounded-full">
                Popular
              </Badge>
              <h3 className="text-lg font-bold text-white mb-2">Premium</h3>
              <div className="mb-4">
                <span className="text-4xl font-extrabold text-white">$15</span>
                <span className="text-white/40 ml-1 text-sm">USD</span>
              </div>
              <p className="text-white/50 text-sm mb-6">Cover IA + Visualizer</p>
              <a href="#">
                <Button className="w-full bg-[#0067FF] hover:bg-[#0055dd] text-white rounded-xl py-5 transition-all duration-300 hover:shadow-[0_0_24px_rgba(0,103,255,0.4)] border-0">
                  Pedir Premium
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
