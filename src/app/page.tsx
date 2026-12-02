import Link from "next/link";
import { ArrowRight, BookOpen, Code2, Users, CalendarDays, Laptop, Lightbulb } from "lucide-react";
import { SiteShell } from "@/components/site-shell";
import { createClient } from "@/lib/supabase/server";

export const revalidate = 60;

export default async function HomePage() {
  const supabase = await createClient();
  const { data: events } = await supabase.from("events").select("id,title,description,starts_at,location").eq("published", true).gte("starts_at", new Date().toISOString()).order("starts_at").limit(3);
  const { data: announcements } = await supabase.from("announcements").select("id,title,description,created_at").eq("published", true).order("created_at", { ascending: false }).limit(2);
  const { data: projects } = await supabase.from("projects").select("id,title,description,category,github_url").eq("published", true).order("created_at", { ascending: false }).limit(3);

  const pillars = [
    { icon: Code2, title: "Build", body: "Turn ideas into software through projects, experimentation, and collaboration." },
    { icon: BookOpen, title: "Learn", body: "Explore programming, AI, cybersecurity, and the many fields of computing." },
    { icon: Users, title: "Connect", body: "Meet fellow students, share knowledge, and grow your professional network." },
  ];
  return <SiteShell>
    <section className="relative overflow-hidden bg-[#111] text-white">
      <div className="pointer-events-none absolute -right-24 -top-32 h-[30rem] w-[30rem] rounded-full bg-[#D4A72C]/10 blur-3xl"/>
      <div className="container-page relative grid gap-12 py-24 md:grid-cols-[1.15fr_.85fr] md:py-32">
        <div className="self-center">
          <p className="mb-6 inline-flex rounded-full border border-[#D4A72C]/40 px-4 py-2 text-xs font-bold tracking-[.16em] text-[#E5BD55]">STUDENT-LED COMPUTING COMMUNITY</p>
          <h1 className="text-5xl font-black leading-[1.04] tracking-tight md:text-7xl">Build. <span className="text-[#D4A72C]">Learn.</span><br/>Connect.</h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-stone-300">A community for curious minds, aspiring developers, and future technology leaders at UNC Pembroke.</p>
          <div className="mt-9 flex flex-wrap gap-3"><Link href="/contact" className="btn-primary">Get involved <ArrowRight size={18}/></Link><Link href="/events" className="rounded-lg border border-white/30 px-5 py-3.5 font-bold hover:bg-white/10">Explore events</Link></div>
          <p className="mt-7 max-w-lg text-xs leading-5 text-stone-400">An independently maintained student chapter website, not an official university website.</p>
        </div>
        <div className="hidden min-h-[330px] items-center justify-center md:flex">
          <div className="grid h-80 w-80 place-items-center rounded-[2rem] border border-[#D4A72C]/30 bg-gradient-to-br from-stone-800 to-black shadow-2xl"><div className="text-center"><Code2 size={100} className="mx-auto text-[#D4A72C]"/><p className="mt-5 text-2xl font-extrabold">Think Beyond.</p><p className="mt-2 text-sm text-stone-400">Create What&apos;s Next.</p></div></div>
        </div>
      </div>
    </section>
    <section className="container-page py-20">
      <div className="mx-auto mb-12 max-w-2xl text-center"><p className="eyebrow">Who we are</p><h2 className="mt-3 text-3xl font-extrabold md:text-4xl">Computing is better together.</h2><p className="mt-4 leading-7 text-stone-600">The UNCP ACM student chapter brings people together to explore computing, develop practical skills, and build community around technology.</p></div>
      <div className="grid gap-5 md:grid-cols-3">{pillars.map(({icon: Icon,title,body})=><article key={title} className="card transition hover:-translate-y-1 hover:shadow-lg"><span className="grid h-14 w-14 place-items-center rounded-xl bg-[#F8F0D9] text-[#8A650C]"><Icon size={27}/></span><h3 className="mt-6 text-xl font-bold">{title}</h3><p className="mt-3 leading-7 text-stone-600">{body}</p></article>)}</div>
    </section>
    <section className="bg-white py-20"><div className="container-page">
      <div className="mb-9 flex flex-wrap items-end justify-between gap-4"><div><p className="eyebrow">Stay involved</p><h2 className="mt-3 text-3xl font-extrabold">Upcoming events</h2></div><Link href="/events" className="inline-flex items-center gap-2 font-bold">All events <ArrowRight size={17}/></Link></div>
      {events?.length ? <div className="grid gap-5 md:grid-cols-3">{events.map(event=><article key={event.id} className="card"><CalendarDays className="text-[#9A7110]"/><h3 className="mt-4 text-lg font-bold">{event.title}</h3><p className="mt-2 text-sm text-stone-600">{new Date(event.starts_at).toLocaleString("en-US",{dateStyle:"medium",timeStyle:"short"})}</p>{event.location && <p className="mt-1 text-sm text-stone-500">{event.location}</p>}<p className="mt-3 line-clamp-3 text-sm leading-6 text-stone-600">{event.description}</p></article>)}</div> : <div className="rounded-xl border border-dashed border-stone-300 p-8 text-center text-stone-600">Chapter events will appear here when published.</div>}
    </div></section>
    {announcements?.length ? <section className="container-page py-14"><p className="eyebrow">Chapter updates</p><h2 className="mt-3 text-3xl font-extrabold">Latest announcements</h2><div className="mt-6 grid gap-4 md:grid-cols-2">{announcements.map(item=><article key={item.id} className="card"><p className="text-xs text-stone-500">{new Date(item.created_at).toLocaleDateString()}</p><h3 className="mt-2 text-lg font-bold">{item.title}</h3><p className="mt-2 line-clamp-3 text-sm leading-6 text-stone-600">{item.description}</p></article>)}</div></section> : null}
    <section className="container-page py-20">
      <div className="mb-9 flex flex-wrap items-end justify-between gap-4"><div><p className="eyebrow">Member creativity</p><h2 className="mt-3 text-3xl font-extrabold">Featured projects</h2></div><Link href="/projects" className="inline-flex items-center gap-2 font-bold">Explore projects <ArrowRight size={17}/></Link></div>
      {projects?.length ? <div className="grid gap-5 md:grid-cols-3">{projects.map(project=><article key={project.id} className="card"><Laptop className="text-[#9A7110]"/><h3 className="mt-4 text-lg font-bold">{project.title}</h3><p className="mt-3 line-clamp-4 text-sm leading-6 text-stone-600">{project.description}</p>{project.category && <span className="mt-4 inline-block rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold">{project.category}</span>}</article>)}</div> : <div className="rounded-xl border border-dashed border-stone-300 p-8 text-center text-stone-600">Member projects will be featured here.</div>}
    </section>
    <section className="bg-[#111] px-5 py-20 text-center text-white"><div className="mx-auto max-w-2xl"><Lightbulb className="mx-auto mb-5 text-[#D4A72C]" size={34}/><p className="eyebrow">Your next chapter starts here</p><h2 className="mt-3 text-4xl font-black">Ready to build something?</h2><p className="mt-5 leading-7 text-stone-300">You don&apos;t need to be an expert to get involved. Bring your curiosity and learn alongside other students.</p><Link href="/contact" className="btn-primary mt-8">Send a membership inquiry <ArrowRight size={18}/></Link></div></section>
  </SiteShell>;
}
