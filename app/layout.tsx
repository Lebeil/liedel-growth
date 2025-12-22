import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Growth & Code | Freelance Growth Marketer & Développeur Web3",
  description: "Expert freelance en Growth Marketing (SEO, SEA, GEO), Développement Web (React, Next.js) et Blockchain (Solidity, DeFi). Boostez votre croissance avec une approche data-driven.",
  keywords: ["Growth Hacker", "Freelance SEO", "Freelance SEA", "Développeur Web3", "Développeur Blockchain", "Expert DeFi", "Growth Marketing", "React Developer", "Solidity", "Next.js"],
  openGraph: {
    title: "Growth & Code | Freelance Growth Marketer & Développeur Web3",
    description: "Expert freelance en Growth Marketing et Développement Web3. Boostez votre croissance avec une approche data-driven.",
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
