import type { Metadata } from "next";
import { Fredoka, Dancing_Script } from "next/font/google";
import "./globals.css";

const fredoka = Fredoka({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const dancingScript = Dancing_Script({
  variable: "--font-title",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Happy Birthday Mummy Ibk!",
  description: "A celebration in photos - Happy Birthday Mummy Ibk!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${fredoka.variable} ${dancingScript.variable} antialiased font-body`}
      >
        {children}
      </body>
    </html>
  );
}
