import { MessageCircle } from 'lucide-react';

export const WhatsAppButton = () => {
  return (
    <a
      href="https://wa.me/message/flowverso"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#0067FF] flex items-center justify-center shadow-[0_4px_24px_rgba(0,103,255,0.4)] hover:shadow-[0_4px_32px_rgba(0,103,255,0.6)] hover:scale-110 transition-all duration-300 group"
      aria-label="Chat por WhatsApp"
    >
      <MessageCircle className="w-6 h-6 text-white group-hover:scale-110 transition-transform duration-300" />
      {/* Pulse ring */}
      <span className="absolute inset-0 rounded-full bg-[#0067FF] animate-whatsappPulse" />
    </a>
  );
};
