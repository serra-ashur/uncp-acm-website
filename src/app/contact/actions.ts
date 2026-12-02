"use server";

import { createClient } from "@/lib/supabase/server";

export type InquiryState = { ok: boolean; message: string };

export async function submitInquiry(_prev: InquiryState, formData: FormData): Promise<InquiryState> {
  // Honeypot: normal visitors leave this hidden field blank.
  if (String(formData.get("website") ?? "").trim()) return { ok: true, message: "Thanks! Your inquiry has been received." };

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const major = String(formData.get("major") ?? "").trim() || null;
  const year = String(formData.get("year_of_study") ?? "").trim() || null;
  const message = String(formData.get("message") ?? "").trim() || null;

  if (name.length < 2 || name.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return { ok: false, message: "Please enter a valid name and email address." };
  }
  if ((major && major.length > 100) || (year && year.length > 50) || (message && message.length > 2000)) {
    return { ok: false, message: "One or more fields are too long." };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("membership_inquiries").insert({
    name, email, major, year_of_study: year, message, status: "new",
  });
  if (error) {
    console.error("Membership inquiry submission failed:", error.message);
    return { ok: false, message: "We couldn't submit your inquiry right now. Please try again later." };
  }
  return { ok: true, message: "Thanks! Your inquiry has been received. A chapter representative can follow up with you." };
}
