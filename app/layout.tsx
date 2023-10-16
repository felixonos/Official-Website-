import 'normalize.css'
import './globals.css'
import type { Metadata } from 'next'
import localFont from 'next/font/local'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'

// const satoshi = localFont({
//   src: [
//     {
//       path: './fonts/Satoshi-Black.woff2',
//       weight: '900',
//       style: 'normal',
//     },
//     {
//       path: './fonts/Satoshi-BlackItalic.woff2',
//       weight: '900',
//       style: 'italic',
//     },
//     {
//       path: './fonts/Satoshi-Bold.woff2',
//       weight: '700',
//       style: 'normal',
//     },
//     {
//       path: './fonts/Satoshi-BoldItalic.woff2',
//       weight: '700',
//       style: 'italic',
//     },
//     {
//       path: './fonts/Satoshi-Italic.woff2',
//       weight: '700',
//       style: 'normal',
//     },
//     {
//       path: './fonts/Satoshi-Light.woff2',
//       weight: '300',
//       style: 'normal',
//     },
//     {
//       path: './fonts/Satoshi-LightItalic.woff2',
//       weight: '300',
//       style: 'normal',
//     },
//     {
//       path: './fonts/Satoshi-Medium.woff2',
//       weight: '500',
//       style: 'italic',
//     },
//     {
//       path: './fonts/Satoshi-MediumItalic.woff2',
//       weight: '500',
//       style: 'italic',
//     },
//     {
//       path: './fonts/Satoshi-Regular.woff2',
//       weight: '400',
//       style: 'normal',
//     },
//     {
//       path: './fonts/Satoshi-Variable.woff2',
//       weight: '700',
//       style: 'italic',
//     },
//     {
//       path: './fonts/Satoshi-VariableItalic.woff2',
//       weight: '700',
//       style: 'italic',
//     },
//   ],
// })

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
