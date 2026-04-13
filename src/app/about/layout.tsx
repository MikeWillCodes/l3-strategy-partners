import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | L3 Strategy Partners",
  description: "Houston-based IT consulting firm helping SMB and mid-market organizations plan, architect, and implement technology solutions.",
  keywords: ["About", "IT Consulting", "Houston", "Technology Strategy"],
  openGraph: {
    title: "About | L3 Strategy Partners",
    description: "Houston-based IT consulting firm helping SMB and mid-market organizations plan, architect, and implement technology solutions.",
  },
  twitter: {
    title: "About | L3 Strategy Partners",
    description: "Houston-based IT consulting firm helping SMB and mid-market organizations plan, architect, and implement technology solutions.",
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
