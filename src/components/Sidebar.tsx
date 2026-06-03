import React, { useState, useEffect } from "react";
import { Mail, CheckCircle, ArrowRight } from "lucide-react";
import { tableOfContents, nextArticle } from "../data";

export default function Sidebar() {
  const [activeId, setActiveId] = useState<string>("");
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Smooth scroll helper
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const topOffset = element.getBoundingClientRect().top + window.pageYOffset - 90;
      window.scrollTo({
        top: topOffset,
        behavior: "smooth"
      });
    }
  };

  // Active heading highlights based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120;

      // Find the current active section
      for (let i = tableOfContents.length - 1; i >= 0; i--) {
        const item = tableOfContents[i];
        const element = document.getElementById(item.id);
        if (element && element.offsetTop <= scrollPosition) {
          setActiveId(item.id);
          return;
        }
      }
      setActiveId("");
    };

    window.addEventListener("scroll", handleScroll);
    // Initial call
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setErrorMsg("Please enter an email address.");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    setErrorMsg("");
    setIsSubscribed(true);
    setEmail("");
  };

  return (
    <aside id="article-sidebar" className="space-y-8">
      
      {/* 1) Table of Contents Card (Collapsible/Hidden below lg layout automatically) */}
      <div 
        id="toc-card" 
        className="bg-surface border border-border rounded-xl p-5 shadow-[0_2px_8px_rgba(15,23,42,0.02)] hidden lg:block"
      >
        <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-primary block mb-4">
          IN THIS ARTICLE
        </span>
        <nav className="space-y-3">
          {tableOfContents.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`w-full text-left font-display text-sm leading-relaxed transition-all duration-200 cursor-pointer block border-l-2 pl-3 py-0.5 focus:outline-none focus:text-primary ${
                  isActive
                    ? "text-primary border-primary font-semibold"
                    : "text-muted-foreground border-transparent hover:text-foreground hover:border-border/80"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* 2) Interactive Newsletter Sign-up */}
      <div 
        id="newsletter-signup" 
        className="bg-surface border border-border rounded-xl p-6 shadow-[0_4px_16px_rgba(15,23,42,0.02)] relative overflow-hidden transition-all duration-300"
      >
        {isSubscribed ? (
          <div className="text-center py-6 animate-fade-rise" id="newsletter-success-pane">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mb-4">
              <CheckCircle className="w-6 h-6" />
            </div>
            <h3 className="font-display font-bold text-lg text-foreground mb-2">
              Welcomed Abroad!
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed max-w-xs mx-auto">
              We just sent you our latest workflow manual on making voice broadcasts. Check your inbox soon!
            </p>
            <button
              onClick={() => setIsSubscribed(false)}
              className="text-xs underline text-primary mt-4 font-medium hover:text-primary/80 transition-colors"
            >
              Subscribe with another email
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubscribe} className="space-y-4">
            <div className="flex items-center gap-2 mb-1">
              <div className="p-1 px-2 rounded bg-primary/8 text-primary font-mono text-[10px] font-bold tracking-widest uppercase">
                NEWS
              </div>
              <span className="w-1.5 h-1.5 rounded-full bg-primary/40"></span>
              <span className="text-xs font-mono uppercase tracking-[0.1em] text-muted-foreground">
                WEEKLY INSIGHTS
              </span>
            </div>
            <div>
              <h3 className="font-display font-bold text-xl text-foreground">
                Get the Sprep <em className="text-primary italic font-bold">newsletter</em>
              </h3>
              <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                Join 12,000+ creators turning dense research maps into fluid corporate dynamic podcasts.
              </p>
            </div>

            <div className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errorMsg) setErrorMsg("");
                  }}
                  className="w-full text-xs bg-background border border-border rounded-lg pl-9 pr-3 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all"
                  aria-label="Email Address"
                />
                <Mail className="absolute left-3 top-3.5 w-3.5 h-3.5 text-muted-foreground/60" />
              </div>
              {errorMsg && (
                <p className="text-red-500 font-mono text-[11px] leading-none mt-1 animate-pulse">
                  {errorMsg}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full btn-primary text-xs tracking-wider"
              id="newsletter-subscribe-btn"
            >
              SUBSCRIBE
            </button>

            <span className="text-[10px] text-center block text-muted-foreground/60 tracking-tight">
              Instant unsubscribe. No clutter, strictly Sprep.
            </span>
          </form>
        )}
      </div>

      {/* 3) Next Article Preview Widget */}
      <div id="next-article-widget" className="pt-2">
        <div className="border-t border-border pt-5 mb-4 flex items-center justify-between">
          <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-primary">
            NEXT ARTICLE →
          </span>
          <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">
            {nextArticle.readTime}
          </span>
        </div>
        
        <a 
          href={`#article-${nextArticle.id}`} 
          className="flex gap-4 group p-3 -m-3 rounded-lg hover:bg-surface/80 border border-transparent hover:border-border/40 transition-all duration-200"
          id="next-article-link"
        >
          <div className="w-20 h-14 bg-muted-foreground/10 rounded-lg overflow-hidden border border-border/60 shrink-0 relative">
            <img
              src={nextArticle.thumbnail}
              alt={nextArticle.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex flex-col justify-center min-w-0">
            <p className="text-[9px] font-mono uppercase tracking-[0.15em] text-muted-foreground/80 mb-0.5">
              {nextArticle.category}
            </p>
            <h4 className="font-display font-semibold text-sm leading-snug text-foreground group-hover:text-primary transition-colors duration-200 line-clamp-2">
              {nextArticle.title}
            </h4>
          </div>
        </a>
      </div>

    </aside>
  );
}
