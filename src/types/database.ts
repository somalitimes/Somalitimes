export interface Article {
  id: string; // UUID from supabase
  title: string;
  excerpt: string;
  content: string;
  category: string;
  image_url: string;
  published_date: string;
  author: string;
  is_featured: boolean;
  is_breaking: boolean;
  created_at: string;
}

export interface Profile {
  id: string; // matches auth.users UUID
  email: string;
  role: 'user' | 'staff' | 'admin';
  created_at: string;
}
