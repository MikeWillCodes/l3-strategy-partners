import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Results | L3 Strategy Partners",
  description: "Anonymized spend recovery examples and findings.",
  robots: "noindex, nofollow",
};

export default function CaseStudiesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
