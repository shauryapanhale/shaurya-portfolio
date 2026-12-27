import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import ThemeProvider from "@/components/ui/ThemeProvider";
import SmoothScroll from "@/components/ui/SmoothScroll";
import Nav from "@/components/ui/Nav";
import Interactions from "@/components/ui/Interactions";
import "./globals.css";

const space = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shaurya Panhale | ML, Deep Learning, Full-Stack, Agentic AI",
  description:
    "Portfolio of Shaurya Panhale, an AI and Data Science student in Pune building ML, deep learning, full-stack and agentic AI products.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${space.variable} ${jetbrains.variable}`}
    >
      <body className="min-h-screen font-sans text-fg">
        <script
          dangerouslySetInnerHTML={{
            __html: "if(location.pathname==='/')document.documentElement.dataset.intro='zoom'",
          }}
        />
        <div aria-hidden className="ambient">
          <span className="blob-a" />
          <span className="blob-b" />
          <span className="blob-c" />
        </div>
        <ThemeProvider>
          <SmoothScroll>
            <Nav />
            <Interactions />
            {children}
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}