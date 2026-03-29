import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminDashboard } from "@/components/admin-dashboard";
import { createStatusPost, deleteStatusPost, signOutAdmin } from "./action";
import { createClient } from "@/lib/supabase/server";
import type { SiteSettings, StatusPost } from "@/types/index";

export const metadata: Metadata = {
  title: "KOGRAPH Admin",
  robots: {
    index: false,
    follow: false,
    nocache: true
  }
};

export default async function AdminPage() {
  const supabase = await createClient();
  const [
    {
      data: { user }
    },
    { data: isAdmin },
    { data: postsData },
    { data: settingsData }
  ] = await Promise.all([
    supabase.auth.getUser(),
    supabase.rpc("is_admin"),
    supabase
      .from("status_posts")
      .select(
        "id,title,slug,summary,content,status_type,priority,is_published,published_at,is_pinned,badge_text,accent_color,created_by,updated_by,created_at,updated_at"
      )
      .order("is_pinned", { ascending: false })
      .order("published_at", { ascending: false })
      .order("created_at", { ascending: false })
      .limit(50),
    supabase
      .from("site_settings")
      .select(
        "id,site_name,site_tagline,site_description,logo_text,primary_color,allow_public_history,show_last_updated,created_at,updated_at"
      )
      .limit(1)
      .maybeSingle()
  ]);

  if (!user || !isAdmin) {
    redirect("/auth/admin-access");
  }

  return (
    <AdminDashboard
      userEmail={user.email ?? "admin"}
      posts={(postsData ?? []) as StatusPost[]}
      settings={(settingsData ?? null) as SiteSettings | null}
      createStatusPost={createStatusPost}
      deleteStatusPost={deleteStatusPost}
      signOutAdmin={signOutAdmin}
    />
  );
}
