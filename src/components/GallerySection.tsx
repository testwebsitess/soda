import React, { useState } from "react";
import { GALLERY_ITEMS } from "../data";
import { X, ChevronLeft, ChevronRight, Eye, Grid } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

type GalleryCategory = "all" | "drinks" | "vibe" | "snacks";

export default function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>("all");
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);

  const categories = [
    { id: "all", label: "All Photos" },
    { id: "drinks", label: "Handcrafted Drinks" },
    { id: "vibe", label: "The Late-Night Vibe" },
    { id: "snacks", label: "Waffles & Munchies" }
  ];

  // Filter items based on selected tab
  const filteredItems = selectedCategory === "all"
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === selectedCategory);

  const openLightbox = (id: string) => {
    // Find index of this item in the filtered items list so we can cycle through filtered list!
    const index = filteredItems.findIndex(item => item.id === id);
    if (index !== -1) {
      setActiveImageIndex(index);
    }
  };

  const closeLightbox = () => {
    setActiveImageIndex(null);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeImageIndex === null) return;
    setActiveImageIndex(prev => 
      prev === 0 ? filteredItems.length - 1 : prev! - 1
    );
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeImageIndex === null) return;
    setActiveImageIndex(prev => 
      prev === filteredItems.length - 1 ? 0 : prev! + 1
    );
  };

  // Keyboard navigation for Lightbox
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (activeImageIndex === null) return;
    if (e.key === "ArrowLeft") handlePrev(e as any);
    if (e.key === "ArrowRight") handleNext(e as any);
    if (e.key === "Escape") closeLightbox();
  };

  return (
    <section 
      id="gallery" 
      className="py-24 bg-zinc-950 border-t border-zinc-900 relative overflow-hidden"
      onKeyDown={handleKeyDown}
      tabIndex={0} // Allows listening for keys
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 bg-rose-500/10 text-rose-400 border border-rose-500/20 px-3 py-1 rounded-full text-xs font-mono font-medium uppercase tracking-wider">
            <Grid size={12} className="text-rose-400" />
            Visual Feast
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-white">
            GALLERY & VIBES
          </h2>
          
          <p className="text-sm sm:text-base text-zinc-400">
            A sneak peek at our sparkling sodas, creamy mocktails, fresh warm waffles, and late-night bar. Click on any picture to view full-screen.
          </p>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setSelectedCategory(cat.id as GalleryCategory);
                  closeLightbox(); // Safety reset
                }}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                  selectedCategory === cat.id
                    ? "bg-rose-500 text-white shadow-md"
                    : "bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 border border-zinc-800"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Image Grid with Animation */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35 }}
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800/60 cursor-pointer shadow-lg hover:border-rose-500/30 transition-all"
                onClick={() => openLightbox(item.id)}
              >
                {/* Image */}
                <img
                  src={item.url}
                  alt={item.title}
                  className="w-full h-full object-cover transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />

                {/* Dark Hover overlay with Eye icon and title */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                  <div className="p-2 bg-rose-500 rounded-full w-fit mb-2 text-white shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <Eye size={16} />
                  </div>
                  <h4 className="text-white font-display font-bold text-sm sm:text-base leading-tight transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                    {item.title}
                  </h4>
                  <p className="text-[10px] text-rose-300 font-mono uppercase tracking-wider mt-0.5 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100">
                    {item.category}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Full Screen Lightbox Modal */}
        <AnimatePresence>
          {activeImageIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-zinc-950/95 backdrop-blur-sm flex items-center justify-center p-4"
              onClick={closeLightbox}
            >
              {/* Close Button */}
              <button
                onClick={closeLightbox}
                className="absolute top-6 right-6 p-2 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer z-50"
                aria-label="Close Lightbox"
              >
                <X size={20} />
              </button>

              {/* Slider Controls */}
              <button
                onClick={handlePrev}
                className="absolute left-4 p-3 rounded-full bg-zinc-900/80 border border-zinc-800/80 text-zinc-400 hover:text-white transition-all cursor-pointer z-10 hover:scale-105"
                aria-label="Previous photo"
              >
                <ChevronLeft size={24} />
              </button>
              
              <button
                onClick={handleNext}
                className="absolute right-4 p-3 rounded-full bg-zinc-900/80 border border-zinc-800/80 text-zinc-400 hover:text-white transition-all cursor-pointer z-10 hover:scale-105"
                aria-label="Next photo"
              >
                <ChevronRight size={24} />
              </button>

              {/* Central Box */}
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                className="relative max-w-4xl w-full max-h-[80vh] flex flex-col items-center justify-center"
                onClick={(e) => e.stopPropagation()} // Stop propagation to prevent closing
              >
                {/* Selected Active Image */}
                <img
                  src={filteredItems[activeImageIndex].url}
                  alt={filteredItems[activeImageIndex].title}
                  className="max-w-full max-h-[70vh] rounded-xl object-contain border border-zinc-800 shadow-2xl"
                  referrerPolicy="no-referrer"
                />

                {/* Subtitle / Description bar */}
                <div className="w-full text-center mt-4">
                  <span className="text-[10px] font-mono tracking-widest text-rose-400 uppercase">
                    {filteredItems[activeImageIndex].category} • {activeImageIndex + 1} of {filteredItems.length}
                  </span>
                  <h3 className="text-white font-display font-bold text-lg sm:text-xl mt-1">
                    {filteredItems[activeImageIndex].title}
                  </h3>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
