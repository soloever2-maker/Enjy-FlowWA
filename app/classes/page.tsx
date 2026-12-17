import type { Metadata } from 'next'
import SiteShell from '@/components/SiteShell'
import Planner from '@/components/Planner'

export const metadata: Metadata = {
  title: 'Classes — Align with Enjy',
  description:
    'Yoga, pilates and wellness classes at Align with Enjy, with the weekly schedule.',
}

export default function ClassesPage() {
  return (
    <SiteShell>
      <Planner />
    </SiteShell>
  )
}
