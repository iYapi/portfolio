import React from 'react'
import './styles.css'
import { Courier_Prime } from 'next/font/google'

const courierPrime = Courier_Prime({
  subsets: ['latin'],
  weight: ['400', '700']
})

export const metadata = {
  description: 'A blank template using Payload in a Next.js app.',
  title: 'Payload Blank Template',
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="en">
      <body className={courierPrime.className}>
        <main>{children}</main>
      </body>
    </html>
  )
}
