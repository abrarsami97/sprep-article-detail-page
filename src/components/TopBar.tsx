import React, { useState } from "react";
import { Search, X } from "lucide-react";

export default function TopBar() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      alert(`Searching for: "${searchQuery}" (In production, this queries the Sprep index)`);
      setSearchQuery("");
      setIsSearchOpen(false);
    }
  };

  return (
    <header id="top-bar-container" className="border-b border-border bg-background sticky top-0 z-50">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-8 py-4 sm:py-5 flex items-center justify-between gap-4">
        
        {/* Left Side: Logo & Meta Info */}
        <div className="flex items-center gap-8">
          {/* Sprep Logo */}
          <a href="#" className="flex items-center gap-3 group shrink-0" id="sprep-logo-link">
            <div className="flex items-end gap-[3px] h-6" aria-hidden="true">
              <span className="w-[3px] h-3 bg-primary rounded-full animate-pulse"></span>
              <span className="w-[3px] h-5 bg-primary rounded-full animate-pulse delay-75"></span>
              <span className="w-[3px] h-6 bg-primary rounded-full animate-pulse delay-150"></span>
              <span className="w-[3px] h-4 bg-primary rounded-full animate-pulse delay-100"></span>
              <span className="w-[3px] h-2 bg-primary rounded-full animate-pulse delay-300"></span>
            </div>
            <span className="font-display font-bold text-2xl tracking-tight text-foreground group-hover:text-primary transition-colors duration-200">
              Sprep
            </span>
          </a>

          {/* Center/Left Meta - Hidden on mobile, beautiful on md+ */}
          <div className="hidden lg:flex items-center gap-6 text-[11px] font-mono uppercase tracking-[0.15em] text-muted-foreground border-l border-border/70 pl-8">
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary/45"></span>
              PUBLISHED · 13 MAY 2026
            </span>
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
              UPDATED · 20 MAY 2026
            </span>
          </div>
        </div>

        {/* Right Side: Links & Search */}
        <div className="flex items-center gap-4 sm:gap-6">
          {/* Navigation Links */}
          <nav className="flex items-center gap-5 sm:gap-6 text-sm font-medium">
            <a 
              href="#about-section-footer" 
              className="text-foreground/80 hover:text-primary transition-colors focus:outline-none focus:ring-1 focus:ring-primary/40 rounded-sm"
              id="nav-about-link"
            >
              About
            </a>
            <a 
              href="#newsletter-signup" 
              className="text-foreground/85 hover:text-primary transition-colors focus:outline-none focus:ring-1 focus:ring-primary/40 rounded-sm"
              id="nav-subscribe-link"
            >
              Subscribe
            </a>
          </nav>

          {/* Search Button & Overlay */}
          <div className="relative flex items-center">
            {isSearchOpen ? (
              <form 
                onSubmit={handleSearchSubmit}
                className="absolute right-0 flex items-center bg-surface border border-primary/40 rounded-full py-1 pl-4 pr-1.5 shadow-md animate-fade-rise duration-200 w-56 sm:w-72"
              >
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full text-sm bg-transparent border-none text-foreground outline-none placeholder:text-muted-foreground/60"
                  autoFocus
                />
                <button
                  type="button"
                  onClick={() => setIsSearchOpen(false)}
                  className="p-1.5 text-muted-foreground hover:text-foreground rounded-full hover:bg-background transition-colors ml-1"
                >
                  <X className="w-4 h-4" />
                </button>
              </form>
            ) : (
              <button
                onClick={() => setIsSearchOpen(true)}
                aria-label="Search site"
                className="p-2 text-foreground/80 hover:text-primary border border-border hover:border-primary/40 rounded-full hover:bg-surface transition-all duration-200 cursor-pointer flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-primary/40"
                id="search-trigger-btn"
              >
                <Search className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

      </div>
    </header>
  );
}
