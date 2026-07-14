import { MapPin, Clock, Compass, Phone, Sparkle, ExternalLink } from "lucide-react";
import { motion } from "motion/react";

export default function LocationSection() {
  const directionsUrl = "https://www.google.com/maps/dir/?api=1&destination=24.9390258,67.0528455";

  return (
    <section id="location" className="py-24 bg-zinc-950 border-t border-zinc-900 relative overflow-hidden">
      {/* Decorative Blurs */}
      <div className="absolute top-1/4 right-10 w-80 h-80 bg-purple-600/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 left-10 w-80 h-80 bg-rose-500/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 bg-rose-500/10 text-rose-400 border border-rose-500/20 px-3 py-1 rounded-full text-xs font-mono font-medium uppercase tracking-wider">
            <MapPin size={12} className="text-rose-400" />
            Where to Find Us
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-white">
            LOCATION & HOURS
          </h2>
          
          <p className="text-sm sm:text-base text-zinc-400">
            Conveniently situated in North Nazimabad's buzzing food scene. Drive by for quick car service or join us inside!
          </p>
        </div>

        {/* Dual Column: map and address */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Coordinates & Address info */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            <div className="space-y-6">
              {/* Address Card */}
              <div className="bg-zinc-900/40 border border-zinc-800/80 p-6 rounded-2xl flex gap-4">
                <div className="p-3 bg-zinc-950 border border-zinc-850 text-rose-400 rounded-xl flex-shrink-0 h-fit">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-white mb-1.5">
                    Our Address
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    Block L, North Nazimabad Town,<br />
                    Karachi, 74600, Pakistan
                  </p>
                  <p className="text-xs text-zinc-500 font-mono mt-2">
                    Coordinates: 24.9390258, 67.0528455
                  </p>
                </div>
              </div>

              {/* Hours Card */}
              <div className="bg-zinc-900/40 border border-zinc-800/80 p-6 rounded-2xl flex gap-4">
                <div className="p-3 bg-zinc-950 border border-zinc-850 text-purple-400 rounded-xl flex-shrink-0 h-fit">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-white mb-1.5">
                    Operating Hours
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed font-semibold">
                    Open Daily: 5:00 PM – 4:00 AM
                  </p>
                  <p className="text-xs text-zinc-400 mt-1">
                    Perfect for late-night coffee, slush cravings, and social car gatherings.
                  </p>
                </div>
              </div>

              {/* Delivery Partner */}
              <div className="bg-zinc-900/40 border border-zinc-800/80 p-6 rounded-2xl flex gap-4">
                <div className="p-3 bg-zinc-950 border border-zinc-850 text-emerald-400 rounded-xl flex-shrink-0 h-fit">
                  <Compass className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-white mb-1.5">
                    Delivery Area
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    Delivering across <strong className="text-white">North Nazimabad, Federal B Area, and Buffer Zone</strong> via Foodpanda and local WhatsApp riders.
                  </p>
                </div>
              </div>
            </div>

            {/* Navigation Button */}
            <a
              href={directionsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-rose-500 to-purple-600 hover:from-rose-600 hover:to-purple-700 text-white font-semibold py-4 px-8 rounded-xl shadow-lg transition-all duration-300 hover:scale-[1.01] cursor-pointer"
            >
              Get Directions on Maps
              <ExternalLink size={16} />
            </a>

          </div>

          {/* Right Column: Google Map Embed */}
          <div className="lg:col-span-7 h-[350px] lg:h-auto min-h-[350px] relative rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl">
            {/* Custom Glowing border */}
            <div className="absolute inset-0 bg-rose-500/5 pointer-events-none"></div>
            
            {/* Standard free Maps embed centered exactly at user coordinates */}
            <iframe
              title="Soda Punch Google Map Karachi"
              src="https://maps.google.com/maps?q=24.9390258,67.0528455&z=16&output=embed"
              className="w-full h-full border-0 grayscale filter invert opacity-80"
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
            
            {/* Floating Marker Badge overlay */}
            <div className="absolute bottom-4 left-4 bg-zinc-950/90 border border-zinc-800/80 px-3 py-2 rounded-xl backdrop-blur-md flex items-center gap-2.5 shadow-lg pointer-events-none">
              <div className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping"></div>
              <span className="text-[11px] font-mono text-zinc-300">
                SODAS • WAFFLES • COFFEE • SLUSHES
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
