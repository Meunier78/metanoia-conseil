import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Suspense } from "react"

export const metadata: Metadata = {
  title: "Metanoia Conseil - Cabinet de Conseil en Management",
  description:
    "Metanoia Conseil accompagne les entreprises dans leur transformation et leur développement stratégique. Expertise en management, stratégie et performance.",
  keywords: "conseil, management, stratégie, transformation, performance, entreprise",
  authors: [{ name: "Metanoia Conseil" }],
  openGraph: {
    title: "Metanoia Conseil - Cabinet de Conseil en Management",
    description: "Accompagnement stratégique et transformation des entreprises",
    type: "website",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        <Suspense fallback={<div>Loading...</div>}>
          <Navigation />
          <main>{children}</main>
          <Footer />
        </Suspense>
        <Analytics />
      </body>
    </html>
  )
}
