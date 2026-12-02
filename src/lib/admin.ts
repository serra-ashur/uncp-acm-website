import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function requireAdmin() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const { data: admin, error } = await supabase
    .from("admin_users").select("role").eq("user_id", user.id).maybeSingle();

  if (error || !admin) redirect("/admin/login");
  return { supabase, user, role: admin.role as "super_admin" | "admin" | "editor" };
}

export async function requireContentEditor() {
  const result = await requireAdmin();
  return result;
}
