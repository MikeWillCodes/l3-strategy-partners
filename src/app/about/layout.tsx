import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About L3 Strategy Partners | Spend Recovery",
  description: "Houston-based spend recovery specialists serving finance teams nationwide.",
  keywords: ["Spend Recovery", "About", "Finance", "AP Recovery"],
  openGraph: {
    title: "About L3 Strategy Partners | Spend Recovery",
    description: "Houston-based spend recovery specialists serving finance teams nationwide.",
  },
  twitter: {
    title: "About L3 Strategy Partners | Spend Recovery",
    description: "Houston-based spend recovery specialists serving finance teams nationwide.",
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
