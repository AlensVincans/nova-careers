import type { Metadata } from "next";
import "./globals.css";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Careers at Nova | Join Our Team",

  metadataBase: new URL(siteUrl),

  description:
    "Explore open positions at Nova, discover our company culture and find your next career opportunity in technology.",

  applicationName: "Nova Careers",

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Careers at Nova | Join Our Team",
    description:
      "Discover career opportunities at Nova and join a team building meaningful technology.",
    siteName: "Nova Careers",
    locale: "en_US",
    type: "website",
    url: "/",
  },

  twitter: {
    card: "summary_large_image",
    title: "Careers at Nova | Join Our Team",
    description:
      "Discover open positions and build your future at Nova.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}