import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AI Short Video Creator',
  description: 'Create professional short videos from ideas',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}
