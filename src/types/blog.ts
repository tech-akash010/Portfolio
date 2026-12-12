export type BlogCategory = 
  | 'Systems & Architecture'
  | 'Compiler Engineering'
  | 'Design Philosophy'
  | 'Algorithms & Theory'
  | 'Developer Experience'
  | 'Engineering & Strategy'
  | 'Psychology & Mindset';

export interface BlogSection {
  type: 'paragraph' | 'heading' | 'code' | 'quote' | 'callout' | 'list';
  text?: string;
  code?: string;
  language?: string;
  caption?: string;
  items?: string[];
  level?: 2 | 3;
}

export interface BlogPost {
  id: string;
  slug: string;
  number: string; // e.g. "01", "02"
  title: string;
  subtitle: string;
  excerpt: string;
  category: BlogCategory;
  publishedAt: string; // e.g. "Nov 20, 2026"
  readTime: string; // e.g. "6 min read"
  tags: string[];
  coverImage: string;
  coverImageCaption?: string;
  featured?: boolean;
  sections: BlogSection[];
}
