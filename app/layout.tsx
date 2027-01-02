
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ReduxProvider from "./providers";
import SwRegister from "@/components/sw-register";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Log in to your Skipthegames.com account",
  description: "Login to your account at Skipthegames. The world's largest listing of independent escorts, agency escorts and other adult service providers. Posts updated constantly. Skip the games. Get satisfaction.",
  openGraph: {
    title: "Log in to your Skipthegames.com account",
    description:
      "Login to your account at Skipthegames. The world's largest listing of independent escorts, agency escorts and other adult service providers. Posts updated constantly. Skip the games. Get satisfaction.",
    
    siteName: "Skipthegames",
    type: "website",
    locale: "en_US",
  },

  twitter: {
    card: "summary",
    title: "Log in to your Skipthegames.com account",
    description: "Login to your account at Skipthegames. The world's largest listing of independent escorts, agency escorts and other adult service providers. Posts updated constantly. Skip the games. Get satisfaction.",
  },

  robots: {
    index: true,
    follow: true,
  },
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
        <SwRegister />
         <ReduxProvider>{children}</ReduxProvider>
     
      </body>
    </html>
  );
}
