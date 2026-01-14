import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Spend Recovery Services | L3 Strategy Partners",
  description: "AP recovery, SaaS and cloud recovery, telecom, freight and parcel, and contract compliance reviews. Results-based fee options available.",
  keywords: ["Spend Recovery Services", "AP Recovery", "SaaS Spend", "Telecom Recovery", "Freight Recovery", "Contract Compliance"],
  openGraph: {
    title: "Spend Recovery Services | L3 Strategy Partners",
    description: "AP recovery, SaaS and cloud recovery, telecom, freight and parcel, and contract compliance reviews. Results-based fee options available.",
  },
  twitter: {
    title: "Spend Recovery Services | L3 Strategy Partners",
    description: "AP recovery, SaaS and cloud recovery, telecom, freight and parcel, and contract compliance reviews. Results-based fee options available.",
  },
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
