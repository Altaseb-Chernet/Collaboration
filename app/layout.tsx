// app/layout.tsx
import './globals.css'
import { Inter } from 'next/font/google'
import { ThemeProvider } from '@/components/theme-provider'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  metadataBase: new URL('https://altaseb-chernet.vercel.app'), // Replace with your actual domain
  title: {
    default: 'Altaseb Chernet - Full-Stack Developer & Software Engineering Student',
    template: '%s | Altaseb Chernet'
  },
  description: 'Portfolio of Altaseb Chernet - Software Engineering student at Debre Berhan University specializing in modern web development with Next.js, React, and full-stack technologies.',
  keywords: ['Full-Stack Developer', 'Software Engineering', 'Next.js', 'React', 'MongoDB', 'Ethiopia', 'Web Developer', 'Portfolio'],
  authors: [{ name: 'Altaseb Chernet' }],
  creator: 'Altaseb Chernet',
  publisher: 'Altaseb Chernet',
  robots: 'index, follow',
  
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://altaseb-chernet.vercel.app',
    siteName: 'Altaseb Chernet Portfolio',
    title: 'Altaseb Chernet - Full-Stack Developer',
    description: 'Software Engineering student crafting innovative web solutions with modern technologies',
    images: [
      {
        url: '/og-image.jpg', // Add your OG image
        width: 1200,
        height: 630,
        alt: 'Altaseb Chernet - Full-Stack Developer',
      },
    ],
  },
  
  twitter: {
    card: 'summary_large_image',
    title: 'Altaseb Chernet - Full-Stack Developer',
    description: 'Software Engineering student crafting innovative web solutions',
    images: ['/og-image.jpg'], // Add your Twitter image
    creator: '@altaseb', // Replace with your Twitter handle
  },
  
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  
  manifest: '/site.webmanifest', // Optional: add webmanifest
  
  verification: {
    // Add your domain verification if needed
    // google: 'your-google-verification-code',
    // yandex: 'your-yandex-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}