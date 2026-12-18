import type { Metadata } from "next";
import {
  Geist,
  Geist_Mono,
  Newsreader,
  Noto_Sans_Bengali,
} from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500", "600", "700"],
});

const notoBengali = Noto_Sans_Bengali({
  variable: "--font-noto-bengali",
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Zoology Bench 3D — Interactive Entomology & Zoology Atlas (EN / বাংলা)",
  description:
    "Interactive sunlit 3D natural history & zoology atlas featuring 32 realistic organisms (including Hydra & Rui Fish) across all 9 animal phyla, 16 Levels of Life, virtual 3D dissection with live ECG hemodynamics, side-by-side comparison, compound microscope, dichotomous key, and English/Bangla support.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${newsreader.variable} ${notoBengali.variable} h-full antialiased`}
    >
      <body
        className="h-full overflow-hidden bg-[#efeae0] font-sans text-[#211e18] selection:bg-[#d8e3c4] selection:text-[#2a3616]"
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
