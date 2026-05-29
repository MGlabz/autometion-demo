import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AutomationProvider } from "@/lib/automation-context";
import { PlaybackControls } from "@/components/PlaybackControls";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AI Browser Automation Demo",
  description: "Experience the future of AI-driven web automation",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} antialiased bg-slate-950 text-slate-50 relative`}>
        <AutomationProvider>
          {children}
          <PlaybackControls />
        </AutomationProvider>
      </body>
    </html>
  );
}
