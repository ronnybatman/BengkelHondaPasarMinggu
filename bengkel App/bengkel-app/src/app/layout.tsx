import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/sidebar";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });

export const metadata: Metadata = {
  title: "AHASS Honda Pasar Minggu",
  description: "Sistem Manajemen Bengkel Honda Pasar Minggu",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={geist.variable}>
      <body className="bg-gray-50 antialiased">
        <Sidebar />
        <main className="ml-60 min-h-screen flex flex-col">
          {children}
        </main>
      </body>
    </html>
  );
}
