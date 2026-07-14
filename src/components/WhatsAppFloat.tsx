import { Phone } from "lucide-react";
import { motion } from "motion/react";

export default function WhatsAppFloat() {
  const whatsappUrl = "https://wa.me/923001234567?text=Hi%20Soda%20Punch!%20I'd%20like%20to%20place%20an%20order.";

  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center group">
      {/* Tooltip on Hover */}
      <div className="mr-3 bg-zinc-900 border border-zinc-800 text-emerald-400 font-mono text-xs font-bold px-3 py-2 rounded-xl shadow-xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-x-2 group-hover:translate-x-0">
        Order on WhatsApp!
      </div>

      {/* Floating pulsing button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-lg shadow-emerald-500/30 hover:scale-110 active:scale-95 transition-all cursor-pointer"
        aria-label="Order on WhatsApp"
      >
        {/* Pulsing Backlight Ring */}
        <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-25"></span>
        
        {/* WhatsApp Phone icon */}
        <Phone size={24} className="fill-white/10" />
      </a>
    </div>
  );
}
