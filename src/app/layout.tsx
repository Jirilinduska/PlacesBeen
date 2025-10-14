import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers"
import { AppBar } from "@/components/AppBar"
import TopLoader from "@/components/TopLoader"
import EmotionRegistry from "@/components/EmotionRegistry"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Places Been",
    template: "%s | Places Been", 
  },
  description: "Share your travel moments",
  icons: {
    icon: "/images/earth_logo.png",
  }
}

export default async function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode,
}>) {

  return (
      <html lang="en">
        <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        >
          {/* <EmotionRegistry> */}
            <Providers>
                <AppBar />
                <TopLoader />
                {children}
            </Providers>
          {/* </EmotionRegistry> */}
        </body>
      </html>
  );
}
