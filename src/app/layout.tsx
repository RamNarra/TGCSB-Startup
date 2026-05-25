import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AB Cybersecurity | Cybersecurity from a Hacker's Perspective",
  description: "Securing global systems, mapping digital vectors, and neutralizing vulnerabilities. Expert Red Team simulation, Blue Team defenses, and intelligence products.",
  keywords: ["cybersecurity", "red team", "blue team", "penetration testing", "threat intelligence", "ab-cybersecurity", "abcs"],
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
      style={{ colorScheme: "dark" }}
    >
      <body className="min-h-full flex flex-col bg-[#050505] text-[#ededed] selection:bg-[#11ff3b]/20 selection:text-white">
        <Navbar />
        <main className="flex-1 flex flex-col pt-16 sm:pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
