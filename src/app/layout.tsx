import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Business Heatmap AI — Geo Intelligence Platform',
  description: 'Discover the best areas to start your business with AI-powered geospatial intelligence, animated heatmaps, and investor-grade reports.',
  keywords: 'business intelligence, geo analytics, heatmap, startup location, market analysis',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="bg-void text-white antialiased">
        {children}
      </body>
    </html>
  )
}
