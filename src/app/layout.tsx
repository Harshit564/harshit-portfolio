import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ScrollProvider from "@/components/ScrollProvider";
import CursorGlow from "@/components/CursorGlow";
import Header from "@/components/Header";
import CommandPalette from "@/components/CommandPalette";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Harshit Singh | Senior Android Engineer & Performance Expert",
  description: "Personal portfolio of Harshit Singh, Senior Software Engineer at Samsung R&D. Building AI-powered mobile experiences, WearOS platforms, and high-performance Android systems.",
  keywords: ["Android Engineer", "Kotlin Developer", "Performance Engineering", "Samsung R&D", "WearOS", "Mobile AI", "System Design"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-black text-white selection:bg-primary/20 selection:text-white">
        <ScrollProvider>
          <CursorGlow />
          <Header />
          <CommandPalette />
          <main className="flex-grow flex flex-col">{children}</main>
        </ScrollProvider>
      </body>
    </html>
  );
}
