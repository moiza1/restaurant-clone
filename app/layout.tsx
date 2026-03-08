import "./globals.css"
import Header from "@/components/Navbar"
import Footer from "@/components/Footer"
import { ReactNode } from "react"

interface LayoutProps {
  children: ReactNode
}

export default function RootLayout({ children }: LayoutProps) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900">
        <Header />
        <main className="pt-20 bg-slate-100">
        {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}