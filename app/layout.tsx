import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "नांदगाव ग्रामपंचायत | Nandgaon Gram Panchayat",
  description:
    "नांदगाव ग्रामपंचायत अधिकृत वेबसाइट - सातारा जिल्हा, महाराष्ट्र | Official website of Nandgaon Gram Panchayat, Satara District, Maharashtra",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
