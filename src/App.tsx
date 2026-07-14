import { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import MenuSection from "./components/MenuSection";
import DeliverySection from "./components/DeliverySection";
import GallerySection from "./components/GallerySection";
import ReviewsSection from "./components/ReviewsSection";
import LocationSection from "./components/LocationSection";
import ContactForm from "./components/ContactForm";
import WhatsAppFloat from "./components/WhatsAppFloat";
import { Sparkle, ChevronUp } from "lucide-react";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [isOpen, setIsOpen] = useState(true);
  const [karachiTime, setKarachiTime] = useState("");
  const [showScrollTop, setShowScrollTop] = useState(false);

  // 1. Live Karachi status and hours calculator
  useEffect(() => {
    const checkStatus = () => {
      const d = new Date();
      // UTC time calculation
      const utc = d.getTime() + (d.getTimezoneOffset() * 60000);
      // Karachi is UTC+5
      const kTime = new Date(utc + (3600000 * 5));
      const hours = kTime.getHours();
      
      // Open daily: 5:00 PM (17) to 4:00 AM (4)
      const open = hours >= 17 || hours < 4;
      setIsOpen(open);
      
      const timeStr = kTime.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true
      });
      setKarachiTime(timeStr);
    };

    checkStatus();
    const interval = setInterval(checkStatus, 30000); // refresh every 30 seconds
    return () => clearInterval(interval);
  }, []);

  // 2. Intersection Observer to auto-update sticky header links on scroll
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-30% 0px -50% 0px", // triggers when section is in the middle scroll tier
      threshold: 0
    };

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);
    const sections = ["home", "about", "menu", "ordering", "gallery", "reviews", "location", "contact"];
    
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  // 3. Monitor window scroll to show/hide "Scroll to Top" quick button
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 500) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
    setActiveSection("home");
  };

  const scrollToOrdering = () => {
    const element = document.getElementById("ordering");
    if (element) {
      const yOffset = -80;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <div className="relative min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-rose-500 selection:text-white overflow-x-hidden antialiased">
      
      {/* 1. Header Sticky Nav */}
      <Header 
        activeSection={activeSection} 
        setActiveSection={setActiveSection}
        isOpen={isOpen}
        karachiTime={karachiTime}
      />

      {/* 2. Main Sections */}
      <main>
        {/* Home Section */}
        <Hero onOrderClick={scrollToOrdering} isOpen={isOpen} />

        {/* About Section */}
        <About />

        {/* Menu Section */}
        <MenuSection />

        {/* Drive-Through & Delivery Section */}
        <DeliverySection />

        {/* Gallery Section */}
        <GallerySection />

        {/* Testimonial Section */}
        <ReviewsSection />

        {/* Maps, Location and Hours Section */}
        <LocationSection />

        {/* Contact form section */}
        <ContactForm />
      </main>

      {/* 3. Footer */}
      <footer className="bg-zinc-950 border-t border-zinc-900 py-12 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
          {/* Footer Logo */}
          <div className="flex flex-col items-center justify-center gap-1.5">
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-rose-500 to-purple-600 flex items-center justify-center text-white font-black text-sm mb-1">
              SP
            </div>
            <span className="font-display font-black text-xl tracking-wider text-white">
              SODA PUNCH
            </span>
            <p className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase">
              Karachi's Prime Soda & Late-Night Hangout Spot
            </p>
          </div>

          {/* Quick legal/branding footnotes */}
          <div className="text-xs text-zinc-500 max-w-md mx-auto leading-relaxed">
            Located in Block L, North Nazimabad Town, Karachi, 74600, Pakistan.<br />
            Operating Daily from 5:00 PM – 4:00 AM.<br />
            All pricing mentioned is in Pakistani Rupees (PKR) and subject to local taxation.
          </div>

          <div className="pt-4 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-600">
            <p>© {new Date().getFullYear()} Soda Punch Karachi. All rights reserved.</p>
            <div className="flex gap-4">
              <a href="#about" className="hover:text-zinc-400 transition-colors">About</a>
              <span>•</span>
              <a href="#menu" className="hover:text-zinc-400 transition-colors">Menu</a>
              <span>•</span>
              <a href="#ordering" className="hover:text-zinc-400 transition-colors">Ordering</a>
            </div>
          </div>
        </div>
      </footer>

      {/* 4. WhatsApp Floating CTA Widget */}
      <WhatsAppFloat />

      {/* 5. Scroll-To-Top Overlay Button */}
      {showScrollTop && (
        <button
          onClick={handleScrollTop}
          className="fixed bottom-6 left-6 z-40 p-3.5 bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white rounded-xl shadow-2xl hover:scale-105 active:scale-95 transition-all cursor-pointer"
          aria-label="Scroll to top"
        >
          <ChevronUp size={20} />
        </button>
      )}

    </div>
  );
}
