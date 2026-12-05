import type { Metadata } from "next";
import "./globals.css";
import "./redesign.css";
export const metadata: Metadata = {
  title: { default: "FORM. — Off script.", template: "%s | FORM." },
  description:
    "Contemporary essentials. Discover a new perspective on everyday style and explore the interactive FORM runway.",
  openGraph: {
    title: "FORM. — Off script.",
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
    <html lang="en" data-type="product">
      <head>
        <meta name="page-type" content="product" />
        <meta name="site-kind" content="other" />
      </head>
      <body>{children}</body>
    </html>
  );
}
