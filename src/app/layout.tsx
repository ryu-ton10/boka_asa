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
  keywords: ['VOCALOID', 'ボカロ', 'ボカ朝', 'ボカロ曲！朝までそれ正解！', 'ボカロ曲', 'クイズ', '音楽', '配信', 'YouTube', 'Twitch'],
  openGraph: {
    title: "ボカロ曲！朝までそれ正解！",
    description: "ボカロ好きが集う配信企画「ボカロ曲！朝までそれ正解！」の公式サイトです。",
    images: [
      {
        url: 'https://d292ziq7olgvdp.cloudfront.net/meta-icon.webp',
        width: 1200,
        height: 630,
        alt: 'ボカロ曲！朝までそれ正解！',
      },
    ],
    locale: 'ja_JP',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "ボカロ曲！朝までそれ正解！",
    description: "ボカロ好きが集う配信企画「ボカロ曲！朝までそれ正解！」の公式サイトです。",
    images: ['https://d292ziq7olgvdp.cloudfront.net/meta-icon.webp'],
  },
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
