import { useState, useEffect } from "react";
import { REVIEWS } from "../data";
import { Star, ChevronLeft, ChevronRight, MessageSquare, Quote } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function ReviewsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  // Auto-play timer for reviews
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev === REVIEWS.length - 1 ? 0 : prev + 1));
    }, 6000); // changes every 6 seconds

    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? REVIEWS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === REVIEWS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="reviews" className="py-24 bg-zinc-950 border-t border-zinc-900 relative overflow-hidden">
      {/* Decorative Blur Spheres */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-rose-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-purple-600/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 bg-rose-500/10 text-rose-400 border border-rose-500/20 px-3 py-1 rounded-full text-xs font-mono font-medium uppercase tracking-wider">
            <MessageSquare size={12} className="text-rose-400" />
            Word On The Street
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-white">
            WHAT THE PUNCH FAM SAYS
          </h2>
          
          <p className="text-sm sm:text-base text-zinc-400">
            Don't just take our word for it. Here is what late-night visitors from North Nazimabad Town love most about our fresh flavors and energy.
          </p>
        </div>

        {/* Carousel Frame */}
        <div className="max-w-3xl mx-auto relative px-4 sm:px-12">
          
          {/* Quote Graphic Backing */}
          <div className="absolute -top-10 left-6 text-zinc-900/60 font-black text-9xl leading-none select-none -z-10 font-display">
            “
          </div>

          <div className="min-h-[280px] sm:min-h-[220px] bg-zinc-900/40 border border-zinc-800/80 p-8 rounded-2xl shadow-xl flex flex-col justify-between relative overflow-hidden backdrop-blur-sm">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35 }}
                className="space-y-4"
              >
                {/* Stars and Rating */}
                <div className="flex items-center gap-1 text-yellow-400">
                  {Array.from({ length: REVIEWS[activeIndex].rating }).map((_, i) => (
                    <Star key={i} size={16} className="fill-yellow-400" />
                  ))}
                  {Array.from({ length: 5 - REVIEWS[activeIndex].rating }).map((_, i) => (
                    <Star key={i} size={16} className="text-zinc-700" />
                  ))}
                </div>

                {/* Comment quote text */}
                <p className="text-zinc-200 text-base sm:text-lg leading-relaxed italic">
                  "{REVIEWS[activeIndex].comment}"
                </p>

                {/* Author Info */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pt-4 border-t border-zinc-900">
                  <div>
                    <h4 className="text-white font-display font-bold text-base">
                      {REVIEWS[activeIndex].name}
                    </h4>
                    <span className="text-[11px] text-zinc-500 font-mono">
                      Visited: {REVIEWS[activeIndex].date}
                    </span>
                  </div>
                  
                  {/* Ordered Drink Info badge */}
                  <div className="bg-rose-500/10 border border-rose-500/20 rounded-full px-3 py-1 w-fit">
                    <span className="text-xs font-mono text-rose-300">
                      Ordered: {REVIEWS[activeIndex].drinkOrdered}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Left / Right Button Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={handlePrev}
              className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white transition-all cursor-pointer hover:scale-105"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={20} />
            </button>

            {/* Slider Dots indicators */}
            <div className="flex items-center gap-2">
              {REVIEWS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                    activeIndex === i ? "bg-rose-500 w-6" : "bg-zinc-800 hover:bg-zinc-700"
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                ></button>
              ))}
            </div>

            <button
              onClick={handleNext}
              className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white transition-all cursor-pointer hover:scale-105"
              aria-label="Next testimonial"
            >
              <ChevronRight size={20} />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
