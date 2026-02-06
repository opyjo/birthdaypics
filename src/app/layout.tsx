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
  title: "Mrs Loretta Iyabode Folorunsho's 60th Birthday Party!",
  description: "A celebration in photos - Mrs Loretta Iyabode Folorunsho's 60th Birthday Party!",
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
