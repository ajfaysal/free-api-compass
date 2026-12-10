import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Free API Compass — find free APIs that are actually alive",
  description:
    "A live health-checked directory of free APIs for builders on a $0 budget. Search, filter, check every API live, compare free tiers side by side.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-zinc-950 text-zinc-100 antialiased">{children}</body>
    </html>
  );
}
