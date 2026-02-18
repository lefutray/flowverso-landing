import { useState } from 'react';
import { Play, Pause, Headphones, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { ScrollReveal } from './ScrollReveal';
import { songs } from '../mock';

const formatPlays = (num) => {
  if (num >= 1000) return `${(num / 1000).toFixed(1)}k`;
  return num.toString();
};

export const SongsSection = () => {
  const [playing, setPlaying] = useState(null);
  const [progress, setProgress] = useState({});

  const togglePlay = (id) => {
    if (playing === id) {
      setPlaying(null);
    } else {
      setPlaying(id);
      // Simulate progress
      let p = 0;
      const interval = setInterval(() => {
        p += 2;
        if (p >= 100) {
          clearInterval(interval);
          setPlaying(null);
          setProgress((prev) => ({ ...prev, [id]: 0 }));
        } else {
          setProgress((prev) => ({ ...prev, [id]: p }));
        }
      }, 200);
    }
  };

  return (
    <section id="canciones" className="relative py-24 sm:py-32">
      {/* Background */}
      <div className="absolute inset-0 bg-[#0F172A]" />
      {/* Subtle top/bottom blending */}
      <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-[#121217] to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#121217] to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-16">
          <p className="text-[#8ED1FC] text-sm font-semibold tracking-widest uppercase mb-3">Portafolio</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4">
            Canciones
          </h2>
          <p className="text-white/50 max-w-xl mx-auto text-base sm:text-lg">
            Escucha nuestros covers más populares creados con IA.
          </p>
        </ScrollReveal>

        {/* Songs Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          {songs.map((song, idx) => (
            <ScrollReveal key={song.id} delay={idx * 80}>
              <div className="glass-card glass-card-hover overflow-hidden group">
                {/* Album Art Gradient */}
                <div className={`h-40 bg-gradient-to-br ${song.gradient} relative flex items-center justify-center`}>
                  <div className="absolute inset-0 bg-black/20" />
                  {/* Play Button */}
                  <button
                    onClick={() => togglePlay(song.id)}
                    className="relative z-10 w-14 h-14 rounded-full bg-white/10 backdrop-blur-lg border border-white/20 flex items-center justify-center hover:bg-white/20 hover:scale-110 transition-all duration-300"
                  >
                    {playing === song.id ? (
                      <Pause className="w-6 h-6 text-white" />
                    ) : (
                      <Play className="w-6 h-6 text-white ml-1" />
                    )}
                  </button>

                  {/* Equalizer when playing */}
                  {playing === song.id && (
                    <div className="absolute bottom-3 left-3 flex items-end gap-[3px] h-5">
                      {[0, 0.2, 0.1, 0.3, 0.15].map((d, i) => (
                        <div
                          key={i}
                          className="w-[3px] bg-white rounded-full"
                          style={{
                            animation: `equalizer 0.6s ease-in-out ${d}s infinite alternate`,
                          }}
                        />
                      ))}
                    </div>
                  )}

                  {/* Duration */}
                  <span className="absolute bottom-3 right-3 text-white/70 text-xs font-medium bg-black/30 backdrop-blur-sm px-2 py-1 rounded">
                    {song.duration}
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="h-[2px] bg-white/5">
                  <div
                    className="h-full bg-[#0067FF] transition-all duration-200"
                    style={{ width: `${playing === song.id ? (progress[song.id] || 0) : 0}%` }}
                  />
                </div>

                {/* Info */}
                <div className="p-5">
                  <h3 className="text-white font-semibold text-base mb-1 truncate">{song.title}</h3>
                  <p className="text-[#8ED1FC]/70 text-sm mb-3">{song.artist}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-white/30 text-xs font-medium bg-white/5 px-3 py-1 rounded-full">
                      {song.genre}
                    </span>
                    <span className="flex items-center gap-1 text-white/30 text-xs">
                      <Headphones className="w-3 h-3" />
                      {formatPlays(song.plays)}
                    </span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* CTA */}
        <ScrollReveal className="text-center">
          <a href="#pedidos">
            <Button className="bg-[#0067FF] hover:bg-[#0055dd] text-white text-base px-8 py-5 rounded-xl transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,103,255,0.4)] border-0 font-semibold">
              ¿Quieres un cover así? Pídelo ahora
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
};
