import { ArrowUpRight } from "lucide-react";
import { relatedArticles } from "../data";

export default function RelatedSection() {
  const handleCardClick = (title: string) => {
    alert(`Navigating to related article: "${title}" (In production, this routes to the specified article detail page)`);
  };

  return (
    <section id="related-articles-section" className="bg-background max-w-[1280px] mx-auto px-6 sm:px-8 py-16 md:py-20 mt-12">
      
      {/* Related Header Row */}
      <div className="flex items-end justify-between pb-4 border-b border-border">
        <h3 className="font-display font-extrabold text-3xl md:text-4xl text-foreground tracking-tight">
          Related <em className="text-primary italic font-extrabold">Articles</em>
        </h3>
        <a 
          href="#all-articles" 
          onClick={(e) => {
            e.preventDefault();
            alert("Redirecting to full Sprep catalog index.");
          }}
          className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] text-muted-foreground hover:text-primary transition-all duration-250 group focus:outline-none focus:text-primary"
          id="view-all-articles-link"
        >
          VIEW ALL 
          <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </a>
      </div>

      {/* Grid of 4 Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-10" id="related-cards-grid">
        {relatedArticles.map((card, index) => {
          const isFourth = index === 3;
          return (
            <div 
              key={card.id}
              onClick={() => handleCardClick(card.title)}
              className="group cursor-pointer space-y-4 focus-within:ring-2 focus-within:ring-primary/30 rounded-xl p-1 -m-1 transition-all duration-200"
              id={`related-card-${card.id}`}
            >
              
              {/* Image Container with standard 16:10 or 16:9 aspect ratios */}
              <div className="aspect-[16/10] w-full rounded-xl overflow-hidden border border-border bg-[#FCFAF6] relative shadow-sm">
                <img
                  src={card.thumbnail}
                  alt={card.title}
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                
                {/* Micro-pill badge on hover */}
                <div className="absolute top-2 right-2 bg-foreground/95 backdrop-blur-sm text-[9px] font-mono font-bold text-background uppercase tracking-widest px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {card.readTime}
                </div>
              </div>

              {/* Card Meta & Coral Dot */}
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary block shrink-0" aria-hidden="true"></span>
                <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-foreground/80 font-mono">
                  BY {card.authorName.toUpperCase()}
                </span>
                <span className="text-muted-foreground/30 font-mono text-xs">•</span>
                <span className="text-[9px] uppercase tracking-[0.12em] font-mono text-muted-foreground">
                  {card.category}
                </span>
              </div>

              {/* Card Title */}
              <h4 className="font-display font-bold text-base text-foreground leading-snug group-hover:text-primary transition-colors duration-200">
                {card.title}
              </h4>

              {/* 4th Card Multi-Line Muted Description */}
              {isFourth && card.description && (
                <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3 pt-1 border-t border-border/40">
                  {card.description}
                </p>
              )}

            </div>
          );
        })}
      </div>

    </section>
  );
}
