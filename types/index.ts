export type StatusLevel =
  | "info"
  | "maintenance"
  | "warning"
  | "resolved"
  | "incident"
  | "update";

export type StatusPost = {
  id: string;
  title: string;
  slug: string;
  summary: string | null;
  content: string;
  status_type: StatusLevel;
  priority: number;
  is_published: boolean;
  published_at: string | null;
  is_pinned: boolean;
  badge_text: string | null;
  accent_color: string | null;
  created_by: string | null;
  updated_by: string | null;
  created_at: string;
  updated_at: string;
};

export type SiteSettings = {
  id: number;
  site_name: string;
  site_tagline: string;
  site_description: string;
  logo_text: string;
  primary_color: string;
  allow_public_history: boolean;
  show_last_updated: boolean;
  created_at: string;
  updated_at: string;
};
