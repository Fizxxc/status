"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { slugify } from "@/lib/utils";

export type AdminActionState = {
  error?: string;
  success?: string;
};

const schema = z.object({
  title: z.string().min(3, "Judul minimal 3 karakter."),
  summary: z.string().optional(),
  content: z.string().min(10, "Isi status minimal 10 karakter."),
  status_type: z.enum([
    "info",
    "maintenance",
    "warning",
    "resolved",
    "incident",
    "update",
  ]),
  priority: z.coerce.number().int().min(1).max(5),
  badge_text: z.string().optional(),
  is_published: z.boolean(),
  is_pinned: z.boolean(),
});

async function assertAdmin() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth/admin-access");
  }

  const { data: isAdmin, error } = await supabase.rpc("is_admin_user");

  if (error || !isAdmin) {
    redirect("/auth/admin-access");
  }

  return { supabase, user };
}

export async function createStatusPost(
  _: AdminActionState,
  formData: FormData
): Promise<AdminActionState> {
  const { supabase, user } = await assertAdmin();

  const parsed = schema.safeParse({
    title: formData.get("title"),
    summary: formData.get("summary") || undefined,
    content: formData.get("content"),
    status_type: formData.get("status_type"),
    priority: formData.get("priority"),
    badge_text: formData.get("badge_text") || undefined,
    is_published: formData.get("is_published") === "on",
    is_pinned: formData.get("is_pinned") === "on",
  });

  if (!parsed.success) {
    return {
      error: parsed.error.issues[0]?.message ?? "Input tidak valid.",
    };
  }

  const payload = parsed.data;
  const slugBase = slugify(payload.title) || `status-${Date.now()}`;

  const { error } = await supabase.from("status_posts").insert({
    title: payload.title,
    slug: `${slugBase}-${Date.now()}`,
    summary: payload.summary || null,
    content: payload.content,
    status_type: payload.status_type,
    priority: payload.priority,
    is_published: payload.is_published,
    published_at: payload.is_published ? new Date().toISOString() : null,
    is_pinned: payload.is_pinned,
    badge_text: payload.badge_text || null,
    accent_color: "green",
    created_by: user.id,
    updated_by: user.id,
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/");
  revalidatePath("/admin");

  return { success: "Status berhasil ditambahkan." };
}

export async function deleteStatusPost(formData: FormData): Promise<void> {
  const { supabase } = await assertAdmin();
  const id = formData.get("id");

  if (typeof id !== "string" || !id.trim()) {
    throw new Error("ID post tidak valid.");
  }

  const { error } = await supabase.from("status_posts").delete().eq("id", id);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/");
  revalidatePath("/admin");
}

export async function signOutAdmin(): Promise<void> {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}