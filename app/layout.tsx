import AuroraBackground from "@/components/AuroraBackground"
import Preloader from "@/components/Preloader"
import SmoothScroll from "@/components/smooth-scroll"
import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import PageTransition from "@/components/page-transition"
import CustomCursor from "@/components/CustomCursor"

export const metadata: Metadata = {
  title: 'Samyak Jain | Co-Founder & CEO @ Roomzy | Director @ Mission Manobal',
  description: 'Scaling PropTech solutions in Tier-2 cities as the CEO of Roomzy, while driving state-level mental well-being initiatives as the Director of Mission Manobal. 2nd-year B.Tech IT student at JECRC Foundation.',
  keywords: ['Samyak Jain', 'Roomzy', 'PropTech', 'Mission Manobal', 'Startup', 'Student Housing', 'JECRC', 'IIT Bombay', 'McKinsey Forward'],
  authors: [{ name: 'Samyak Jain' }],
  openGraph: {
    title: 'Samyak Jain | Co-Founder & CEO @ Roomzy',
    description: 'Scaling PropTech solutions in Tier-2 cities while driving state-level mental well-being initiatives.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Samyak Jain | Co-Founder & CEO @ Roomzy',
    description: 'Scaling PropTech solutions in Tier-2 cities while driving state-level mental well-being initiatives.',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-[#0d1117]">
      <body className="font-sans antialiased bg-[#0d1117] text-[#f0f6fc]">
       <Preloader /> 
       <AuroraBackground />
       <CustomCursor />
       <SmoothScroll>
          <PageTransition>
           {children}
            {process.env.NODE_ENV === 'production' && <Analytics />}
        </PageTransition>    
       </SmoothScroll>
      </body>
    </html>
  )
}
