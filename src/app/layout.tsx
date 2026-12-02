import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "UNCP ACM | Student Chapter", template: "%s | UNCP ACM" },
  description: "A student-led computing community at the University of North Carolina at Pembroke.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
