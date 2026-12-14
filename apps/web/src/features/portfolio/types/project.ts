export interface Project {
  id: number;
  title: string;
  slug: string;
  categorySlug: string;
  image: string;
  description: string;
  year: string;
  gallery: string[];
  role?: string;
}
