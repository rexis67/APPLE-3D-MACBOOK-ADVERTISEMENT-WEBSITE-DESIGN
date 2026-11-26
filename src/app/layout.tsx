import type { Metadata } from "next";
import { Inter, Anton } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

const anton = Anton({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-poster",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title: 'MacBook Air 13" with M4 — Apple',
  description:
    "Strikingly thin. Remarkably capable. Supercharged by the M4 chip with Apple Intelligence, up to 18 hours battery life, and Liquid Retina display.",
  keywords: [
    "MacBook Air M4",
    "Apple M4 chip",
    "Apple Intelligence",
    "13-inch MacBook Air",
    "Fanless laptop",
    "macOS",
  ],
  authors: [{ name: "Apple Inc." }],
  openGraph: {
    title: 'MacBook Air 13" with M4 — Apple',
    description: "Lean. Mean. M4 machine. Strikingly thin. Powered by M4.",
    url: "http://localhost:3000",
    siteName: "Apple",
    images: [
      {
        url: "/images/macbook/hero_assembled.jpg",
        width: 1397,
        height: 930,
        alt: 'MacBook Air 13" with M4',
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: 'MacBook Air 13" with M4 — Apple',
    description: "Lean. Mean. M4 machine. Powered by M4.",
    images: ["/images/macbook/hero_assembled.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${anton.variable} scroll-smooth`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org/",
              "@type": "Product",
              name: "MacBook Air 13-inch with M4",
              image: "http://localhost:3000/images/macbook/hero_assembled.jpg",
              description:
                "Strikingly thin laptop powered by the Apple M4 chip with Apple Intelligence.",
              brand: {
                "@type": "Brand",
                name: "Apple",
              },
              offers: {
                "@type": "Offer",
                priceCurrency: "USD",
                price: "1099.00",
                availability: "https://schema.org/InStock",
                url: "http://localhost:3000",
              },
            }),
          }}
        />
      </head>
      <body className="min-h-screen antialiased bg-black text-[#f5f5f7] selection:bg-[#0071e3] selection:text-white">
        {children}
      </body>
    </html>
  );
}
