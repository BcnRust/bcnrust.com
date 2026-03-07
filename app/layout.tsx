import type { Metadata } from "next";
import { Geist, Geist_Mono, JetBrains_Mono, Syne } from "next/font/google";
import "./globals.css";


const jebtrains = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  title: "bcnrust",
  description: "the barcelona rust community",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta property="og:title" content="BcnRust" />
        <meta property="og:description" content="the barcelona rust community." />
        <meta property="og:image" content="/banner_bcnrust.png" />
        <meta property="og:url" content="https://bcnrust.com" />
        <meta property="og:type" content="website" />
      </head>
      <body
        className={`${syne.variable} ${jebtrains.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
