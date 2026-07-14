import { useState, useEffect } from "react";
import { Menu as MenuIcon, X, Clock, Sparkle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface HeaderProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  isOpen: boolean;
  karachiTime: string;
}

export default function Header({ activeSection, setActiveSection, isOpen, karachiTime }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "menu", label: "Menu" },
    { id: "ordering", label: "Order" },
    { id: "gallery", label: "Gallery" },
    { id: "reviews", label: "Reviews" },
    { id: "location", label: "Location" },
    { id: "contact", label: "Contact" }
  ];

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      // Offset for sticky header
      const yOffset = -80; 
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <header
      id="header-nav"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? "bg-zinc-950/90 backdrop-blur-md border-b border-zinc-800/50 py-3 shadow-lg" 
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo / Brand */}
          <div 
            onClick={() => handleNavClick("home")}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-rose-500 to-purple-600 flex items-center justify-center text-white font-black text-xl shadow-lg shadow-rose-500/20 group-hover:scale-105 transition-transform">
              SP
            </div>
            <div>
              <span className="font-display font-black text-2xl tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-white via-rose-400 to-purple-500">
                SODA PUNCH
              </span>
              <div className="text-[9px] font-mono tracking-widest text-zinc-400 uppercase leading-none mt-0.5">
                Karachi • Est 2026
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            <ul className="flex items-center gap-1">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => handleNavClick(item.id)}
                    className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer ${
                      activeSection === item.id
                        ? "bg-rose-500 text-white shadow-md shadow-rose-500/10"
                        : "text-zinc-300 hover:text-rose-400 hover:bg-zinc-900/50"
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>

            {/* Live Indicator Badge */}
            <div className="flex items-center gap-3 pl-4 border-l border-zinc-800">
              <div className="flex items-center gap-2 bg-zinc-900/80 border border-zinc-800 px-3 py-1.5 rounded-full">
                <span className={`relative flex h-2 w-2`}>
                  <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isOpen ? "bg-emerald-400" : "bg-rose-500"}`}></span>
                  <span className={`relative inline-flex rounded-full h-2 w-2 ${isOpen ? "bg-emerald-500" : "bg-rose-500"}`}></span>
                </span>
                <span className="text-xs font-mono font-medium tracking-wide">
                  {isOpen ? "OPEN NOW" : "CLOSED"}
                </span>
              </div>
              <div className="text-[10px] font-mono text-zinc-400 hidden xl:block">
                Karachi: {karachiTime}
              </div>
            </div>
          </nav>

          {/* Mobile Menu Action & Status Badge */}
          <div className="flex items-center gap-3 lg:hidden">
            {/* Minimal Mobile Status Indicator */}
            <div className="flex items-center gap-1.5 bg-zinc-900 border border-zinc-800 px-2.5 py-1 rounded-full">
              <span className={`relative flex h-1.5 w-1.5`}>
                <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isOpen ? "bg-emerald-400" : "bg-rose-500"}`}></span>
                <span className={`relative inline-flex rounded-full h-1.5 w-1.5 ${isOpen ? "bg-emerald-500" : "bg-rose-500"}`}></span>
              </span>
              <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-300">
                {isOpen ? "Open" : "Closed"}
              </span>
            </div>

            {/* Hamburger Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={20} /> : <MenuIcon size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="lg:hidden w-full bg-zinc-950 border-b border-zinc-800 overflow-hidden"
          >
            <div className="px-4 pt-3 pb-6 space-y-2">
              <div className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase px-3 py-1">
                Navigation
              </div>
              <ul className="grid grid-cols-2 gap-2">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <button
                      onClick={() => handleNavClick(item.id)}
                      className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                        activeSection === item.id
                          ? "bg-rose-500 text-white"
                          : "text-zinc-400 hover:text-white hover:bg-zinc-900"
                      }`}
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
              
              <div className="pt-4 mt-4 border-t border-zinc-900 flex items-center justify-between px-3">
                <span className="text-xs text-zinc-500 font-mono flex items-center gap-1">
                  <Clock size={12} /> Live Karachi Time:
                </span>
                <span className="text-xs text-rose-400 font-mono font-bold">
                  {karachiTime}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
