export interface Author {
  name: string;
  avatar: string;
  role?: string;
  bio?: string;
}

export interface TableOfContentsItem {
  id: string; // DOM element ID to scroll to
  label: string;
}

export interface RelatedArticle {
  id: string;
  title: string;
  category: string;
  authorName: string;
  thumbnail: string;
  description?: string;
  readTime: string;
}

export interface ArticleDetail {
  title: string;
  category: string;
  readTime: string;
  author: Author;
  datePublished: string;
  dateUpdated: string;
  featuredImage: string;
  tags: string[];
}
