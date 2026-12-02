import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { LayoutDashboard, CalendarDays, FolderGit2, Megaphone, Users, BookOpen, Inbox, LogOut, ExternalLink } from "lucide-react";

const nav = [
  ["Overview","/admin",LayoutDashboard],
  ["Events","/admin/events",CalendarDays],
  ["Projects","/admin/projects",FolderGit2],
  ["Announcements","/admin/announcements",Megaphone],
  ["Officers","/admin/officers",Users],
  ["Resources","/admin/resources",BookOpen],
  ["Inquiries","/admin/inquiries",Inbox],
] as const;

export default async function ProtectedAdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");
  const { data: admin } = await supabase.from("admin_users").select("role").eq("user_id",user.id).maybeSingle();
  if (!admin) { await supabase.auth.signOut(); redirect("/admin/login"); }

  const visibleNav = admin.role === "editor" ? nav.filter(([label]) => label !== "Inquiries") : nav;

  return <div className="min-h-screen bg-stone-100 md:grid md:grid-cols-[250px_1fr]">
    <aside className="bg-[#111] p-5 text-white md:min-h-screen">
      <Link href="/" className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-lg bg-[#D4A72C] font-black text-black">A</span><span><strong>UNCP ACM</strong><small className="block text-xs text-stone-400">Admin workspace</small></span></Link>
      <p className="mb-3 mt-9 text-[10px] font-bold uppercase tracking-[.18em] text-stone-500">Management</p>
      <nav className="grid grid-cols-2 gap-1 md:grid-cols-1">{visibleNav.map(([label,href,Icon])=><Link key={href} href={href} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-stone-300 hover:bg-white/10 hover:text-white"><Icon size={17}/>{label}</Link>)}</nav>
      <div className="mt-8 border-t border-white/10 pt-5 text-xs text-stone-400">Signed in as <span className="font-semibold text-[#D4A72C]">{admin.role}</span><p className="mt-1 break-all">{user.email}</p></div>
      <div className="mt-5 flex flex-wrap gap-4 text-sm"><Link href="/" className="inline-flex items-center gap-2 text-stone-300"><ExternalLink size={14}/> View site</Link><form action="/auth/signout" method="post"><button className="inline-flex items-center gap-2 text-stone-300"><LogOut size={14}/> Sign out</button></form></div>
    </aside>
    <div className="min-w-0"><header className="border-b border-stone-200 bg-white px-6 py-5"><p className="text-sm font-semibold">Website administration</p></header><div className="mx-auto max-w-6xl p-5 md:p-8">{children}</div></div>
  </div>;
}
