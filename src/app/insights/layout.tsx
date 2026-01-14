import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Insights | L3 Strategy Partners",
  description: "Spend recovery insights for CFOs, Controllers, and finance leaders.",
};

export default function InsightsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
