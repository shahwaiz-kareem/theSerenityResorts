// app/layout.jsx
import {
  Geist,
  Geist_Mono,
  Noto_Sans,
  Playfair_Display,
} from "next/font/google";
import "../globals.css";
import { cn } from "@/lib/utils";
import Navbar from "@/components/landing/shared/Navbar";
import { Toaster } from "@/components/ui/sonner";
import { uiSettings } from "../content";

const playfairDisplayHeading = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
});

const notoSans = Noto_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: uiSettings.brandName,
  description: uiSettings.metaDesc,
};
export default async function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full antialiased scroll-smooth ",
        geistSans.variable,
        geistMono.variable,
        notoSans.variable,
        playfairDisplayHeading.variable
      )}
      suppressHydrationWarning
    >
      <body>
        {/* Main Page Content */}
        <main className="flex- fle flex-col w-full relative z-0">
          <Navbar />
          {children}
        </main>
        <Toaster richColors closeButton />
      </body>
    </html>
  );
}
