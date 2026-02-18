import { useEffect, useRef, useState, useCallback } from 'react';
import { Star, Youtube, Instagram, Music, MessageCircle } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';
import { testimonials, stats } from '../mock';

const iconMap = {
  youtube: Youtube,
  instagram: Instagram,
  music: Music,
  'message-circle': MessageCircle,
};

const platformData = [
  { name: 'YouTube', icon: 'youtube' },
  { name: 'Instagram', icon: 'instagram' },
  { name: 'TikTok', icon: 'music' },
  { name: 'WhatsApp', icon: 'message-circle' },
];

const useCounter = (end, duration = 2000) => {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const frameRef = useRef(null);

  const startCounting = useCallback(() => setStarted(true), []);

  useEffect(() => {
    if (!started) return;
    let startTime = null;
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate);
      }
    };
    frameRef.current = requestAnimationFrame(animate);
    return () => { if (frameRef.current) cancelAnimationFrame(frameRef.current); };
  }, [started, end, duration]);

  return [count, startCounting];
};

const CounterCard = ({ stat }) => {
  const [count, startCounting] = useCounter(stat.value, 2200);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          startCounting();
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.3 }
    );
    const current = ref.current;
    if (current) observer.observe(current);
    return () => { if (current) observer.unobserve(current); };
  }, [startCounting]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-2">
        {count.toLocaleString()}
        <span className="text-[#0067FF]">{stat.suffix}</span>
      </div>
      <p className="text-white/40 text-sm font-medium uppercase tracking-wider">{stat.label}</p>
    </div>
  );
};

export const SocialProof = () => {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="absolute inset-0 bg-[#0F172A]" />
      <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-[#121217] to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#121217] to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Counters */}
        <ScrollReveal className="mb-20">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-6">
            {stats.map((stat) => (
              <CounterCard key={stat.label} stat={stat} />
            ))}
          </div>
        </ScrollReveal>

        {/* Testimonials */}
        <ScrollReveal className="mb-16">
          <h3 className="text-center text-2xl sm:text-3xl font-bold text-white mb-10">
            Lo que dicen nuestros fans
          </h3>
          <div className="grid sm:grid-cols-2 gap-5 max-w-4xl mx-auto">
            {testimonials.map((t, idx) => (
              <ScrollReveal key={t.id} delay={idx * 100}>
                <div className="glass-card glass-card-hover p-6">
                  <div className="flex gap-1 mb-3">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-[#8ED1FC] fill-[#8ED1FC]" />
                    ))}
                  </div>
                  <p className="text-white/60 text-sm leading-relaxed mb-4">"{t.text}"</p>
                  <p className="text-white font-semibold text-sm">{t.name}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </ScrollReveal>

        {/* Platform Icons */}
        <ScrollReveal className="text-center">
          <p className="text-white/30 text-sm mb-6 uppercase tracking-wider font-medium">Encuéntranos en</p>
          <div className="flex items-center justify-center gap-8">
            {platformData.map((p) => {
              const Icon = iconMap[p.icon];
              return (
                <div key={p.name} className="flex flex-col items-center gap-2 group cursor-pointer">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-[#0067FF]/10 group-hover:border-[#0067FF]/30 transition-all duration-300">
                    <Icon className="w-5 h-5 text-white/40 group-hover:text-[#0067FF] transition-colors duration-300" />
                  </div>
                  <span className="text-white/30 text-xs group-hover:text-white/60 transition-colors duration-300">{p.name}</span>
                </div>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
