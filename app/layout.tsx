import type { Metadata } from "next";
import {Geist, Geist_Mono, IBM_Plex_Serif, Mona_Sans} from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";

import Navbar from "@/components/Navbar";
import "./globals.css";

const ibmPlexSerif = IBM_Plex_Serif({
    variable: '--font-ibm-plex-serif',
    subsets: ['latin'],
    weight: ['400', '500', '600', '700'],
    display: 'swap'
})

const monaSans = Mona_Sans({
    variable: '--font-mona-sans',
    subsets: ['latin'],
    display: 'swap'
})

export const metadata: Metadata = {
  title: "Bookly",
  description: "Bring your books to life with AI. Upload PDFs and chat with your content naturally using voice.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body
          className={`${ibmPlexSerif.variable} ${monaSans.variable} relative font-sans antialiased`}
        >
          <Navbar />
          <main className="page-content-offset">{children}</main>
        </body>
      </html>
    </ClerkProvider>
  );
}