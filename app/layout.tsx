import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Northhike - Design System Demo",
  description: "Clean, Modern, Nature-inspired UI Kit & Brand Identity for Northhike",
  keywords: ["Northhike", "Hiking", "Mountain", "Design System", "UI Kit"],
  openGraph: {
    title: "Northhike - Design System Demo",
    description: "Clean, Modern, Nature-inspired UI Kit & Brand Identity",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
