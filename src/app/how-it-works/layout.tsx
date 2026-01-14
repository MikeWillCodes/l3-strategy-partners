import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How It Works | L3 Strategy Partners",
  description: "Three-step spend recovery process with minimal lift for finance teams.",
};

export default function HowItWorksLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
