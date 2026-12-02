"use server";

import { revalidatePath } from "next/cache";
import { requireContentEditor } from "@/lib/admin";

const config = {
  events: { table: "events", paths: ["/events","/"] },
  projects: { table: "projects", paths: ["/projects","/"] },
  announcements: { table: "announcements", paths: ["/"] },
  officers: { table: "officers", paths: ["/about"] },
  resources: { table: "resources", paths: ["/resources"] },
} as const;
type Section = keyof typeof config;

export async function createContent(formData: FormData) {
  const section = String(formData.get("section") ?? "") as Section;
  if (!(section in config)) throw new Error("Invalid content section.");
  const { supabase } = await requireContentEditor();
  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  if (!title || title.length > 180 || description.length > 5000) throw new Error("Invalid title or description.");

  const common = {
    title, description,
    published: formData.get("published") === "on",
    image_url: String(formData.get("image_url") ?? "").trim() || null,
  };
  let payload: Record<string, unknown> = common;

  if (section === "events") {
    const startsAt = String(formData.get("starts_at") ?? "");
    if (!startsAt) throw new Error("Event start date is required.");
    payload = { ...common, starts_at: new Date(startsAt).toISOString(), ends_at: String(formData.get("ends_at") ?? "") ? new Date(String(formData.get("ends_at"))).toISOString() : null, location: String(formData.get("location") ?? "").trim() || null };
  } else if (section === "projects") {
    const github = String(formData.get("url") ?? "").trim();
    payload = { ...common, github_url: github || null, category: String(formData.get("category") ?? "").trim() || null, technologies: String(formData.get("technologies") ?? "").split(",").map(v=>v.trim()).filter(Boolean).slice(0,20) };
  } else if (section === "resources") {
    payload = { ...common, url: String(formData.get("url") ?? "").trim() || null, category: String(formData.get("category") ?? "").trim() || null };
  } else if (section === "officers") {
    payload = { ...common, position: String(formData.get("category") ?? "").trim() || null, email: String(formData.get("url") ?? "").trim() || null };
  }

  const { error } = await supabase.from(config[section].table).insert(payload);
  if (error) throw new Error(error.message);
  for (const path of config[section].paths) revalidatePath(path);
  revalidatePath(`/admin/${section}`);
}

export async function deleteContent(formData: FormData) {
  const section = String(formData.get("section") ?? "") as Section;
  const id = String(formData.get("id") ?? "");
  if (!(section in config) || !id) throw new Error("Invalid request.");
  const { supabase } = await requireContentEditor();
  const { error } = await supabase.from(config[section].table).delete().eq("id",id);
  if (error) throw new Error(error.message);
  for (const path of config[section].paths) revalidatePath(path);
  revalidatePath(`/admin/${section}`);
}

export async function updateInquiryStatus(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  if (!id || !["new","reviewed","contacted","closed"].includes(status)) throw new Error("Invalid inquiry update.");
  const { supabase } = await requireContentEditor();
  const { error } = await supabase.from("membership_inquiries").update({status}).eq("id",id);
  if (error) throw new Error(error.message);
  revalidatePath("/admin/inquiries");
}
