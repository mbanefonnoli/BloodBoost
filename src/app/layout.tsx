import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "BloodBoost - Natural Hemoglobin Tracker",
  description: "Boost your blood naturally — one day at a time.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen bg-red-50/50`}>
        <AppProvider>
          {children}
        </AppProvider>
      </body>
    </html>
  );
}
