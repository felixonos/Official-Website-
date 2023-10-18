import 'normalize.css'
import './globals.css'
import type { Metadata } from 'next'
import localFont from 'next/font/local'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'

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
      <body suppressHydrationWarning={true}>
        <div className='header'>
          <Header/>
        </div>
        <div className='main-content'>
          {children}
        </div>
        <div className='footer'>
          <Footer/>
        </div>
      </body>
    </html>
  )
}
