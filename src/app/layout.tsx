import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "700", "800", "900"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://gh-wrapped-seven.vercel.app"),
  title: "gh wrapped | Your GitHub year, beautifully wrapped.",
  description: "Get a Spotify Wrapped-style experience for any GitHub username. See your commits, top language, and more.",
  openGraph: {
    title: "gh wrapped",
    description: "Your GitHub year in review.",
    images: [{ url: "/og-image.png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
