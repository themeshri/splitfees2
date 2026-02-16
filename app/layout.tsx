import type { Metadata } from "next"
import "./globals.css"
import { Providers } from "@/components/providers"

// Using Next.js font optimization with fallback fonts
// Cabinet Grotesk isn't on Google Fonts, so we'll use local fonts

export const metadata: Metadata = {
  title: "BagWork Killer - Pump.fun Fee Distribution Platform",
  description: "Get paid to shill. Token creators redirect pump.fun fees, bagworkers earn SOL for posting.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}