import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Tawakal Dahir Isse | Networks & Cybersecurity",
  description: "Portfolio of Tawakal Dahir Isse, Computer Networks and Cybersecurity graduate.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}