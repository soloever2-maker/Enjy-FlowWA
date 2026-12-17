import type { ReactNode } from 'react'
import Navbar from './Navbar'
import { Footer, WhatsAppFloat } from './ContactFooter'

export default function SiteShell({
  children,
}: {
  children: ReactNode
  offsetTop?: boolean
}) {
  return (
    <main>
      <Navbar />
      {children}
      <Footer />
      <WhatsAppFloat />
    </main>
  )
}
