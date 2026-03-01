import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KodNest Premium Build System",
  description: "Project 3: AI Resume Builder Build Track",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen bg-gray-50">
        {children}
      </body>
    </html>
  );
}