import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ZOOLOGIA 3D — Natural History, Entomology & Levels of Life Atlas",
  description:
    "Interactive sunlit 3D natural history & zoology atlas featuring 18 realistic organisms (10 insect orders, invertebrates, vertebrates, and the eukaryotic animal cell), 12 Levels of Life, comparative phylogeny, X-Ray anatomy, and practical exams.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="h-full overflow-hidden bg-[#f1ede4] font-sans text-[#23211b] selection:bg-[#d9e4c5] selection:text-[#2f3b19]">
        {children}
      </body>
    </html>
  );
}
