import './globals.css'
import { ReactNode } from 'react'
import Link from 'next/link'

export const metadata = {
  title: 'Scholarship Hub',
  description: 'Find fully funded scholarships worldwide',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head />
      <body className="bg-gray-50 text-gray-800">
        {/* Navbar */}
        <header className="bg-white shadow-md">
          <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
            <Link href="/" className="text-2xl font-bold text-blue-700">
              Scholarship Hub
            </Link>
            <nav className="space-x-4">
              <Link href="/" className="hover:text-blue-500">Home</Link>
              <Link href="/scholarships/fully-funded" className="hover:text-blue-500">Fully Funded</Link>
              <Link href="/scholarships/country/usa" className="hover:text-blue-500">USA</Link>
              <Link href="/scholarships/country/canada" className="hover:text-blue-500">Canada</Link>
              <Link href="/scholarships/country/uk" className="hover:text-blue-500">UK</Link>
              <Link href="/blog" className="hover:text-blue-500">Blog</Link>
              <Link href="/about" className="hover:text-blue-500">About</Link>
            </nav>
          </div>
        </header>

        {/* Main content */}
        <main className="max-w-7xl mx-auto p-4">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-white shadow-inner mt-12">
          <div className="max-w-7xl mx-auto p-4 text-center text-gray-500">
            © 2026 Scholarship Hub. All rights reserved.
          </div>
        </footer>
      </body>
    </html>
  )
}
