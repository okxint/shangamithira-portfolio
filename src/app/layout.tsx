import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shangamithira Rani Ashok — Pre-Sales Consultant & Strategy",
  description: "Pre-Sales Consultant at Algoworks. Previously Polestar Analytics. MBA from IIM Indore. GTM strategy, enterprise sales, data analytics.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
