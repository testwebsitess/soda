import { Sparkles, Phone, ShoppingBag, ArrowRight } from "lucide-react";
import { motion } from "motion/react";

interface HeroProps {
  onOrderClick: () => void;
  isOpen: boolean;
}

export default function Hero({ onOrderClick, isOpen }: HeroProps) {
  // Signature featured drinks to display in the hero section
  const featuredDrinks = [
    {
      name: "Signature Blueberry Soda",
      tag: "Best Seller",
      desc: "Fresh muddled blueberries, lime, soda & lots of ice.",
      price: "Rs 350",
      color: "from-purple-600 to-indigo-700",
      image: "/src/assets/images/blueberry_soda_1784029325062.jpg"
    },
    {
      name: "Velvety Piña Colada",
      tag: "Creamy Bliss",
      desc: "Rich coconut milk, pineapple juice, double ice.",
      price: "Rs 450",
      color: "from-yellow-500 to-amber-600",
      image: "/src/assets/images/pina_colada_1784029347907.jpg"
    },
    {
      name: "Nutella Overload Waffle",
      tag: "Late-Night Snack",
      desc: "Fresh bubble waffle smothered in genuine Nutella.",
      price: "Rs 450",
      color: "from-rose-500 to-pink-600",
      image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=400&q=80"
    }
  ];

  const handleScrollToMenu = () => {
    const element = document.getElementById("menu");
    if (element) {
      const yOffset = -80; 
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-center pt-24 pb-16 overflow-hidden">
      {/* Visual Background with custom generated asset */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/soda_punch_hero_1784029308393.jpg"
          alt="Soda Punch vibrant late-night bar atmosphere"
          className="w-full h-full object-cover opacity-35 filter brightness-[0.4]"
          referrerPolicy="no-referrer"
        />
        {/* Neon Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/70 to-transparent"></div>
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full h-full flex flex-col justify-center">
        {/* Late Night Status Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 self-start bg-zinc-900/90 border border-zinc-800 backdrop-blur-md px-4 py-2 rounded-full mb-6"
        >
          <Sparkles className="text-yellow-400 w-4 h-4 animate-spin-slow" />
          <span className="text-xs font-mono font-medium tracking-wide text-zinc-300">
            Karachi's Late-Night Drink Spot: <span className="text-rose-400 font-bold">5:00 PM – 4:00 AM</span>
          </span>
          {isOpen ? (
            <span className="text-[10px] font-mono bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded-full ml-1">
              OPEN NOW
            </span>
          ) : (
            <span className="text-[10px] font-mono bg-rose-500/20 text-rose-400 border border-rose-500/30 px-2 py-0.5 rounded-full ml-1">
              OPENS 5 PM
            </span>
          )}
        </motion.div>

        {/* Main Hero Copy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-5xl sm:text-6xl md:text-7xl font-display font-black tracking-tight leading-[0.95]"
            >
              VIBRANT FLAVORS.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-pink-500 to-purple-500">
                PLAYFUL ENERGY.
              </span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-lg md:text-xl text-zinc-300 max-w-xl font-normal leading-relaxed"
            >
              Skip the ordinary. At <strong className="text-white">Soda Punch</strong>, we mix up handcrafted sodas, ice-cold slushes, and creamy mocktails loaded with fresh ingredients, open every single day into the early morning hours.
            </motion.p>

            {/* CTAs */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-wrap gap-4 pt-2"
            >
              {/* Main Order CTA */}
              <button
                onClick={onOrderClick}
                className="group relative inline-flex items-center justify-center gap-2 bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white font-semibold px-8 py-4 rounded-xl shadow-lg shadow-rose-500/20 transition-all duration-300 hover:scale-[1.02] cursor-pointer"
              >
                Order Now
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>

              {/* WhatsApp Direct */}
              <a
                href="https://wa.me/923001234567?text=Hi%20Soda%20Punch!%20I'd%20like%20to%20place%20an%20order."
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-zinc-900 hover:bg-zinc-800 text-emerald-400 hover:text-emerald-300 border border-emerald-500/30 px-6 py-4 rounded-xl font-semibold transition-all hover:scale-[1.02]"
              >
                <Phone size={18} className="fill-emerald-400/10" />
                WhatsApp Order
              </a>

              {/* Foodpanda CTA */}
              <a
                href="https://www.foodpanda.pk"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-zinc-900 hover:bg-zinc-800 text-pink-400 hover:text-pink-300 border border-pink-500/30 px-6 py-4 rounded-xl font-semibold transition-all hover:scale-[1.02]"
              >
                <ShoppingBag size={18} />
                Foodpanda
              </a>
            </motion.div>

            {/* Quick Badges */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex items-center gap-6 pt-4 border-t border-zinc-900/80 max-w-lg"
            >
              <div>
                <div className="text-2xl font-bold font-display text-rose-400">Rs 300+</div>
                <div className="text-xs text-zinc-400 font-mono">Highly Affordable</div>
              </div>
              <div className="w-px h-8 bg-zinc-800"></div>
              <div>
                <div className="text-2xl font-bold font-display text-purple-400">4.2 ★</div>
                <div className="text-xs text-zinc-400 font-mono">Customer Rating</div>
              </div>
              <div className="w-px h-8 bg-zinc-800"></div>
              <div>
                <div className="text-2xl font-bold font-display text-lime-400">100%</div>
                <div className="text-xs text-zinc-400 font-mono">Fresh Ingredients</div>
              </div>
            </motion.div>
          </div>

          {/* Featured Cards Showcase (Right Column) */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            <div className="absolute -inset-4 bg-gradient-to-r from-rose-500 to-purple-600 rounded-2xl opacity-10 blur-xl"></div>
            <div className="relative space-y-4">
              <h3 className="text-xs font-mono uppercase tracking-widest text-zinc-400 px-1">
                🔥 Signature Picks
              </h3>
              
              <div className="space-y-3">
                {featuredDrinks.map((drink, i) => (
                  <motion.div
                    key={drink.name}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 + (i * 0.1) }}
                    className="flex items-center gap-4 bg-zinc-900/95 border border-zinc-800/80 p-3 rounded-xl hover:border-rose-500/40 transition-all duration-300 group hover:translate-x-1"
                  >
                    <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-zinc-950 border border-zinc-800">
                      <img
                        src={drink.image}
                        alt={drink.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    
                    <div className="flex-grow min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-mono tracking-wider font-semibold text-rose-400 uppercase">
                          {drink.tag}
                        </span>
                        <span className="text-xs font-bold text-zinc-100 font-mono">
                          {drink.price}
                        </span>
                      </div>
                      <h4 className="text-sm font-semibold text-white truncate font-display group-hover:text-rose-400 transition-colors">
                        {drink.name}
                      </h4>
                      <p className="text-[11px] text-zinc-400 truncate mt-0.5">
                        {drink.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* View Full Menu Inline Shortcut */}
              <button
                onClick={handleScrollToMenu}
                className="w-full py-2.5 text-center text-xs font-semibold text-zinc-400 hover:text-white bg-zinc-900/50 hover:bg-zinc-900 border border-zinc-800 hover:border-zinc-700 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                View Full Menu
                <ArrowRight size={12} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
