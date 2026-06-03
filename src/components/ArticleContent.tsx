import { useState, useRef } from "react";
import { Play, Pause, Volume2, Share2, CornerDownRight } from "lucide-react";
import { articleMetadata } from "../data";

export default function ArticleContent() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioProgress, setAudioProgress] = useState(35); // Initial simulated mock %
  const [copiedLink, setCopiedLink] = useState(false);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleShare = () => {
    setCopiedLink(true);
    navigator.clipboard.writeText(window.location.href);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <article className="col-span-12 lg:col-span-8 space-y-8 pb-12">
      
      {/* 1) Featured Image Header */}
      <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-border shadow-[0_8px_30px_rgba(15,23,42,0.03)] animate-fade-rise">
        <img
          src={articleMetadata.featuredImage}
          alt="Sprep voice recording studio backdrop"
          className="w-full h-full object-cover select-none"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090E1F]/40 via-transparent to-transparent"></div>
        
        {/* Floating Mini Audio Player Overlay for interactive delight */}
        <div className="absolute bottom-4 left-4 right-4 bg-surface/90 backdrop-blur-md border border-border/50 rounded-xl p-3 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-lg">
          <div className="flex items-center gap-3">
            <button
              onClick={togglePlay}
              className="w-10 h-10 rounded-full bg-primary hover:bg-primary/95 text-white flex items-center justify-center transition-all duration-200 cursor-pointer shadow-md focus:outline-none focus:ring-2 focus:ring-primary/45"
              aria-label={isPlaying ? "Pause audio walkthrough" : "Listen to article audio walkthrough"}
              id="audio-walkthrough-btn"
            >
              {isPlaying ? <Pause className="w-4 h-4 fill-white" /> : <Play className="w-4 h-4 fill-white translate-x-0.5" />}
            </button>
            <div>
              <p className="text-[10px] font-mono uppercase tracking-[0.15em] text-muted-foreground leading-none">
                SPREP AUDIO SCRIPT RECORD
              </p>
              <h5 className="font-display font-bold text-xs sm:text-sm text-foreground mt-1">
                Listen: Guide walkthrough voiceover (12 min)
              </h5>
            </div>
          </div>
          
          <div className="flex items-center gap-4 w-full sm:w-auto self-stretch sm:self-auto">
            {/* Audio Waveform visualization */}
            <div className="flex items-center gap-[2px] h-6 flex-1 sm:w-28" aria-hidden="true">
              {[6, 12, 18, 10, 8, 14, 18, 12, 10, 16, 8, 4, 10, 14, 8, 6].map((h, i) => (
                <div 
                  key={i} 
                  className="w-[3px] bg-primary rounded-full transition-all duration-300"
                  style={{ 
                    height: isPlaying ? `${Math.floor(Math.random() * 16) + 4}px` : `${h}px`,
                    opacity: isPlaying ? 1 : 0.6
                  }}
                ></div>
              ))}
            </div>
            {/* Action buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={handleShare}
                className="p-1 px-3 text-xs font-mono font-medium border border-border rounded-lg text-foreground hover:bg-background hover:text-primary transition-all duration-200 flex items-center gap-1.5 cursor-pointer focus:outline-none focus:ring-1 focus:ring-primary/40"
                id="share-article-btn"
              >
                <Share2 className="w-3 h-3" />
                {copiedLink ? "COPIED" : "SHARE"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2) Category + Meta Row */}
      <div className="flex items-center gap-4 pt-2 border-b border-border/30 pb-4">
        {/* Animated vlabel can be listed as design optional decoration */}
        <span className="inline-flex items-center gap-1.5 text-[11px] font-display font-extrabold uppercase tracking-[0.18em] text-primary border border-primary/20 rounded-full bg-primary/4 px-3.5 py-1">
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping"></span>
          {articleMetadata.category}
        </span>
        <span className="text-xs uppercase tracking-wide text-muted-foreground/70 font-medium">
          ·
        </span>
        <span className="text-xs font-mono uppercase tracking-[0.1em] text-muted-foreground">
          {articleMetadata.readTime}
        </span>
      </div>

      {/* 3) Main Publication Title (H1) */}
      <h1 
        id="main-article-title"
        className="font-display font-extrabold text-[2.5rem] md:text-5xl lg:text-6xl leading-[1.05] tracking-[-1.5px] text-foreground max-w-3xl animate-fade-rise-delay"
      >
        How To Turn A 40-Page Report Into A <em className="text-primary italic font-extrabold">12-Minute Podcast</em>
      </h1>

      {/* 4) Author Chip */}
      <div className="flex items-center gap-3 pt-2">
        <div className="w-9 h-9 rounded-full bg-surface border border-border overflow-hidden shadow-sm shrink-0">
          <img
            src={articleMetadata.author.avatar}
            alt={articleMetadata.author.name}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="text-sm text-muted-foreground">
          Written by <span className="font-semibold text-foreground">{articleMetadata.author.name}</span>
        </div>
      </div>

      {/* 5) Thin Border-b under Header */}
      <div className="border-b border-border pt-4"></div>

      {/* 6) Article Body prose container bounded at comfortable body measure */}
      <div 
        id="article-body-content" 
        className="max-w-[680px] mx-auto text-foreground/85 text-lg leading-[1.8] space-y-6"
      >
        <p className="first-letter:text-5xl first-letter:font-display first-letter:font-extrabold first-letter:text-primary first-letter:mr-3 first-letter:float-left first-letter:leading-none">
          Every month, businesses generate thousands of structural, deeply researched audit maps, strategic decks, and financial analysis whitepapers. These documents cost hundreds of hours and thousands of dollars to construct. Yet, standard enterprise telemetry reports show a punishing truth: over <strong>87% of deep corporate whitepapers are left unread</strong> on cloud servers. Long-form PDFs are too heavy to digest during a busy schedule.
        </p>

        <p>
          At Sprep, we designed a direct alternative: allow executives, team members, and potential customers to absorb dense documents on their morning commute. By translating static text structures into highly produced, voice-rich, 12-minute enterprise audio briefings, we turn forgotten manuals into knowledge loops that teammates actually finish on the go. Directly below, we outline the exact 3-step publishing process to construct high-fidelity audio assets.
        </p>

        {/* SECTION 1 */}
        <h2 
          id="why-long-documents-die-unread" 
          className="font-display font-bold text-2xl md:text-3xl text-foreground pt-8 pb-2 tracking-tight flex items-center gap-3"
        >
          Why long documents die unread
        </h2>
        <p>
          The fundamental constraint is not a lack of interest; it is a limitation of absolute cognitive energy. When an employee receives a 40-page PDF at 4:30 PM, the cognitive tax required to parse the text, memorize the tables, and extract the primary strategic outcomes is too heavy. The typical response is to archive the document for "later" — a folder that functions as an archive of lost attention.
        </p>
        <p>
          Audio bypasses this friction by integrating into secondary attention windows. Individuals can consume deep editorial summaries while walking, preparing lunch, or driving. An executive might not sit down to read your 40-page report, but they will happily listen to its logical outline on a curated <a href="#newsletter-signup" className="prose-link">12-minute commute playlist</a>.
        </p>

        <blockquote className="border-l-3 border-primary pl-6 my-10 font-display font-medium text-2xl text-foreground italic leading-relaxed">
          "The document nobody reads becomes a podcast people actually finish."
        </blockquote>

        {/* SECTION 2 */}
        <h2 
          id="step-1-upload-and-let-sprep-map-the-structure" 
          className="font-display font-bold text-2xl md:text-3xl text-foreground pt-8 pb-2 tracking-tight"
        >
          Step 1 — Upload and let Sprep map the structure
        </h2>
        <p>
          The transition begins by uploading raw docx, txt, or PDF folders to Sprep's ingest queue. Sprep's underlying structural analysis models do not simply summarize text into generic bullet blocks. Instead, they catalog section relationships, cross-references, and key data pairs.
        </p>
        <p>
          Our neural parsers automatically categorize sections into:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-foreground/85">
          <li><strong>The Core Thesis:</strong> The main structural claim or analytical outcome.</li>
          <li><strong>Evidence Tracks:</strong> Key data structures, empirical metrics, or specific regional examples.</li>
          <li><strong>Strategic Remedies:</strong> Concrete, actionable corporate changes recommended by the authors.</li>
        </ul>

        {/* EMBEDDED MEDIA IMAGE */}
        <figure className="my-10 bg-surface border border-border rounded-xl p-3 shadow-md">
          <div className="aspect-[16/10] rounded-lg overflow-hidden border border-border/80">
            <img 
              src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=1200&auto=format&fit=crop" 
              alt="The Sprep script-editor and audio wave visualizer"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <figcaption className="text-xs italic text-muted-foreground mt-3 text-center">
            The Sprep editor: the generated script on the left, the waveform on the right.
          </figcaption>
        </figure>

        {/* SECTION 3 */}
        <h2 
          id="step-2-edit-the-script-not-the-audio" 
          className="font-display font-bold text-2xl md:text-3xl text-foreground pt-8 pb-2 tracking-tight"
        >
          Step 2 — Edit the script, not the audio
        </h2>
        <p>
          Traditional podcasting requires heavy physical microphones, acoustic treatment, soundboards, and hours of complex DAW sequencing. With Sprep, we shift the editing bottleneck. <strong>Your text editor becomes the sound studio.</strong>
        </p>
        <p>
          Sprep generates a dual column audio script, pairing the logical blocks of information. If you want to change the sequence of the audio, you simply drag and drop the text blocks. To delete a voice pause, delete the paragraph. The underlying vocal synthesis system automatically recalibrates pauses, breathing frequencies, and pitch flow dynamically.
        </p>
        <ol className="list-decimal pl-6 space-y-2 text-foreground/85">
          <li>Drag-n-drop narrative sections into comfortable listening arcs.</li>
          <li>Inject dynamic interview dialogues by assigning different speakers.</li>
          <li>Preview instantly with our low-latency synthesis generator.</li>
        </ol>

        {/* SECTION 4 */}
        <h2 
          id="step-3-pick-a-voice-that-fits your-brand" 
          className="font-display font-bold text-2xl md:text-3xl text-foreground pt-8 pb-2 tracking-tight"
        >
          Step 3 — Pick a voice that fits your brand
        </h2>
        <p>
          Brand authority is heavily rooted in voice texture. An analytical, venture-style research report requires a composed, clinical voice with a steady cadence. A global HR outline, meanwhile, thrives with an energetic, collaborative vocal signature.
        </p>
        <p>
          Sprep houses a library of over 140 bespoke, high-resolution models trained explicitly on public speaking and narration. They understand emphasis signals, pause lengths, and emotional gravity, ensuring your synthesized script sounds warm, natural, and indistinguishable from a physical voice actor.
        </p>

        {/* SECTION 5 */}
        <h2 
          id="publishing-in-70-languages" 
          className="font-display font-bold text-2xl md:text-3xl text-foreground pt-8 pb-2 tracking-tight"
        >
          Publishing in 70+ languages
        </h2>
        <p>
          Global operations require cross-border knowledge accessibility. Sprep allows publishing houses to instantly localized script outputs into over 70 global languages. The localization process preserves the primary voice style, matching vocal textures from English directly to German, Japanese, Spanish, or Arabic.
        </p>
        <p>
          There is no need to re-hire foreign audio editors or actors. Sprep translates the text file directly, validates terms of art for accuracy, and produces native accent output within minutes.
        </p>

        {/* SECTION 6 */}
        <h2 
          id="what-good-looks-like" 
          className="font-display font-bold text-2xl md:text-3xl text-foreground pt-8 pb-2 tracking-tight"
        >
          What good looks like
        </h2>
        <p>
          An effective corporate dynamic podcast follows a tight structural formula. Keep it fast, keep it narrative:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-foreground/85">
          <li><strong>The Hook (0:00 - 1:30):</strong> State the problem directly: why did the whitepaper need to exist?</li>
          <li><strong>The Core Data Map (1:30 - 7:00):</strong> Break down the empirical metrics clearly. Do not read tables of numbers; explain their meaning.</li>
          <li><strong>The Call-to-Action (7:00 - 12:00):</strong> Provide direct next steps with a clear direction.</li>
        </ul>
        <p>
          Ready to retire the unread 40-page PDF structure? <a href="#newsletter-signup" className="prose-link">Create your first free audio-campaign draft with Sprep today</a> and share knowledge that actually commands attention.
        </p>
      </div>

      {/* 7) TAGS + AUTHOR DETAILS (full width, border-t) */}
      <div id="author-bio-footer" className="border-t border-border pt-8 mt-12 space-y-8">
        
        {/* Tags Row */}
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs uppercase tracking-wider text-muted-foreground font-mono mr-2">
            TAGS:
          </span>
          {articleMetadata.tags.map((tag) => (
            <span 
              key={tag}
              className="border border-border rounded-full px-4 py-1 text-xs text-foreground cursor-pointer hover:border-primary hover:text-primary transition-all duration-200"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Detailed Author Byline Card */}
        <div className="bg-surface border border-border rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center sm:items-start gap-6 mt-6 shadow-[0_4px_20px_rgba(15,23,42,0.01)]">
          <div className="w-16 h-16 rounded-full overflow-hidden border border-border shrink-0 bg-background shadow-inner">
            <img
              src={articleMetadata.author.avatar}
              alt={articleMetadata.author.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="space-y-3 text-center sm:text-left">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <h4 className="font-display font-bold text-lg text-foreground">
                Written by <span className="text-primary">{articleMetadata.author.name}</span>
              </h4>
              <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
                SPREP EDITORIAL BOARD
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {articleMetadata.author.bio}
            </p>
            <div className="flex items-center justify-center sm:justify-start gap-3 pt-1">
              <span className="text-xs text-muted-foreground">Follow team updates on</span>
              <a href="#twitter" className="text-xs font-semibold text-foreground hover:text-primary underline decoration-border/60 hover:decoration-primary transition-colors">Twitter</a>
              <span className="text-muted-foreground/40 text-[10px]">·</span>
              <a href="#linkedin" className="text-xs font-semibold text-foreground hover:text-primary underline decoration-border/60 hover:decoration-primary transition-colors">LinkedIn</a>
            </div>
          </div>
        </div>

      </div>

    </article>
  );
}
