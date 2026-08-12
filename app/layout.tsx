import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";

const displayFont = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const sansFont = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export async function generateMetadata(): Promise<Metadata> {
  const headerStore = await headers();
  const host = headerStore.get("x-forwarded-host") ?? headerStore.get("host") ?? "localhost:3000";
  const protocol = headerStore.get("x-forwarded-proto") ?? (host.includes("localhost") ? "http" : "https");
  const baseUrl = new URL(`${protocol}://${host}`);

  return {
    title: "Cult Travels | Luxury Wine Tourism",
    description:
      "Curated wine experiences, luxury travel planning, and expert-led wine journeys in Bordeaux and beyond.",
    metadataBase: baseUrl,
    openGraph: {
      title: "Cult Travels | Luxury Wine Tourism",
      description:
        "Curated wine experiences and complete travel services in one place -- organized, seamless, and thoughtfully planned.",
      images: ["/og.png"],
    },
    twitter: {
      card: "summary_large_image",
      title: "Cult Travels | Luxury Wine Tourism",
      description:
        "Curated wine experiences and complete travel services in one place -- organized, seamless, and thoughtfully planned.",
      images: ["/og.png"],
    },
    icons: {
      icon: "/favicon.svg",
      shortcut: "/favicon.svg",
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={`${displayFont.variable} ${sansFont.variable}`}>{children}</body>
    </html>
  );
}
