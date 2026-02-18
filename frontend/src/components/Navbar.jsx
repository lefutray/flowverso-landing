import { useState, useEffect } from 'react';
import { Menu, Zap } from 'lucide-react';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from './ui/sheet';
import { navLinks } from '../mock';

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[rgba(18,18,23,0.88)] backdrop-blur-xl border-b border-[rgba(142,209,252,0.08)] shadow-[0_4px_30px_rgba(0,103,255,0.06)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a href="#inicio" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-[#0067FF] flex items-center justify-center group-hover:shadow-[0_0_20px_rgba(0,103,255,0.5)] transition-shadow duration-300">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="text-xl font-bold text-white tracking-tight">
              Flow<span className="text-[#0067FF]">verso</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-white/50 hover:text-white transition-colors duration-300 relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-[#0067FF] after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <a href="#pedidos">
              <Button className="bg-[#0067FF] hover:bg-[#0055dd] text-white text-sm px-5 py-2 rounded-lg transition-all duration-300 hover:shadow-[0_0_24px_rgba(0,103,255,0.45)] border-0">
                Pide tu Cover
              </Button>
            </a>
          </div>

          {/* Mobile Menu */}
          <div className="lg:hidden">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <button className="text-white/70 hover:text-white p-2 transition-colors">
                  <Menu className="w-6 h-6" />
                </button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="bg-[#121217]/95 backdrop-blur-2xl border-l border-[rgba(142,209,252,0.1)] w-[280px] p-0"
              >
                <SheetTitle className="sr-only">Menú de navegación</SheetTitle>
                <div className="flex flex-col gap-1 mt-12 px-6">
                  {navLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="text-lg text-white/60 hover:text-white py-3 border-b border-white/5 transition-colors duration-300"
                    >
                      {link.label}
                    </a>
                  ))}
                  <a href="#pedidos" onClick={() => setOpen(false)} className="mt-6">
                    <Button className="bg-[#0067FF] hover:bg-[#0055dd] text-white w-full rounded-lg py-5 transition-all duration-300">
                      Pide tu Cover
                    </Button>
                  </a>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
};
