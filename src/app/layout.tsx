import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Careers at Nova | Join Our Team",
  description:
    "Explore career opportunities at Nova and join a team building meaningful technology.",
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