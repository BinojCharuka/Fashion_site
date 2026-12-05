import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: { default: "FORM. — Wear your identity.", template: "%s | FORM." },
  description:
    "Contemporary essentials. Discover a new perspective on everyday style and explore the interactive FORM runway.",
  openGraph: {
    title: "FORM. — Wear your identity.",
    description: "Designed for everyday expression.",
    type: "website",
  },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
