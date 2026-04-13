import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services | L3 Strategy Partners",
  description: "IT strategy, systems architecture, cloud infrastructure, implementation, data analytics, and managed services for SMB and mid-market organizations.",
  keywords: ["IT Services", "IT Strategy", "Cloud Infrastructure", "Systems Architecture", "Software Implementation", "Managed Services"],
  openGraph: {
    title: "Services | L3 Strategy Partners",
    description: "IT strategy, systems architecture, cloud infrastructure, implementation, data analytics, and managed services for SMB and mid-market organizations.",
  },
  twitter: {
    title: "Services | L3 Strategy Partners",
    description: "IT strategy, systems architecture, cloud infrastructure, implementation, data analytics, and managed services for SMB and mid-market organizations.",
  },
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
