import type React from "react"
import type { Metadata } from "next"
import { Anton, Montserrat } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
})

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Rise Up Championship",
  description: "Be part of the action at Rise Up Championship. Celebrate athleticism, talent, and vibrant sports culture!",
    // generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
                <head>
        <link rel="icon" type="image" href="images/ruc-fav-icon.jpg"></link>
      </head>
      <body className={`${anton.variable} ${montserrat.variable} font-montserrat`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
