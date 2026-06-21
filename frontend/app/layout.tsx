import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import Sidebar from "@/components/Sidebar";
import MobileTopBar from "@/components/MobileTopBar";

const display = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
});
const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "AI Resume Analyzer",
  description: "Upload your resume and a job description. Get a calibrated match score, skill gaps, and rewritten bullet points in seconds — free to run.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body className="font-sans bg-bg text-ink min-h-screen antialiased">
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: "#1B2130",
              color: "#F1F2F6",
              border: "1px solid #262C3D",
              fontSize: "13px",
            },
          }}
        />
        <div className="flex">
          <Sidebar />
          <main className="flex-1 min-h-screen">
            <MobileTopBar />
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
