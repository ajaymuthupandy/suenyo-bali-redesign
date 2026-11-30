import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Suenyo Eco Retreat | Bamboo Pavilions in Tabanan, Bali",
  description:
    "Five bamboo sanctuaries in the Tabanan jungle. Discover Balinese rituals, thoughtful cuisine and restorative wellness at Suenyo Eco Retreat.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
