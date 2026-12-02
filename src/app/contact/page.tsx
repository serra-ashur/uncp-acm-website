import type { Metadata } from "next";
import { SiteShell } from "@/components/site-shell";
import { MembershipForm } from "@/components/membership-form";
export const metadata: Metadata = { title: "Get Involved" };
export default function ContactPage() {
  return <SiteShell><main><section className="bg-[#111] px-5 py-16 text-center text-white md:py-20"><p className="eyebrow">Get involved</p><h1 className="mt-3 text-4xl font-black md:text-5xl">Join the community.</h1><p className="mx-auto mt-5 max-w-xl leading-7 text-stone-300">Interested in computing, technology, or meeting other students who share your interests? Send us a membership inquiry.</p></section><section className="container-page max-w-3xl py-14"><div className="card p-6 md:p-9"><h2 className="text-2xl font-bold">Membership inquiry</h2><p className="mb-8 mt-3 text-sm leading-6 text-stone-600">Complete this form and an authorized chapter representative can follow up with information about getting involved.</p><MembershipForm/></div></section></main></SiteShell>;
}
