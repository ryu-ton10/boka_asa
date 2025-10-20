import type { Metadata } from "next";
import { Geist, Geist_Mono, Dela_Gothic_One } from "next/font/google";
import "./globals.css";
import { Header } from './components/header';
import { Footer } from './components/footer';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const delaGothicOne = Dela_Gothic_One({
  variable: "--font-dela-gothic-one",
  weight: "400"
});

export const metadata: Metadata = {
  title: "ボカロ曲！朝までそれ正解！",
  description: "ボカロ好きが集う配信企画「ボカロ曲！朝までそれ正解！」の公式サイトです。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={`${geistSans.variable} ${geistMono.variable} ${delaGothicOne.variable}`}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
