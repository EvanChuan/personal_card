import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "3D Interactive Card | Evan Chuan",
  description: "3D Reconstruction Engineer & Software Developer",
  viewport: "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no",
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
