import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import DataChangeNotification from "../components/DataChangeNotification";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "GreenFarming - Smart Farming & Agriculture Management",
  description: "Platform IoT canggih untuk memantau tanaman, melacak hasil panen, dan menghitung pendapatan secara real-time. Solusi smart farming terdepan untuk petani Indonesia.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <DataChangeNotification />
      </body>
    </html>
  );
}
