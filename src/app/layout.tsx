import type { Metadata } from "next";
import { Cinzel, Great_Vibes, Poppins } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
});

const greatVibes = Great_Vibes({
  variable: "--font-great-vibes",
  weight: "400",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Volakranti 2026 | Dr. Virendra Swarup Group of Institutions",
  description: "Exhilaration Unlimited. Cinematic Event Invitation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth no-scrollbar">
      <body
         className={`${cinzel.variable} ${greatVibes.variable} ${poppins.variable} antialiased bg-black-deep text-white font-poppins selection:bg-gold/30 selection:text-gold`}
      >
        {children}
      </body>
    </html>
  );
}
