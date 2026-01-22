import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Aestix Vision Technology | 3D Printing, Design & Development",
  description:
    "Your complete creative technology partner. We offer 3D Printing, 3D Designing, Graphic Design, Software Development, Web Development, and Social Media Management services.",
  keywords: [
    "3D Printing",
    "3D Design",
    "Graphic Design",
    "Software Development",
    "Web Development",
    "Social Media",
    "Aestix Vision Technology",
  ],
    generator: 'v0.app'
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
