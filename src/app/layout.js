import { Inter } from "next/font/google";
import "./globals.css";
import { siteUrl, siteName, siteDescription } from "@/config/site";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Tawakal Dahir Isse | Networks & Cybersecurity", template: "%s | Tawakal Dahir Isse" },
  description: siteDescription,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName,
    title: "Tawakal Dahir Isse | Networks & Cybersecurity",
    description: siteDescription,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tawakal Dahir Isse | Networks & Cybersecurity",
    description: siteDescription,
  },
};

const themeScript = `try{if(localStorage.getItem("theme")==="light")document.documentElement.classList.add("light")}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${inter.className} antialiased`}>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-button focus:px-4 focus:py-2 focus:text-on-button">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
