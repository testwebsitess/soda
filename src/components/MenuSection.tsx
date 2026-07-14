import { useState } from "react";
import { MENU_ITEMS } from "../data";
import { MenuItem } from "../types";
import { ChevronDown, ChevronUp, Sparkles, Search, Coffee, Snowflake, Zap, Flame, CakeSlice } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function MenuSection() {
  const [searchTerm, setSearchTerm] = useState("");
  
  // Accordion state - which categories are expanded?
  // Initialize with sodas and mocktails expanded by default
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({
    sodas: true,
    slushes: false,
    mocktails: true,
    coffee: false,
    snacks: true
  });

  const toggleCategory = (category: string) => {
    setExpandedCategories(prev => ({
      ...prev,
      [category]: !prev[category]
    }));
  };

  const categories = [
    {
      id: "sodas",
      name: "Handcrafted Sodas",
      icon: <Zap className="w-5 h-5 text-purple-400" />,
      color: "border-purple-500/20 text-purple-400 bg-purple-500/5",
      accent: "purple"
    },
    {
      id: "slushes",
      name: "Ice-Cold Slushes",
      icon: <Snowflake className="w-5 h-5 text-cyan-400" />,
      color: "border-cyan-500/20 text-cyan-400 bg-cyan-500/5",
      accent: "cyan"
    },
    {
      id: "mocktails",
      name: "Signature Mocktails",
      icon: <Sparkles className="w-5 h-5 text-rose-400" />,
      color: "border-rose-500/20 text-rose-400 bg-rose-500/5",
      accent: "rose"
    },
    {
      id: "coffee",
      name: "Premium Coffee (Hot & Cold)",
      icon: <Coffee className="w-5 h-5 text-amber-500" />,
      color: "border-amber-500/20 text-amber-500 bg-amber-500/5",
      accent: "amber"
    },
    {
      id: "snacks",
      name: "Waffles & Savory Snacks",
      icon: <CakeSlice className="w-5 h-5 text-lime-400" />,
      color: "border-lime-500/20 text-lime-400 bg-lime-500/5",
      accent: "lime"
    }
  ];

  // Filter items by search term and then group by category
  const getFilteredItems = (category: string) => {
    return MENU_ITEMS.filter(item => {
      if (item.category !== category) return false;
      if (!searchTerm) return true;
      const term = searchTerm.toLowerCase();
      return (
        item.name.toLowerCase().includes(term) ||
        item.description.toLowerCase().includes(term) ||
        (item.tags && item.tags.some(t => t.toLowerCase().includes(term)))
      );
    });
  };

  // Check if search results have items in any category
  const totalFound = MENU_ITEMS.filter(item => {
    const term = searchTerm.toLowerCase();
    return (
      item.name.toLowerCase().includes(term) ||
      item.description.toLowerCase().includes(term) ||
      (item.tags && item.tags.some(t => t.toLowerCase().includes(term)))
    );
  }).length;

  return (
    <section id="menu" className="py-24 bg-zinc-950 relative overflow-hidden">
      {/* Decorative Neon Blurs */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-rose-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-purple-600/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 bg-purple-500/10 text-purple-400 border border-purple-500/20 px-3 py-1 rounded-full text-xs font-mono font-medium uppercase tracking-wider">
            <Sparkles size={12} className="fill-purple-400/20" />
            Flavors of the Night
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-white">
            THE SODA PUNCH MENU
          </h2>
          
          <p className="text-sm sm:text-base text-zinc-400">
            Handcrafted with freshly squeezed juices, premium coffee beans, and hot crispy batters. Explore our categories below. Tap headers to expand/collapse.
          </p>

          {/* Search Bar */}
          <div className="pt-4 max-w-md mx-auto">
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-zinc-500">
                <Search size={18} />
              </span>
              <input
                type="text"
                placeholder="Search drinks or snacks (e.g. Blueberry)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-800 text-zinc-100 placeholder-zinc-500 pl-11 pr-4 py-3 rounded-2xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all"
              />
              {searchTerm && (
                <button 
                  onClick={() => setSearchTerm("")}
                  className="absolute inset-y-0 right-0 flex items-center pr-4 text-xs font-mono text-zinc-500 hover:text-white"
                >
                  Clear
                </button>
              )}
            </div>
            {searchTerm && (
              <p className="text-xs text-zinc-500 font-mono mt-2 text-left px-1">
                Found {totalFound} item{totalFound !== 1 ? "s" : ""} matching your query.
              </p>
            )}
          </div>
        </div>

        {/* Menu List of Accordions */}
        <div className="max-w-4xl mx-auto space-y-6">
          {categories.map((cat) => {
            const items = getFilteredItems(cat.id);
            const isExpanded = expandedCategories[cat.id] || searchTerm.length > 0;
            
            // If search is active and category is empty, skip rendering it
            if (searchTerm && items.length === 0) return null;

            return (
              <div 
                key={cat.id} 
                className="border border-zinc-800/80 rounded-2xl bg-zinc-900/40 overflow-hidden transition-all duration-300 hover:border-zinc-800"
              >
                {/* Accordion Trigger Header */}
                <button
                  onClick={() => toggleCategory(cat.id)}
                  disabled={searchTerm.length > 0} // lock expanded when searching
                  className={`w-full flex items-center justify-between p-5 text-left transition-colors cursor-pointer ${
                    isExpanded ? "bg-zinc-900/60 border-b border-zinc-800/60" : "hover:bg-zinc-900/20"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-xl border ${cat.color}`}>
                      {cat.icon}
                    </div>
                    <div>
                      <h3 className="font-display font-black text-lg text-white">
                        {cat.name}
                      </h3>
                      <p className="text-xs text-zinc-500 font-mono uppercase tracking-wider mt-0.5">
                        {items.length} Choice{items.length !== 1 ? "s" : ""}
                      </p>
                    </div>
                  </div>

                  {searchTerm.length === 0 && (
                    <div className="p-1 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-400">
                      {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </div>
                  )}
                </button>

                {/* Accordion Content Block */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                    >
                      <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                        {items.map((item) => (
                          <div
                            key={item.id}
                            className="group flex gap-4 p-4 rounded-xl bg-zinc-950/40 border border-zinc-900 hover:border-rose-500/20 hover:bg-zinc-950 transition-all duration-300 relative overflow-hidden"
                          >
                            {/* Accent line on left hover */}
                            <div className="absolute top-0 bottom-0 left-0 w-1 bg-gradient-to-b from-rose-500 to-purple-600 transform -translate-x-full group-hover:translate-x-0 transition-transform"></div>

                            {/* Item Photo if exists (Signature items have photos) */}
                            {item.image && (
                              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden flex-shrink-0 bg-zinc-900 border border-zinc-800">
                                <img
                                  src={item.image}
                                  alt={item.name}
                                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                  referrerPolicy="no-referrer"
                                />
                              </div>
                            )}

                            {/* Item Specs */}
                            <div className="flex-grow min-w-0 flex flex-col justify-between">
                              <div>
                                <div className="flex justify-between items-start gap-2">
                                  <h4 className="font-display font-bold text-sm sm:text-base text-zinc-100 group-hover:text-rose-400 transition-colors truncate">
                                    {item.name}
                                  </h4>
                                  <span className="font-mono font-bold text-sm sm:text-base text-white text-right flex-shrink-0">
                                    Rs {item.price}
                                  </span>
                                </div>
                                <p className="text-xs text-zinc-400 mt-1 line-clamp-2 leading-relaxed">
                                  {item.description}
                                </p>
                              </div>

                              {/* Tags */}
                              {item.tags && item.tags.length > 0 && (
                                <div className="flex flex-wrap gap-1 mt-2">
                                  {item.tags.map((tag) => (
                                    <span
                                      key={tag}
                                      className="text-[9px] font-mono font-semibold tracking-wide bg-zinc-900 border border-zinc-800 text-rose-300 px-1.5 py-0.5 rounded-full"
                                    >
                                      {tag}
                                    </span>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}

          {searchTerm && totalFound === 0 && (
            <div className="text-center py-12 bg-zinc-900/20 border border-zinc-800/80 rounded-2xl">
              <p className="text-zinc-400 font-medium">No drinks or snacks match "{searchTerm}"</p>
              <button 
                onClick={() => setSearchTerm("")}
                className="text-xs text-rose-400 font-mono mt-2 hover:underline cursor-pointer"
              >
                View all menu items
              </button>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
