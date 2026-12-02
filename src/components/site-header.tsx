import Link from "next/link";
import { Code2 } from "lucide-react";

const links = [
  ["About", "/about"], ["Events", "/events"], ["Projects", "/projects"],
  ["Resources", "/resources"],
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-white/95 backdrop-blur">
      <nav className="container-page flex min-h-[76px] items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3" aria-label="UNCP ACM home">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-black text-[#D4A72C]"><Code2 size={25}/></span>
          <span><strong className="block leading-tight">UNCP ACM</strong><small className="text-stone-500">Student Chapter</small></span>
        </Link>
        <div className="hidden items-center gap-7 text-sm font-semibold md:flex">
          {links.map(([label, href]) => <Link key={href} href={href} className="hover:text-[#9A7110]">{label}</Link>)}
        </div>
        <Link href="/contact" className="rounded-lg bg-black px-4 py-3 text-sm font-bold text-white hover:bg-stone-800">Get Involved</Link>
      </nav>
      <div className="container-page flex gap-5 overflow-x-auto pb-3 text-sm font-medium md:hidden">
        {links.map(([label, href]) => <Link key={href} href={href} className="whitespace-nowrap">{label}</Link>)}
      </div>
    </header>
  );
}
