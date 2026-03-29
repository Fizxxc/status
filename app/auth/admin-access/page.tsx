import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { AdminLoginForm } from "@/components/admin-login-form";

export const metadata: Metadata = {
  title: "Admin Access",
  robots: {
    index: false,
    follow: false,
    nocache: true
  }
};

export default async function AdminAccessPage({
  searchParams
}: {
  searchParams: { next?: string };
}) {
  const supabase = await createClient();
  const [
    {
      data: { user }
    },
    { data: isAdmin }
  ] = await Promise.all([supabase.auth.getUser(), supabase.rpc("is_admin")]);

  if (user && isAdmin) {
    redirect(searchParams.next || "/admin");
  }

  return <AdminLoginForm nextPath={searchParams.next || "/admin"} />;
}
