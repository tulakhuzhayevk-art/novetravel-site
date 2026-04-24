import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nova Travel | DMC Partner in China",
  description: "Premium China travel services.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}