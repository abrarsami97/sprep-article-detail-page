import { ArticleDetail, RelatedArticle, TableOfContentsItem } from "./types";

export const articleMetadata: ArticleDetail = {
  title: "How To Turn A 40-Page Report Into A 12-Minute Podcast",
  category: "GUIDE",
  readTime: "6 MIN READ",
  datePublished: "13 MAY 2026",
  dateUpdated: "20 MAY 2026",
  featuredImage: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?q=80&w=1400&auto=format&fit=crop",
  tags: ["Guides", "Audio Content", "Workflow"],
  author: {
    name: "The Sprep Team",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop",
    bio: "We build Sprep to bridge the gap between heavy written documentation and effortless, engaging voice broadcasts. Our mission is to make internal knowledge beautiful and accessible."
  }
};

export const tableOfContents: TableOfContentsItem[] = [
  { id: "why-long-documents-die-unread", label: "Why long documents die unread" },
  { id: "step-1-upload-and-let-sprep-map-the-structure", label: "Step 1 — Let Sprep map the structure" },
  { id: "step-2-edit-the-script-not-the-audio", label: "Step 2 — Edit the script, not the audio" },
  { id: "step-3-pick-a-voice-that-fits-your-brand", label: "Step 3 — Pick a voice that fits your brand" },
  { id: "publishing-in-70-languages", label: "Publishing in 70+ languages" },
  { id: "what-good-looks-like", label: "What good looks like" }
];

export const relatedArticles: RelatedArticle[] = [
  {
    id: "pdf-to-published-episode",
    title: "From PDF To Published Episode: A Complete Walkthrough",
    category: "GUIDE",
    authorName: "The Sprep Team",
    thumbnail: "https://images.unsplash.com/photo-1589156280159-27698a70f29e?q=80&w=600&auto=format&fit=crop",
    readTime: "8 MIN READ"
  },
  {
    id: "editing-ai-podcast-script",
    title: "Editing Your AI Podcast Script: A Full Walkthrough",
    category: "TUTORIAL",
    authorName: "The Sprep Team",
    thumbnail: "https://images.unsplash.com/photo-1516280440614-37939bbacd6a?q=80&w=600&auto=format&fit=crop",
    readTime: "5 MIN READ"
  },
  {
    id: "choosing-right-voice-for-brand",
    title: "Choosing The Right Voice For Your Brand",
    category: "INSIGHT",
    authorName: "The Sprep Team",
    thumbnail: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?q=80&w=600&auto=format&fit=crop",
    readTime: "4 MIN READ"
  },
  {
    id: "why-nobody-reads-your-whitepaper",
    title: "Why Nobody Reads Your Whitepaper — And What To Do Instead",
    category: "ANALYSIS",
    authorName: "The Sprep Team",
    thumbnail: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?q=80&w=600&auto=format&fit=crop",
    readTime: "7 MIN READ",
    description: "A short case for retiring the unread PDF — and the audio-first habit that replaces it."
  }
];

export const nextArticle: RelatedArticle = {
  id: "pdf-to-published-episode",
  title: "From PDF To Published Episode: A Complete Walkthrough",
  category: "GUIDE",
  authorName: "The Sprep Team",
  thumbnail: "https://images.unsplash.com/photo-1589156280159-27698a70f29e?q=80&w=240&auto=format&fit=crop",
  readTime: "8 MIN READ"
};
