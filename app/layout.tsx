import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Balkrishna Ravada | Full-Stack Developer",
  description:
    "Full-Stack Developer crafting immersive digital experiences with modern web technologies.",
  openGraph: {
    title: "Balkrishna Ravada | Full-Stack Developer",
    description: "Full-Stack Developer crafting immersive digital experiences.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">{children}</body>
    </html>
  );
}
