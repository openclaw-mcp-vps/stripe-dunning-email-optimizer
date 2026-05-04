import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Stripe Dunning Email Optimizer — Recover Failed Payments',
  description: 'A/B test dunning email templates and timing to recover more failed Stripe payments. Built for SaaS founders and subscription businesses.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="854b0280-1912-4a3e-8cc7-e86a7de33456"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
