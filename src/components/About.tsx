import { Sparkle, ShieldCheck, Heart, Users, Flame } from "lucide-react";
import { motion } from "motion/react";

export default function About() {
  const values = [
    {
      icon: <ShieldCheck className="w-5 h-5 text-emerald-400" />,
      title: "100% Fresh & Authentic",
      desc: "No artificial artificials here! We squeeze real lemons, blend genuine fruit pulp, and brew rich espresso to keep your tastebuds bursting."
    },
    {
      icon: <Users className="w-5 h-5 text-purple-400" />,
      title: "Karachi's Late-Night Lounge",
      desc: "Open from 5 PM to 4 AM. Whether you are returning from a late office shift, studying for exams, or hanging with friends, we are your social spot."
    },
    {
      icon: <Heart className="w-5 h-5 text-rose-400" />,
      title: "Vibe & Community",
      desc: "Designed for the youth, late-night car chats, and spontaneous drive-through orders. It's more than a drink; it's a Karachi ritual."
    },
    {
      icon: <Flame className="w-5 h-5 text-amber-500" />,
      title: "Unbeatable Flavors",
      desc: "From the spicy touch on our local Mango Tango slush to the sweet decadent layers of our Nutella bubble waffle, each recipe is uniquely crafted."
    }
  ];

  return (
    <section id="about" className="py-24 bg-zinc-950 border-t border-zinc-900 relative overflow-hidden">
      {/* Decorative Blur Spheres */}
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-purple-600/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/3 right-0 w-80 h-80 bg-rose-500/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Story Copy */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-1.5 bg-rose-500/10 text-rose-400 border border-rose-500/20 px-3 py-1 rounded-full text-xs font-mono font-medium uppercase tracking-wider">
              <Sparkle size={12} className="fill-rose-400/20 animate-spin-slow" />
              Who We Are
            </div>
            
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-white leading-tight">
              SODA PUNCH IS KARACHI’S ULTIMATE LATE-NIGHT SHAKEUP.
            </h2>
            
            <p className="text-base text-zinc-300 leading-relaxed">
              Founded in 2026, Soda Punch was born out of a simple craving: a late-night spot in North Nazimabad that serves high-energy, premium-crafted beverages without the fine-dining fuss or steep prices. We wanted a place with bright colors, energetic music, and drinks that actually pack a punch.
            </p>
            
            <p className="text-base text-zinc-300 leading-relaxed">
              Nestled right in Block L, North Nazimabad, we are the designated stop for night owls. Whether you are pulling up for a quick drive-through, ordering muddled mojitos straight to your passenger seat, or digging into fresh warm bubble waffles at midnight, we bring you fresh, crisp, thirst-quenching flavors until 4:00 AM daily.
            </p>

            <div className="bg-zinc-900/60 border border-zinc-800 p-5 rounded-2xl space-y-3">
              <h4 className="font-display font-semibold text-white text-base">
                🌙 The Night Owls Agreement
              </h4>
              <p className="text-sm text-zinc-400 leading-relaxed">
                "We promise never to water down your slush, always use real ingredients in our sodas, and remain open and buzzing until 4:00 AM — because Karachi never sleeps, and neither should your flavor craving."
              </p>
            </div>
          </div>

          {/* Right Column: Values & Quick Cards */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {values.map((val, idx) => (
                <motion.div
                  key={val.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="bg-zinc-900/40 hover:bg-zinc-900 border border-zinc-800/80 p-5 rounded-2xl hover:border-zinc-700/50 transition-all duration-300"
                >
                  <div className="p-2.5 rounded-xl bg-zinc-950 border border-zinc-800 w-fit mb-4">
                    {val.icon}
                  </div>
                  <h3 className="font-display font-bold text-lg text-white mb-2">
                    {val.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {val.desc}
                  </p>
                </motion.div>
              ))}
            </div>
            
            {/* Simple banner below grid */}
            <div className="mt-6 p-4 bg-gradient-to-r from-rose-500/10 to-purple-600/10 border border-rose-500/20 rounded-2xl text-center">
              <span className="text-xs font-mono text-zinc-300">
                ⭐ Rated <strong className="text-white">4.2 / 5.0</strong> by 500+ late-night visitors from North Nazimabad Town.
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
