import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Approach | L3 Strategy Partners",
  description: "Four-phase approach to IT consulting — from discovery and assessment through implementation and ongoing support.",
};

export default function HowItWorksLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
