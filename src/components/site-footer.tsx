import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-stone-200 bg-white">
      <div className="container-page grid gap-8 py-12 md:grid-cols-[1fr_auto]">
        <div>
          <strong className="text-lg">UNCP ACM Student Chapter</strong>
          <p className="mt-2 max-w-xl text-sm leading-6 text-stone-600">A student-led community exploring computing, building skills, and connecting people through technology.</p>
          <p className="mt-4 max-w-2xl text-xs leading-5 text-stone-500">This website is independently maintained by the student chapter. It is not an official website of, or operated by, the University of North Carolina at Pembroke. University names and marks remain the property of their respective owners.</p>
        </div>
        <div className="flex flex-wrap gap-5 text-sm font-semibold">
          <Link href="/about">About</Link><Link href="/events">Events</Link><Link href="/projects">Projects</Link><Link href="/contact">Contact</Link><Link href="/admin/login">Admin</Link>
        </div>
      </div>
      <div className="border-t border-stone-100 py-4 text-center text-xs text-stone-500">© {new Date().getFullYear()} UNCP ACM Student Chapter. Independently maintained.</div>
    </footer>
  );
}
