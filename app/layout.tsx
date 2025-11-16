import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AI Forge Landing Page',
  description: 'this is an online platform landing page',
  icons: {
    icon: '/favicon.ico',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="__variable_528a31 __variable_372368 __variable_4dd805 __variable_4bc053 __variable_4f7708 __variable_de8755 __variable_bc8889 antialiased relative">
        {children}
      </body>
    </html>
  )
}
