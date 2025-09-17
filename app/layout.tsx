import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./Header";
import { ChevronRight } from "lucide-react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Monday",
  description: "Created with Next.js and Tailwind CSS",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
    <div className=" flex bg-[#000000] text-[#e1e1e1] items-center justify-center text-xs gap-4 p-4 text-center">
        <h1>
          We&apos;re exicted to ofer yu an exclusive promotionto <br className="block sm:hidden"/>
           save 37% off our starter advanced plans
        </h1>
        <span className="gap-2 flex cursor-pointer items-center underline">
          Learn more
           <ChevronRight size={18}/>
        </span>
    </div>
        <Header/>
        {children}
      </body>
    </html>
  );
}
