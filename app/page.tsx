import { Header } from "@/components/header";
import { PublicStatusBoard } from "@/components/public-status-board";
import { createClient } from "@/lib/supabase/server";
import type { SiteSettings, StatusPost } from "@/types/index";

export const revalidate = 0;

export default async function HomePage() {
  const supabase = await createClient();

  const [{ data: postsData }, { data: settingsData }] = await Promise.all([
    supabase
      .from("status_posts")
      .select(
        "id,title,slug,summary,content,status_type,priority,is_published,published_at,is_pinned,badge_text,accent_color,created_by,updated_by,created_at,updated_at"
      )
      .eq("is_published", true)
      .order("is_pinned", { ascending: false })
      .order("published_at", { ascending: false })
      .order("created_at", { ascending: false })
      .limit(10),
    supabase
      .from("site_settings")
      .select(
        "id,site_name,site_tagline,site_description,logo_text,primary_color,allow_public_history,show_last_updated,created_at,updated_at"
      )
      .limit(1)
      .maybeSingle()
  ]);

  const posts = (postsData ?? []) as StatusPost[];
  const settings = (settingsData ?? null) as SiteSettings | null;

  return (
    <>
      <Header siteName={settings?.logo_text} tagline={settings?.site_tagline} />
      <PublicStatusBoard latestPost={posts[0] ?? null} posts={posts} settings={settings} />
    </>
  );
}
