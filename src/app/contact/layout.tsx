import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | L3 Strategy Partners",
  description: "Get in touch with L3 Strategy Partners. Tell us about your project or technology challenge.",
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
