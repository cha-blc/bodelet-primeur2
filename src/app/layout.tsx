import "../styles/globals.css";
import Header from "@/components/layout/Header";

import { Playfair_Display, Inter } from "next/font/google";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-title"
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body"
});
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className={`${playfair.variable} ${inter.variable}`}>

        <Header />

        {children}

      </body>
    </html>
  );
}