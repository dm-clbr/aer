import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aer Homes | HVAC Service in Utah",
  description:
    "Aer Homes delivers HVAC installs, repairs, replacements, ductless systems, and duct cleaning with a smoother customer experience."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
