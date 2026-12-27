'use client'

import { createContext, useContext, useEffect, useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { getWinterSeason } from '@/lib/winter-season'

const WinterSeasonContext = createContext<number | null>(null)
const SNOW_DURATION_MS = 60_000

export function useWinterSeason() {
  return useContext(WinterSeasonContext)
}

export default function WinterSeason({ children }: { children: ReactNode }) {
  // Render the same markup on the server and first client render.
  const [season, setSeason] = useState<number | null>(null)

  useEffect(() => {
    const syncCalendar = () => setSeason(getWinterSeason())
    syncCalendar()
    const timer = window.setInterval(syncCalendar, 60_000)
    document.addEventListener('visibilitychange', syncCalendar)
    return () => {
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', syncCalendar)
    }
  }, [])

  return (
    <WinterSeasonContext.Provider value={season}>
      {children}
      <Snowfall season={season} />
    </WinterSeasonContext.Provider>
  )
}

// A few small, staggered flakes keep the effect soft and inexpensive.
const flakes = Array.from({ length: 28 }, (_, i) => {
  const duration = 12 + (i * 7 % 12)
  return {
    left: `${(i * 37 + 9) % 100}%`,
    '--flake-size': `${3 + i % 5}px`,
    '--flake-duration': `${duration}s`,
    '--flake-delay': `-${(i * 11 % duration)}s`,
    '--flake-drift': `${(i * 19 % 81) - 40}px`,
    '--flake-alpha': 0.45 + (i % 5) * 0.1,
  } as CSSProperties
})

function Snowfall({ season }: { season: number | null }) {
  const [running, setRunning] = useState(false)
  const startedSeason = useRef<number | null>(null)

  useEffect(() => {
    setRunning(false)
    if (season === null) return

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motionPreference.matches) return

    const key = `align-winter-snow:${season}`
    if (startedSeason.current !== season) {
      try {
        if (window.sessionStorage.getItem(key)) return
        window.sessionStorage.setItem(key, '1')
      } catch {
        // Storage may be unavailable; the root layout still prevents route restarts.
      }
      startedSeason.current = season
    }

    setRunning(true)
    const timer = window.setTimeout(() => setRunning(false), SNOW_DURATION_MS)
    const stopOnReducedMotion = (event: MediaQueryListEvent) => {
      if (event.matches) {
        window.clearTimeout(timer)
        setRunning(false)
      }
    }
    motionPreference.addEventListener('change', stopOnReducedMotion)
    return () => {
      window.clearTimeout(timer)
      motionPreference.removeEventListener('change', stopOnReducedMotion)
    }
  }, [season])

  if (!running || season === null) return null

  return (
    <div className="winter-snow" aria-hidden="true">
      {flakes.map((style, i) => (
        <span key={i} className="winter-flake" style={style} />
      ))}
    </div>
  )
}
