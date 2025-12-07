// types.ts

export interface PostMeta {
  id: number;
  title: string;
  slug: string;
  date: string;
  tags: string[];
  summary: string;
  readTimeMinutes:number;
}

export interface PostContent {
  title: string;
  slug: string;
  date: string;
  tags: string[];
  summary: string;
  readTimeMinutes: number;
  htmlContent: string; 
}

