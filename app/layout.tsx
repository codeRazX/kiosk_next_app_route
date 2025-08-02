import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: "Kiosk Next.js with App Router and Prisma",
  description: "Kiosk Next.js with App Router and Prisma",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
