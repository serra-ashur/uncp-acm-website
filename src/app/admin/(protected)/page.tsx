import Link from "next/link";
import { requireAdmin } from "@/lib/admin";
import { CalendarDays, FolderGit2, Megaphone, Users, BookOpen, Inbox } from "lucide-react";

export default async function AdminDashboardPage() {
  const { supabase, role } = await requireAdmin();
  const [events, projects] = await Promise.all([
    supabase.from("events").select("*",{count:"exact",head:true}),
    supabase.from("projects").select("*",{count:"exact",head:true}),
  ]);
  const inquiryStats = role === "editor" ? null : await Promise.all([
    supabase.from("membership_inquiries").select("*",{count:"exact",head:true}),
    supabase.from("membership_inquiries").select("*",{count:"exact",head:true}).eq("status","new"),
  ]);
  const stats = [
    ...(role === "editor" ? [] : [{label:"All inquiries",value:inquiryStats?.[0]?.count??0,icon:Inbox},{label:"New inquiries",value:inquiryStats?.[1]?.count??0,icon:Users}]),
    {label:"Events",value:events.count??0,icon:CalendarDays},{label:"Projects",value:projects.count??0,icon:FolderGit2}
  ];
  const modules = [{label:"Events",href:"/admin/events",icon:CalendarDays},{label:"Projects",href:"/admin/projects",icon:FolderGit2},{label:"Announcements",href:"/admin/announcements",icon:Megaphone},{label:"Officers",href:"/admin/officers",icon:Users},{label:"Resources",href:"/admin/resources",icon:BookOpen},...(role === "editor" ? [] : [{label:"Membership inquiries",href:"/admin/inquiries",icon:Inbox}])];
  return <main><div className="mb-8"><p className="eyebrow">Admin workspace</p><h1 className="mt-2 text-3xl font-black">Dashboard</h1><p className="mt-2 text-stone-600">Manage the chapter website and review member interest.</p></div><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{stats.map(({label,value,icon:Icon})=><div key={label} className="rounded-xl border border-stone-200 bg-white p-5"><Icon className="text-[#9A7110]" size={22}/><p className="mt-4 text-sm text-stone-500">{label}</p><p className="mt-1 text-3xl font-black">{value}</p></div>)}</div><h2 className="mb-4 mt-10 text-xl font-bold">Content management</h2><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{modules.map(({label,href,icon:Icon})=><Link key={href} href={href} className="flex items-center gap-4 rounded-xl border border-stone-200 bg-white p-5 hover:border-[#D4A72C] hover:shadow-sm"><span className="grid h-11 w-11 place-items-center rounded-lg bg-[#F8F0D9] text-[#8A650C]"><Icon size={21}/></span><span className="font-bold">{label}</span></Link>)}</div><p className="mt-8 text-xs leading-5 text-stone-500">Administrator accounts are provisioned manually through Supabase. This dashboard does not offer public or self-service admin registration.</p></main>;
}
