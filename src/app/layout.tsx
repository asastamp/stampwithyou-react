import type { Metadata } from "next";

import { K2D } from "next/font/google";

import "./globals.css";

const k2d = K2D({ subsets: ["thai"], weight: ["300", "500", "600"] });

export const metadata: Metadata = {
  title: "Kittiphan (Stamp) Nilprakobkul | Senior Software Engineer",
  description:
    "Senior Software Engineer and acting Tech Lead in Bangkok with 7+ years across loyalty, fintech and high-traffic media platforms. Java / Kotlin Spring Boot, Node.js, Next.js, MongoDB, Azure and AWS. แสตมป์ กิตติพันธ์ นิลประกอบกุล วิศวะคอม จุฬาฯ",
  keywords: [
    "Kittiphan Nilprakobkul",
    "กิตติพันธ์ นิลประกอบกุล",
    "แสตมป์",
    "Stamp",
    "Senior Software Engineer",
    "Tech Lead",
    "Backend Engineer",
    "Full Stack Developer",
    "Bangkok",
  ],
  authors: [{ name: "Kittiphan Nilprakobkul" }],
  openGraph: {
    type: "profile",
    title: "Kittiphan (Stamp) Nilprakobkul | Senior Software Engineer",
    description:
      "Senior Software Engineer and acting Tech Lead in Bangkok. Loyalty, fintech and high-traffic media platforms.",
    images: ["/resume/profile.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={k2d.className}>{children}</body>
    </html>
  );
}
