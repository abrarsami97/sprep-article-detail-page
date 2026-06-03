import React, { useState } from "react";
import { Twitter, Linkedin, Github, Mail, ArrowUp } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() && /\S+@\S+\.\S+/.test(email)) {
      setSuccess(true);
      setEmail("");
      setTimeout(() => setSuccess(false), 4000);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="sprep-main-footer" className="bg-[#090E1F] text-[#FFFFFF] mt-12 overflow-hidden relative">
      
      {/* Decorative waveform accent bar representing the Sprep audio brand */}
      <div className="h-1 bg-gradient-to-r from-primary via-[#FFA07A] to-primary/60"></div>

      {/* FOOTER-LEVEL NEWSLETTER BAND */}
      <div className="border-b border-[#1E293B]/70 py-16 px-6 sm:px-8 max-w-[1400px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 md:gap-12" id="footer-newsletter-banner">
          <div className="max-w-xl space-y-3">
            <span className="text-[10px] uppercase tracking-[0.25em] text-primary font-bold font-mono block">
              WEEKLY BROADCASTS
            </span>
            <h4 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-white">
              Subscribe to the <em className="text-primary italic font-semibold">newsletter</em>
            </h4>
            <p className="text-sm text-slate-350 leading-relaxed">
              No product spam. Strictly high-performance tips on sound design, corporate script conversion, and internal knowledge publishing.
            </p>
          </div>

          <div className="w-full lg:w-auto max-w-md">
            {success ? (
              <div className="p-4 rounded-xl bg-primary/10 border border-primary/20 text-center animate-fade-rise">
                <span className="text-sm font-semibold text-primary block">✓ You are on the Sprep dispatch list.</span>
                <span className="text-xs text-slate-400 mt-1 block">Expect our premium voice tactics starting next Tuesday.</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  placeholder="Enter your work email..."
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 bg-[#151D33] text-sm text-white px-5 py-3 rounded-lg border border-slate-700/60 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all font-sans"
                />
                <button 
                  type="submit" 
                  className="bg-primary hover:bg-[#E64933] text-white px-7 py-3 rounded-lg font-display text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer shadow-md shadow-primary/10 hover:shadow-primary/20 hover:scale-101"
                >
                  Join List
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* THREE LAYOUT COLUMNS */}
      <div className="max-w-[1400px] mx-auto px-6 sm:px-8 py-16 grid grid-cols-1 md:grid-cols-12 gap-12" id="about-section-footer">
        
        {/* Sprep Branded Column */}
        <div className="md:col-span-4 space-y-5">
          <div className="flex items-center gap-3">
            <div className="flex items-end gap-[3px] h-5" aria-hidden="true">
              <span className="w-[3px] h-2.5 bg-primary rounded-full"></span>
              <span className="w-[3px] h-4.5 bg-primary rounded-full"></span>
              <span className="w-[3px] h-5.5 bg-primary rounded-full"></span>
              <span className="w-[3px] h-3.5 bg-primary rounded-full"></span>
            </div>
            <span className="font-display font-black text-2xl tracking-tight text-white">
              Sprep
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
            Sprep empowers global teams to convert static reports, strategic decks, and training PDFs into highly engaging, produced 12-minute audio briefings. Built for companies that value their teammates' time and focus.
          </p>
          <div className="flex items-center gap-4 pt-1">
            <a href="#twitter" aria-label="Twitter Feed" className="w-8 h-8 rounded-full bg-[#151D33] border border-slate-800 flex items-center justify-center text-slate-400 hover:text-primary hover:border-primary/50 hover:bg-[#1E294B] transition-all duration-200">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="#linkedin" aria-label="LinkedIn Profile" className="w-8 h-8 rounded-full bg-[#151D33] border border-slate-800 flex items-center justify-center text-slate-400 hover:text-primary hover:border-primary/50 hover:bg-[#1E294B] transition-all duration-200">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href="#github" aria-label="GitHub Repository" className="w-8 h-8 rounded-full bg-[#151D33] border border-slate-800 flex items-center justify-center text-slate-400 hover:text-primary hover:border-primary/50 hover:bg-[#1E294B] transition-all duration-200">
              <Github className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Links Column 1 */}
        <div className="md:col-span-2.5 sm:col-span-4 space-y-4">
          <h5 className="font-display font-bold text-xs uppercase tracking-[0.2em] text-slate-500">
            Product
          </h5>
          <ul className="space-y-2 text-sm text-slate-450">
            <li><a href="#features" className="hover:text-primary transition-colors">Features</a></li>
            <li><a href="#voices" className="hover:text-primary transition-colors">Voice Library</a></li>
            <li><a href="#pricing" className="hover:text-primary transition-colors">Enterprise Pricing</a></li>
            <li><a href="#api" className="hover:text-primary transition-colors">API Keys</a></li>
            <li><a href="#security" className="hover:text-primary transition-colors">Security Guard</a></li>
          </ul>
        </div>

        {/* Links Column 2 */}
        <div className="md:col-span-2.5 sm:col-span-4 space-y-4">
          <h5 className="font-display font-bold text-xs uppercase tracking-[0.2em] text-slate-500">
            Resources
          </h5>
          <ul className="space-y-2 text-sm text-slate-455">
            <li><a href="#guides" className="hover:text-primary transition-colors">Editorial Guides</a></li>
            <li><a href="#podcast-best-practices" className="hover:text-primary transition-colors">Case Studies</a></li>
            <li><a href="#audio-sandbox" className="hover:text-primary transition-colors">Sound Sandbox</a></li>
            <li><a href="#status" className="hover:text-primary transition-colors">Network Status</a></li>
            <li><a href="#newsletter" className="hover:text-primary transition-colors">Weekly Dispatch</a></li>
          </ul>
        </div>

        {/* Links Column 3 */}
        <div className="md:col-span-3 sm:col-span-4 space-y-4">
          <h5 className="font-display font-bold text-xs uppercase tracking-[0.2em] text-slate-500">
            Company
          </h5>
          <ul className="space-y-2 text-sm text-slate-460">
            <li><a href="#team" className="hover:text-primary transition-colors">About Sprep</a></li>
            <li><a href="#careers" className="hover:text-primary transition-colors">Careers <span className="text-[10px] bg-primary/20 text-primary border border-primary/20 rounded px-1.5 py-0.5 ml-1 font-mono uppercase font-bold">HIRING</span></a></li>
            <li><a href="#press" className="hover:text-primary transition-colors">Brand Assets</a></li>
            <li><a href="#contact" className="hover:text-primary transition-colors">Contact Relations</a></li>
            <li><a href="#terms" className="hover:text-primary transition-colors">Terms & Privacy</a></li>
          </ul>
        </div>

      </div>

      {/* COPYRIGHT BAND */}
      <div className="border-t border-[#1E293B]/45 bg-[#070B1A] py-8 px-6 sm:px-8">
        <div className="max-w-[1400px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6">
            <span>© 2026 Sprep.ch. All rights reserved.</span>
            <span className="hidden sm:inline text-slate-600">|</span>
            <span className="font-mono">Built for knowledge that travels.</span>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 hover:text-primary font-display font-bold text-[10px] uppercase tracking-wider cursor-pointer border border-slate-800 hover:border-primary/40 bg-[#0E1528] px-3.5 py-2 rounded-lg transition-all focus:outline-none"
            id="back-to-top-footer-btn"
          >
            BACK TO TOP
            <ArrowUp className="w-3.5 h-3.5 text-primary" />
          </button>
        </div>
      </div>

    </footer>
  );
}
