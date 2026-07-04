import type { Metadata } from "next";
import {
  Libre_Baskerville,
  Playfair_Display,
  Special_Elite,
  UnifrakturCook,
} from "next/font/google";
import "./globals.css";

const baskerville = Libre_Baskerville({
  variable: "--font-baskerville",
  weight: ["400", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

const specialElite = Special_Elite({
  variable: "--font-elite",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const unifraktur = UnifrakturCook({
  variable: "--font-nameplate",
  weight: "700",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

const title = "The Darwich Record — Ali Darwich, Software Engineer";
const description =
  "The personal record of Ali Darwich — a full-stack software engineer building web and mobile products end to end. Experience, projects, and correspondence.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: "The Darwich Record",
  authors: [{ name: "Ali Darwich" }],
  creator: "Ali Darwich",
  keywords: [
    "Ali Darwich",
    "software engineer",
    "full-stack developer",
    "React",
    "React Native",
    "Next.js",
    "Laravel",
    "portfolio",
    "Beirut",
    "Lebanon",
  ],
  openGraph: {
    type: "website",
    title,
    description,
    siteName: "The Darwich Record",
    locale: "en_US",
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  icons: { icon: "/icon.svg" },
};

export const viewport = {
  themeColor: "#211c15",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${baskerville.variable} ${playfair.variable} ${specialElite.variable} ${unifraktur.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
