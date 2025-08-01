import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import ScrollingCube from "@/components/scrolling-cube";

const siteConfig = {
  name: "Wisetusks Digital Showcase",
  url: "https://wisetusks.com", // Replace with your actual domain
  description: "Wisetusks is a digital innovation agency crafting intelligent solutions that merge creativity with technology to define the future.",
  ogImage: "https://wisetusks.com/og-cover.png", // Replace with your actual OG image URL
};


export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  icons: {
    icon: "/favicon.ico",
  },
  metadataBase: new URL(siteConfig.url),
  openGraph: {
    type: "website",
    url: siteConfig.url,
    title: siteConfig.name,
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
    creator: "@wisetusks", // Optional: Replace with your Twitter handle
  },
  robots: "index, follow",
  alternates: {
    canonical: siteConfig.url,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Roboto+Slab:wght@400;700&family=Source+Code+Pro&family=Space+Grotesk:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "Wisetusks Digital Showcase",
            "url": siteConfig.url,
            "logo": `${siteConfig.url}/logo.png`, // Replace with your actual logo URL
            "contactPoint": {
              "@type": "ContactPoint",
              "telephone": "+1-555-555-5555", // Replace with your contact number
              "contactType": "customer service"
            }
          })
        }}>
        </script>
      </head>
      <body className="font-body antialiased bg-background text-foreground">
        <div className="relative flex min-h-dvh flex-col">
          <SiteHeader />
          <ScrollingCube />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </div>
        <Toaster />
      </body>
    </html>
  );
}
