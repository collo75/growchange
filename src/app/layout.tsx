import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://www.growchangestrivethrive.com"),
  title: {
    template: "%s | GrowChangeStriveThrive",
    default: "Grow Change Strive Thrive | Counselling Psychology",
  },
  description: "Registered Counselling Psychologist offering therapy in Malvern and online across the UK.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased text-text-body bg-white min-h-screen">
        {children}
      </body>
    </html>
  );
}
