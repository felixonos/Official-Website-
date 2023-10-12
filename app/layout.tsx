import 'normalize.css'
import './globals.css'
import type { Metadata } from 'next'
import localFont from 'next/font/local'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'

const satoshi = localFont({
  src: './fonts/satoshi-variable-webfont.woff2',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Penaid Limited',
  description: 'Pension and Student Loans',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Header/>
        <div className="childMargin">
          {children}
        </div>
        <Footer/>
      </body>
    </html>
  )
}
