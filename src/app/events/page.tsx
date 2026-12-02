import type { Metadata } from "next";
import { SiteShell } from "@/components/site-shell";
import { SectionHeading } from "@/components/section-heading";
import { createClient } from "@/lib/supabase/server";
import { CalendarDays, MapPin } from "lucide-react";
export const metadata: Metadata = { title: "Events" };
export const revalidate = 60;
export default async function EventsPage() {
  const supabase = await createClient();
  const { data } = await supabase.from("events").select("*").eq("published",true).order("starts_at",{ascending:true});
  return <SiteShell><main className="container-page py-16 md:py-24"><SectionHeading eyebrow="Chapter calendar" title="Events & workshops" description="Find chapter meetings, technical workshops, social events, and opportunities to learn together."/><div className="grid gap-5 md:grid-cols-2">{data?.length ? data.map(event=><article className="card" key={event.id}><div className="flex items-center gap-2 text-sm font-semibold text-[#8A650C]"><CalendarDays size={17}/>{new Date(event.starts_at).toLocaleString("en-US",{dateStyle:"full",timeStyle:"short"})}</div><h2 className="mt-4 text-2xl font-bold">{event.title}</h2><p className="mt-3 whitespace-pre-wrap leading-7 text-stone-600">{event.description}</p>{event.location && <p className="mt-4 flex items-center gap-2 text-sm text-stone-500"><MapPin size={16}/>{event.location}</p>}</article>) : <div className="card md:col-span-2"><p className="font-semibold">No events have been published yet.</p><p className="mt-2 text-sm text-stone-600">Please check back for upcoming chapter activities.</p></div>}</div></main></SiteShell>;
}
