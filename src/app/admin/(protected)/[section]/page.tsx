import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin";
import { createContent, deleteContent, updateInquiryStatus } from "../actions";

const sections = {
  events: { title:"Events", description:"Publish chapter meetings, workshops, and activities.", fields:["starts_at","ends_at","location"] },
  projects: { title:"Projects", description:"Showcase projects built by chapter members.", fields:["url","category","technologies"] },
  announcements: { title:"Announcements", description:"Post chapter news and important updates.", fields:[] },
  officers: { title:"Officers", description:"Maintain the chapter leadership directory. Use the description for a short bio.", fields:["category","url"] },
  resources: { title:"Resources", description:"Share useful links, tutorials, and learning materials.", fields:["url","category"] },
  inquiries: { title:"Membership inquiries", description:"Review students who have expressed interest in the chapter.", fields:[] },
} as const;

type Section = keyof typeof sections;

export default async function AdminSectionPage({ params }: { params: Promise<{ section: string }> }) {
  const { section: raw } = await params;
  if (!(raw in sections)) notFound();
  const section = raw as Section;
  const meta = sections[section];
  const fields: readonly string[] = meta.fields;
  const { supabase, role } = await requireAdmin();

  if (section === "inquiries") {
    if (role === "editor") notFound();
    const { data, error } = await supabase.from("membership_inquiries").select("*").order("created_at",{ascending:false}).limit(200);
    if (error) throw new Error(error.message);
    return <main><p className="eyebrow">Administration</p><h1 className="mt-2 text-3xl font-black">{meta.title}</h1><p className="mb-8 mt-2 text-stone-600">{meta.description}</p><div className="space-y-4">{data?.length ? data.map(item=><article key={item.id} className="rounded-xl border border-stone-200 bg-white p-5"><div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="font-bold">{item.name}</h2><a className="text-sm text-[#8A650C] underline" href={`mailto:${item.email}`}>{item.email}</a></div><span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-bold">{item.status}</span></div><p className="mt-3 text-sm text-stone-600">{[item.major,item.year_of_study].filter(Boolean).join(" · ")}</p>{item.message && <p className="mt-3 whitespace-pre-wrap text-sm leading-6">{item.message}</p>}<p className="mt-3 text-xs text-stone-400">{new Date(item.created_at).toLocaleString()}</p><form action={updateInquiryStatus} className="mt-4 flex flex-wrap items-center gap-2"><input type="hidden" name="id" value={item.id}/><select name="status" defaultValue={item.status} className="field max-w-48 text-sm"><option value="new">New</option><option value="reviewed">Reviewed</option><option value="contacted">Contacted</option><option value="closed">Closed</option></select><button className="rounded-lg bg-black px-4 py-2 text-sm font-bold text-white">Update status</button></form></article>) : <div className="card">No membership inquiries yet.</div>}</div></main>;
  }

  const table = section;
  const { data, error } = await supabase.from(table).select("*").order("created_at",{ascending:false}).limit(200);
  if (error) throw new Error(error.message);

  return <main><p className="eyebrow">Administration</p><h1 className="mt-2 text-3xl font-black">{meta.title}</h1><p className="mb-8 mt-2 text-stone-600">{meta.description}</p>
    <section className="mb-10 rounded-xl border border-stone-200 bg-white p-5 md:p-7"><h2 className="text-lg font-bold">Add {section.slice(0,-1) || "item"}</h2><form action={createContent} className="mt-5 grid gap-4 md:grid-cols-2"><input type="hidden" name="section" value={section}/><div className="md:col-span-2"><label className="mb-1 block text-sm font-semibold">Title / name *</label><input name="title" required maxLength={180} className="field"/></div><div className="md:col-span-2"><label className="mb-1 block text-sm font-semibold">Description / bio</label><textarea name="description" rows={3} maxLength={5000} className="field"/></div>
      {fields.includes("starts_at") && <div><label className="mb-1 block text-sm font-semibold">Starts *</label><input type="datetime-local" name="starts_at" required className="field"/></div>}
      {fields.includes("ends_at") && <div><label className="mb-1 block text-sm font-semibold">Ends</label><input type="datetime-local" name="ends_at" className="field"/></div>}
      {fields.includes("location") && <div><label className="mb-1 block text-sm font-semibold">Location</label><input name="location" className="field"/></div>}
      {fields.includes("url") && <div><label className="mb-1 block text-sm font-semibold">{section==="officers"?"Contact email":"URL / GitHub URL"}</label><input name="url" className="field"/></div>}
      {fields.includes("category") && <div><label className="mb-1 block text-sm font-semibold">{section==="officers"?"Position":"Category"}</label><input name="category" className="field"/></div>}
      {fields.includes("technologies") && <div><label className="mb-1 block text-sm font-semibold">Technologies (comma-separated)</label><input name="technologies" className="field"/></div>}
      {section!=="officers" && <div className="md:col-span-2"><label className="mb-1 block text-sm font-semibold">Image URL (optional)</label><input type="url" name="image_url" className="field"/></div>}
      <label className="flex items-center gap-2 text-sm md:col-span-2"><input type="checkbox" name="published" className="h-4 w-4 accent-[#B78B19]"/> Publish immediately (otherwise save as draft)</label><div className="md:col-span-2"><button className="btn-dark">Save {meta.title.slice(0,-1)}</button></div>
    </form></section>
    <section><h2 className="mb-4 text-lg font-bold">Existing {meta.title.toLowerCase()}</h2><div className="space-y-3">{data?.length ? data.map(item=><article key={item.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-stone-200 bg-white p-4"><div><h3 className="font-bold">{item.title}</h3><p className="mt-1 text-xs text-stone-500">{item.published?"Published":"Draft"} · {new Date(item.created_at).toLocaleDateString()}</p></div><form action={deleteContent}><input type="hidden" name="section" value={section}/><input type="hidden" name="id" value={item.id}/><button className="rounded-lg border border-red-200 px-3 py-2 text-sm font-semibold text-red-700 hover:bg-red-50">Delete</button></form></article>) : <div className="card text-sm text-stone-500">Nothing here yet. Use the form above to add your first item.</div>}</div></section>
  </main>;
}
