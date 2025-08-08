import type { Metadata } from 'next'
import '@/globals.css'

export const metadata: Metadata = {
  title: 'SignalR Chat App',
  description: 'Real-time chat application with SignalR',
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
