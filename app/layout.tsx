import type { Metadata, Viewport } from "next"
import { Instrument_Sans, Poppins } from "next/font/google"

import { cn } from "@/lib/utils"

import "./globals.css"

const sans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
})

const display = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-display",
})

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#F5F4EB",
}

export const metadata: Metadata = {
  title: {
    default: "Monocle Designs",
    template: "%s | Monocle Designs",
  },
  description:
    "Sydney studio for bars, clubs and commercial interiors. Branding, furniture and fitout.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={cn("antialiased", sans.variable, display.variable, "font-sans")}
    >
      <body>{children}</body>
    </html>
  )
}
