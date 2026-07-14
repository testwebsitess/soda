import React, { useState } from "react";
import { Phone, Send, Sparkle, CheckCircle, AlertCircle, Share2 } from "lucide-react";
import { motion } from "motion/react";
import { ContactFormData } from "../types";

export default function ContactForm() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [responseMsg, setResponseMsg] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus("error");
      setResponseMsg("Please fill out all required fields (Name, Email, Message).");
      return;
    }

    setStatus("submitting");
    setResponseMsg("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus("success");
        setResponseMsg(data.message || "Your inquiry was successfully routed to u6674514@gmail.com!");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus("error");
        setResponseMsg(data.error || "Something went wrong. Please try again.");
      }
    } catch (err) {
      console.error("Inquiry error:", err);
      setStatus("error");
      setResponseMsg("Failed to connect to the server. Please check your network and try again.");
    }
  };

  return (
    <section id="contact" className="py-24 bg-zinc-950 border-t border-zinc-900 relative overflow-hidden">
      {/* Decorative Blurs */}
      <div className="absolute top-1/4 left-10 w-80 h-80 bg-purple-600/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-10 w-80 h-80 bg-rose-500/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 bg-rose-500/10 text-rose-400 border border-rose-500/20 px-3 py-1 rounded-full text-xs font-mono font-medium uppercase tracking-wider">
            <Phone size={12} className="text-rose-400" />
            Get In Touch
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-white">
            CONTACT & INQUIRIES
          </h2>
          
          <p className="text-sm sm:text-base text-zinc-400">
            Have questions about franchise opportunities, catering for late-night private parties, or general feedback? Send us a message!
          </p>
        </div>

        {/* Form and Contact Specs Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Direct Links & Info */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <h3 className="font-display font-black text-2xl text-white">
                LET'S TALK FLAVORS
              </h3>
              
              <p className="text-sm text-zinc-400 leading-relaxed">
                Whether you want to place a giant birthday order, inquire about catering slots in Karachi, or just say hello, we are always open to communication.
              </p>

              {/* Direct channels links */}
              <div className="space-y-3">
                {/* WhatsApp Direct click to chat */}
                <a
                  href="https://wa.me/923001234567?text=Hi%20Soda%20Punch!%20I%20have%20an%20inquiry."
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 bg-zinc-900/60 hover:bg-zinc-900 border border-zinc-800 p-4 rounded-xl hover:border-emerald-500/30 transition-all group cursor-pointer"
                >
                  <div className="p-3 bg-zinc-950 border border-zinc-800 text-emerald-400 rounded-xl group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                    <Phone size={18} className="fill-emerald-400/10" />
                  </div>
                  <div>
                    <h4 className="text-xs font-mono uppercase text-zinc-500">WhatsApp Click-to-Chat</h4>
                    <p className="text-sm font-semibold text-white group-hover:text-emerald-400 transition-colors">+92 300 1234567</p>
                  </div>
                </a>

                {/* Direct email display */}
                <div
                  className="flex items-center gap-4 bg-zinc-900/60 border border-zinc-800 p-4 rounded-xl"
                >
                  <div className="p-3 bg-zinc-950 border border-zinc-800 text-purple-400 rounded-xl">
                    <Send size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs font-mono uppercase text-zinc-500">Specified Recipient Email</h4>
                    <p className="text-sm font-semibold text-white">u6674514@gmail.com</p>
                  </div>
                </div>

                {/* Social media connections */}
                <div
                  className="flex items-center gap-4 bg-zinc-900/60 border border-zinc-800 p-4 rounded-xl"
                >
                  <div className="p-3 bg-zinc-950 border border-zinc-800 text-pink-400 rounded-xl">
                    <Share2 size={18} />
                  </div>
                  <div className="flex-grow">
                    <h4 className="text-xs font-mono uppercase text-zinc-500">Socials</h4>
                    <div className="flex gap-4 mt-1">
                      <a
                        href="https://instagram.com"
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs text-zinc-300 hover:text-pink-400 transition-colors font-medium font-mono"
                      >
                        @sodapunch.khi
                      </a>
                      <span className="text-zinc-700">|</span>
                      <a
                        href="https://facebook.com"
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs text-zinc-300 hover:text-blue-400 transition-colors font-medium font-mono"
                      >
                        /sodapunch.pk
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Aesthetic branding footer block */}
            <div className="p-4 bg-zinc-900/40 border border-zinc-800/60 rounded-xl text-center">
              <span className="text-[11px] font-mono text-zinc-500">
                ⚡ SODA PUNCH • KARACHI'S NIGHTLOCKED BEVERAGE HUB
              </span>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 bg-zinc-900/40 border border-zinc-800/80 p-8 rounded-2xl flex flex-col justify-between">
            <form onSubmit={handleSubmit} className="space-y-4">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Name */}
                <div className="space-y-1.5">
                  <label htmlFor="form-name" className="text-xs font-mono uppercase text-zinc-400">
                    Your Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="form-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Ahmed Khan"
                    className="w-full bg-zinc-950 border border-zinc-850 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-rose-500"
                    required
                  />
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label htmlFor="form-email" className="text-xs font-mono uppercase text-zinc-400">
                    Your Email <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="form-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="e.g. ahmed@gmail.com"
                    className="w-full bg-zinc-950 border border-zinc-850 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-rose-500"
                    required
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-1.5">
                <label htmlFor="form-subject" className="text-xs font-mono uppercase text-zinc-400">
                  Subject
                </label>
                <input
                  id="form-subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="e.g. Franchise Inquiries / Private Event Catering"
                  className="w-full bg-zinc-950 border border-zinc-850 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-rose-500"
                />
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label htmlFor="form-message" className="text-xs font-mono uppercase text-zinc-400">
                  Message <span className="text-rose-500">*</span>
                </label>
                <textarea
                  id="form-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us what you have in mind..."
                  rows={4}
                  className="w-full bg-zinc-950 border border-zinc-850 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-rose-500 resize-none"
                  required
                ></textarea>
              </div>

              {/* Feedback banners (Success/Error) */}
              {status === "success" && (
                <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs rounded-xl flex items-start gap-2.5">
                  <CheckCircle size={16} className="mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-bold">Success!</span> {responseMsg}
                  </div>
                </div>
              )}

              {status === "error" && (
                <div className="p-4 bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs rounded-xl flex items-start gap-2.5">
                  <AlertCircle size={16} className="mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-bold">Error!</span> {responseMsg}
                  </div>
                </div>
              )}

              {/* Submit button */}
              <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full py-3.5 bg-gradient-to-r from-rose-500 to-purple-600 hover:from-rose-600 hover:to-purple-700 disabled:opacity-50 text-white font-semibold rounded-xl text-sm transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 shadow-lg shadow-rose-500/10"
              >
                {status === "submitting" ? (
                  <>
                    <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Routing message...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send size={14} />
                  </>
                )}
              </button>

            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
