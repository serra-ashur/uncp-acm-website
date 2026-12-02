"use client";

import { useActionState } from "react";
import { submitInquiry, type InquiryState } from "@/app/contact/actions";

const initialState: InquiryState = { ok: false, message: "" };

export function MembershipForm() {
  const [state, action, pending] = useActionState(submitInquiry, initialState);
  if (state.ok) return <div role="status" className="rounded-xl border border-green-200 bg-green-50 p-5 text-green-900"><strong>Inquiry received</strong><p className="mt-2 text-sm">{state.message}</p></div>;

  return <form action={action} className="space-y-5">
    <div className="absolute -left-[10000px]" aria-hidden="true"><label>Leave this field empty<input name="website" tabIndex={-1} autoComplete="off"/></label></div>
    <div><label htmlFor="name" className="mb-2 block text-sm font-semibold">Full name *</label><input id="name" name="name" required minLength={2} maxLength={100} autoComplete="name" className="field" placeholder="Your name"/></div>
    <div><label htmlFor="email" className="mb-2 block text-sm font-semibold">Email address *</label><input id="email" name="email" type="email" required maxLength={254} autoComplete="email" className="field" placeholder="you@example.com"/></div>
    <div><label htmlFor="major" className="mb-2 block text-sm font-semibold">Major / field of study</label><input id="major" name="major" maxLength={100} className="field" placeholder="Computer Science, Biology, etc."/></div>
    <div><label htmlFor="year" className="mb-2 block text-sm font-semibold">Year of study</label><select id="year" name="year_of_study" defaultValue="" className="field"><option value="">Select your year</option>{["Freshman","Sophomore","Junior","Senior","Graduate student","Other"].map(v=><option key={v}>{v}</option>)}</select></div>
    <div><label htmlFor="message" className="mb-2 block text-sm font-semibold">What are you interested in?</label><textarea id="message" name="message" maxLength={2000} rows={4} className="field" placeholder="Tell us a little about your interests..."/></div>
    <p className="text-xs leading-5 text-stone-500">Your information will be used by authorized chapter administrators to respond to your inquiry. Please do not include sensitive personal information.</p>
    {state.message && <p role="alert" className="text-sm text-red-700">{state.message}</p>}
    <button disabled={pending} className="btn-primary w-full disabled:opacity-60">{pending ? "Submitting..." : "Submit membership inquiry"}</button>
  </form>;
}
