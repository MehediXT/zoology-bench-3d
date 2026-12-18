import type { Metadata } from "next";
import { Geist, Geist_Mono, Noto_Sans_Bengali } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const notoBengali = Noto_Sans_Bengali({
  variable: "--font-noto-bengali",
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Zoology Bench 3D — Interactive Entomology & Zoology Atlas (EN / বাংলা)",
  description:
    "Interactive sunlit 3D natural history & zoology atlas featuring 26 realistic organisms across all 9 animal phyla, 12 Levels of Life, virtual 3D dissection, side-by-side comparison, compound microscope, dichotomous key, and English/Bangla support.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${notoBengali.variable} h-full antialiased`}
    >
      <body
        className="h-full overflow-hidden bg-[#f1ede4] font-sans text-[#23211b] selection:bg-[#d9e4c5] selection:text-[#2f3b19]"
        style={{
          fontFamily:
            "var(--font-geist-sans), var(--font-noto-bengali), system-ui, sans-serif",
        }}
      >
        {children}
      </body>
    </html>
  );
}
