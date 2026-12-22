import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://thevinodpatidar.com"),
  title: {
    default: "Vinod Patidar — Software Engineer, Independent Builder & Writer",
    template: "%s | Vinod Patidar",
  },
  description: "Notes from building software, exploring AI agents, skills, MCP, infrastructure, and workflows.",
  keywords: ["Vinod Patidar", "software engineer", "AI agents", "MCP", "agent skills", "AI infrastructure", "AI workflows", "independent builder"],
  authors: [{ name: "Vinod Patidar" }],
  creator: "Vinod Patidar",
  publisher: "Vinod Patidar",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Vinod Patidar — Notes from the workbench",
    description: "Notes from building software, exploring ideas, and figuring things out.",
    url: "https://thevinodpatidar.com",
    siteName: "Vinod Patidar",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vinod Patidar — Notes from the workbench",
    description: "Notes from building software, exploring ideas, and figuring things out.",
    creator: "@thevinodpatidar",
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#f5f3ed" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>{children}</body>
    </html>
  );
}
