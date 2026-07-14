import React from "react";
import { Car, ShoppingBag, Flame, Phone, Check, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";

export default function DeliverySection() {
  const options = [
    {
      icon: <Car className="w-8 h-8 text-purple-400" />,
      title: "Drive-Through / Car Service",
      desc: "Karachi's favorite way to order. Pull up, flash your lights, scan our WhatsApp QR code, or message us directly. Our server will bring your icy drinks directly to your car window so you stay comfortable.",
      badge: "Fastest & Most Popular",
      actionText: "Order via WhatsApp",
      actionLink: "https://wa.me/923001234567?text=Hi%20Soda%20Punch!%20I'm%20at%20the%20drive-through%20and%20would%20like%20to%20order.",
      accent: "border-purple-500/20 shadow-purple-500/5",
      buttonColor: "bg-purple-600 hover:bg-purple-700 text-white"
    },
    {
      icon: <ShoppingBag className="w-8 h-8 text-pink-400" />,
      title: "No-Contact Delivery",
      desc: "Craving a midnight splash at home? We've partnered with Foodpanda to deliver our complete drink and snack menu right to your doorstep, insulated and packed securely with ice so it arrives freezing cold.",
      badge: "Doorstep Delivery",
      actionText: "Order on Foodpanda",
      actionLink: "https://www.foodpanda.pk",
      accent: "border-pink-500/20 shadow-pink-500/5",
      buttonColor: "bg-pink-600 hover:bg-pink-700 text-white"
    },
    {
      icon: <Flame className="w-8 h-8 text-rose-400" />,
      title: "Social Dine-In & Hangout",
      desc: "Immerse yourself in our bright neon environment. Meet up with your social circle, listen to energetic late-night tracks, play board games, and sip your premium sodas fresh from the bar counter.",
      badge: "Fun & Social",
      actionText: "View Our Location",
      actionLink: "#location",
      accent: "border-rose-500/20 shadow-rose-500/5",
      buttonColor: "bg-rose-500 hover:bg-rose-600 text-white"
    }
  ];

  const handleActionClick = (link: string, e: React.MouseEvent) => {
    if (link.startsWith("#")) {
      e.preventDefault();
      const element = document.getElementById(link.substring(1));
      if (element) {
        const yOffset = -80;
        const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    }
  };

  return (
    <section id="ordering" className="py-24 bg-zinc-950 border-t border-zinc-900 relative overflow-hidden">
      {/* Decorative Neon Blurs */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/3 right-10 w-96 h-96 bg-pink-500/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 bg-rose-500/10 text-rose-400 border border-rose-500/20 px-3 py-1 rounded-full text-xs font-mono font-medium uppercase tracking-wider">
            <Car size={12} className="text-rose-400" />
            Super Convenient Options
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-white">
            HOW TO GET YOUR PUNCH
          </h2>
          
          <p className="text-sm sm:text-base text-zinc-400">
            We've made ordering as flexible as your late-night schedule. Drive-by, get it delivered, or chill with us at the bar counter.
          </p>
        </div>

        {/* Ordering Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {options.map((opt, i) => (
            <motion.div
              key={opt.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`bg-zinc-900/40 border ${opt.accent} p-8 rounded-2xl flex flex-col justify-between shadow-xl transition-all duration-300 hover:scale-[1.01] hover:bg-zinc-900 relative group`}
            >
              <div>
                {/* Badge */}
                <span className="inline-block text-[10px] font-mono bg-zinc-950 border border-zinc-800 text-zinc-300 font-bold px-2.5 py-1 rounded-full mb-6 uppercase tracking-wider">
                  {opt.badge}
                </span>

                {/* Icon wrapper */}
                <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800/80 w-fit mb-6">
                  {opt.icon}
                </div>

                <h3 className="font-display font-black text-xl text-white mb-4 group-hover:text-rose-400 transition-colors">
                  {opt.title}
                </h3>

                <p className="text-sm text-zinc-400 leading-relaxed mb-8">
                  {opt.desc}
                </p>
              </div>

              {/* Action Button */}
              <a
                href={opt.actionLink}
                onClick={(e) => handleActionClick(opt.actionLink, e)}
                target={opt.actionLink.startsWith("#") ? "_self" : "_blank"}
                rel="noreferrer"
                className={`w-full py-3 px-5 rounded-xl text-center font-semibold text-sm transition-all duration-300 hover:scale-[1.01] ${opt.buttonColor} cursor-pointer`}
              >
                {opt.actionText}
              </a>
            </motion.div>
          ))}
        </div>

        {/* Quality Guarantee Details */}
        <div className="mt-16 bg-zinc-900/40 border border-zinc-800/80 p-6 sm:p-8 rounded-2xl max-w-4xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="p-3 bg-zinc-950 border border-zinc-800 text-emerald-400 rounded-2xl flex-shrink-0">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <div>
              <h4 className="font-display font-bold text-lg text-white mb-1.5">
                Our Spill & Melting Guarantee
              </h4>
              <p className="text-sm text-zinc-400 leading-relaxed">
                All delivery and drive-through cups are double-sealed with spill-proof leak barriers and packed inside specialized heat-reflective thermal bags. If your slushes or frozen mocktails arrive melted or spilled, message us on WhatsApp and we will send you a replacement free of charge!
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
