import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cult Travels Admin",
  description: "Administrative dashboard for Cult Travels bookings, clients, and journeys.",
};

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
