import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Grahm's 'n' Melody",
  description: "AI-Powered MIDI Generation Engine",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
