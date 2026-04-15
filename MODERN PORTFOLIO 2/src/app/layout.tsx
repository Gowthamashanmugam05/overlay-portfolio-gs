import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import ScrollProgress from "@/components/ScrollProgress";
import Navbar from "@/components/Navbar";
import MouseGlow from "@/components/MouseGlow";
import PageTitle from "@/components/PageTitle";
import BackToTop from "@/components/BackToTop";
import Preloader from "@/components/Preloader";
import FeedbackPopup from "@/components/FeedbackPopup";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Gowthama Shanmugam V | AI Engineer & Full-Stack Developer",
  description: "Advanced AI Engineer skilled in Python, MERN, GenAI, and RAG architectures.",
  keywords: ["Gowthama Shanmugam V", "AI Engineer", "Full-Stack Developer", "Python", "GenAI", "RAG"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-black scroll-smooth" suppressHydrationWarning>
      <body className={`${inter.variable} ${outfit.variable} font-sans text-white antialiased selection:bg-white/20`}>
        <Preloader />
        <FeedbackPopup />
        <div className="noise-bg" />
        <PageTitle />
        <CustomCursor />
        <ScrollProgress />
        <MouseGlow />
        <Navbar />
        <BackToTop />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
