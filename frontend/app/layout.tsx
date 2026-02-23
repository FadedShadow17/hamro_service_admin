import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hamro Service Admin",
  description: "Admin panel for Hamro Service",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
