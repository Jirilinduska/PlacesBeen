import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/Providers"
import { AppBar } from "@/components/AppBar"
import TopLoader from "@/components/TopLoader"
import { ModalCompleteProfile } from "@/components/ModalCompleteProfile"
import { Baloo_2 } from "next/font/google"

const baloo2 = Baloo_2({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-baloo2", 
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
      <body className={`${baloo2.variable} antialiased`}>
        <Providers>
          <AppBar />
          <TopLoader />
          {children}
          <ModalCompleteProfile />
        </Providers>
      </body>
    </html>
  );
}
