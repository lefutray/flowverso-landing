import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from './ui/button';

const WAVE_BARS = 60;
const waveDelays = Array.from({ length: WAVE_BARS }, (_, i) => i * 0.06);

export const HeroSection = () => {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Layer */}
      <div className="absolute inset-0 bg-[#121217]">
        {/* Radial gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(29,29,34,1)_0%,_rgba(18,18,23,1)_70%)]" />

        {/* Animated blobs */}
        <div
          className="absolute top-[15%] left-[20%] w-[500px] h-[500px] rounded-full opacity-[0.07] blur-[130px]"
          style={{ background: '#0067FF', animation: 'blobFloat 10s ease-in-out infinite' }}
        />
        <div
          className="absolute bottom-[20%] right-[15%] w-[400px] h-[400px] rounded-full opacity-[0.05] blur-[120px]"
          style={{ background: '#8ED1FC', animation: 'blobFloat 12s ease-in-out infinite 3s' }}
        />
        <div
          className="absolute top-[60%] left-[50%] w-[300px] h-[300px] rounded-full opacity-[0.04] blur-[100px]"
          style={{ background: '#0067FF', animation: 'blobFloat 8s ease-in-out infinite 5s' }}
        />

        {/* Audio wave at bottom */}
        <div className="absolute bottom-0 left-0 right-0 flex items-end justify-center gap-[3px] h-36 opacity-[0.12] pointer-events-none">
          {waveDelays.map((delay, i) => (
            <div
              key={i}
              className="w-[2px] rounded-full bg-gradient-to-t from-[#0067FF] to-[#8ED1FC]"
              style={{
                height: '100%',
                animation: `audioWave 1.6s ease-in-out ${delay}s infinite`,
                transformOrigin: 'bottom',
              }}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-6 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[rgba(29,29,34,0.6)] backdrop-blur-xl border border-[rgba(142,209,252,0.2)] mb-8 animate-fadeInUp">
          <Sparkles className="w-4 h-4 text-[#8ED1FC]" />
          <span className="text-sm text-[#8ED1FC] font-medium">Covers con Inteligencia Artificial</span>
        </div>

        {/* Title */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-[1.1] mb-6 animate-fadeInUp" style={{ animationDelay: '0.15s' }}>
          Tu Canción Favorita,{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0067FF] to-[#8ED1FC]">
            Reinventada con IA
          </span>
        </h1>

        {/* Subtitle */}
        <p
          className="text-base sm:text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed animate-fadeInUp"
          style={{ animationDelay: '0.3s' }}
        >
          Transformamos cualquier canción en un cover personalizado con la voz
          del artista que elijas. Cualquier género. Cualquier estilo.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fadeInUp" style={{ animationDelay: '0.45s' }}>
          <a href="#pedidos">
            <Button className="bg-[#0067FF] hover:bg-[#0055dd] text-white text-base sm:text-lg px-8 py-6 rounded-xl transition-all duration-300 hover:shadow-[0_0_40px_rgba(0,103,255,0.45)] hover:scale-[1.03] border-0 font-semibold">
              Pide tu Cover — desde $10 USD
            </Button>
          </a>
          <a
            href="#club-fans"
            className="flex items-center gap-2 text-[#8ED1FC] hover:text-white transition-colors duration-300 text-base font-medium group"
          >
            Conoce el Club de Fans
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </a>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#121217] to-transparent pointer-events-none" />
    </section>
  );
};
