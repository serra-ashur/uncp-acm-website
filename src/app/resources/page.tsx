import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/site-shell";
import { SectionHeading } from "@/components/section-heading";
import { createClient } from "@/lib/supabase/server";
import { BookOpen, ExternalLink } from "lucide-react";
export const metadata: Metadata = { title: "Resources" };
export const revalidate = 60;
export default async function ResourcesPage() {
  const supabase = await createClient();
  const { data } = await supabase.from("resources").select("*").eq("published",true).order("sort_order").order("title");
  return <SiteShell><main className="container-page py-16 md:py-24"><SectionHeading eyebrow="Learn and explore" title="Resources" description="A growing collection of learning materials, tools, tutorials, and opportunities for computing students."/><div className="grid gap-5 md:grid-cols-2">{data?.length ? data.map(item=><article className="card" key={item.id}><BookOpen className="text-[#9A7110]" size={25}/><h2 className="mt-4 text-xl font-bold">{item.title}</h2>{item.category && <p className="mt-1 text-xs font-bold uppercase tracking-wider text-stone-500">{item.category}</p>}<p className="mt-3 leading-7 text-stone-600">{item.description}</p>{item.url && <Link href={item.url} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-bold">Open resource <ExternalLink size={15}/></Link>}</article>) : <div className="card md:col-span-2">Resources will be added by chapter administrators.</div>}</div></main></SiteShell>;
}
