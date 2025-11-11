import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Penetration Testing Playbook",
  description:
    "Comprehensive penetration testing presentation covering methodology, tooling, demonstrations, and remediation strategies."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
