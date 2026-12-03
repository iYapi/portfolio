import React from 'react'
import './styles.css'
import { Courier_Prime } from 'next/font/google'

const courierPrime = Courier_Prime({
  subsets: ['latin'],
  weight: ['400', '700']
})

export const metadata = {
  description: 'iYapi personal website.',
  title: 'iYapi',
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
