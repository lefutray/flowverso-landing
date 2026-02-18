import { Zap, Youtube, Instagram, Music, MessageCircle } from 'lucide-react';
import { footerLinks } from '../mock';

const socialLinks = [
  { icon: Instagram, label: 'Instagram', href: '#' },
  { icon: Youtube, label: 'YouTube', href: '#' },
  { icon: Music, label: 'TikTok', href: '#' },
  { icon: MessageCircle, label: 'WhatsApp', href: '#' },
];

export const Footer = () => {
  return (
    <footer className="relative bg-[#121217] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#0067FF] flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-bold text-white">
                Flow<span className="text-[#0067FF]">verso</span>
              </span>
            </div>
            <p className="text-white/30 text-sm leading-relaxed mb-4 max-w-xs">
              Reinventamos la música con inteligencia artificial. Covers personalizados, educación y comunidad.
            </p>
            <p className="text-white/20 text-xs">
              Powered by <span className="text-white/40 font-semibold">FlowGPT</span>
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Navegación</h4>
            <div className="grid grid-cols-2 gap-2">
              {footerLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-white/30 hover:text-white/70 text-sm py-1 transition-colors duration-300"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Síguenos</h4>
            <div className="flex gap-3">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/8 flex items-center justify-center hover:bg-[#0067FF]/10 hover:border-[#0067FF]/30 transition-all duration-300 group"
                  aria-label={s.label}
                >
                  <s.icon className="w-4 h-4 text-white/30 group-hover:text-[#0067FF] transition-colors duration-300" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/20 text-sm">
            © 2025 Flowverso. Todos los derechos reservados.
          </p>
          <p className="text-[#364151] text-xs">
            Hecho con IA y pasión por la música
          </p>
        </div>
      </div>
    </footer>
  );
};
