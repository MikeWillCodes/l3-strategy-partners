import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | L3 Strategy Partners",
  description: "Request a recovery estimate and share your spend data availability.",
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
