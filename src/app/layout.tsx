import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Aroussi Ben Aribia | Software Engineer & Full-Stack Developer",
  description: "Portfolio of Aroussi Ben Aribia, Software Engineering Student at ESPRIT. Hands-on experience across six internships in Spring Boot microservices, Angular, Flutter, CI/CD pipelines, and pre-production audit tooling.",
  keywords: [
    "Aroussi Ben Aribia",
    "Full-Stack Developer",
    "Software Engineer",
    "Spring Boot",
    "Angular",
    "Flutter",
    "DevOps",
    "CI/CD Gate",
    "Microservices",
    "ESPRIT",
    "Vermeg"
  ],
  authors: [{ name: "Aroussi Ben Aribia" }],
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#07090e] text-slate-100 min-h-screen selection:bg-indigo-600 selection:text-white`}
      >
        {children}
      </body>
    </html>
  );
}
