import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/site-shell";
import { SectionHeading } from "@/components/section-heading";
import { createClient } from "@/lib/supabase/server";
import { Code2, ExternalLink } from "lucide-react";
export const metadata: Metadata = { title: "Projects" };
export const revalidate = 60;
export default async function ProjectsPage() {
  const supabase = await createClient();
  const { data } = await supabase.from("projects").select("*").eq("published",true).order("created_at",{ascending:false});
  return <SiteShell><main className="container-page py-16 md:py-24"><SectionHeading eyebrow="Member creativity" title="Projects" description="Explore things chapter members are building, from class projects and experiments to collaborative software."/><div className="grid gap-5 md:grid-cols-2">{data?.length ? data.map(project=><article className="card" key={project.id}><Code2 className="text-[#9A7110]" size={26}/><h2 className="mt-4 text-xl font-bold">{project.title}</h2><p className="mt-3 whitespace-pre-wrap leading-7 text-stone-600">{project.description}</p>{project.category && <p className="mt-4 text-xs font-bold uppercase tracking-wider text-stone-500">{project.category}</p>}{project.technologies?.length ? <div className="mt-3 flex flex-wrap gap-2">{project.technologies.map((tech:string)=><span key={tech} className="rounded-full bg-stone-100 px-3 py-1 text-xs">{tech}</span>)}</div>:null}{project.github_url && <Link className="mt-5 inline-flex items-center gap-2 text-sm font-bold hover:text-[#8A650C]" href={project.github_url} target="_blank" rel="noreferrer">View project <ExternalLink size={15}/></Link>}</article>) : <div className="card md:col-span-2">Member projects will appear here as they are published.</div>}</div></main></SiteShell>;
}
