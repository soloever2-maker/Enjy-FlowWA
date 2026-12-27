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
  const [elapsed, setElapsed] = useState<number | null>(null)
  const started = useRef<{ season: number; at: number } | null>(null)

  useEffect(() => {
    setElapsed(null)
    if (season === null) return

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motionPreference.matches) return

    const key = `align-winter-snow:${season}`
    const now = Date.now()
    let start = started.current?.season === season ? started.current.at : now

    try {
      const stored = window.sessionStorage.getItem(key)
      if (stored !== null) {
        const parsed = Number(stored)
        if (Number.isFinite(parsed) && parsed > 0) start = Math.min(now, parsed)
      } else {
        window.sessionStorage.setItem(key, String(start))
      }
    } catch {
      // A mounted root layout still preserves progress when storage is unavailable.
    }

    started.current = { season, at: start }
    const alreadyElapsed = now - start
    if (alreadyElapsed >= SNOW_DURATION_MS) return

    // Resume, rather than restart, even after a full page load.
    setElapsed(alreadyElapsed)
    const timer = window.setTimeout(() => setElapsed(null), SNOW_DURATION_MS - alreadyElapsed)
    const stopOnReducedMotion = (event: MediaQueryListEvent) => {
      if (event.matches) {
        window.clearTimeout(timer)
        setElapsed(null)
      }
    }
    motionPreference.addEventListener('change', stopOnReducedMotion)
    return () => {
      window.clearTimeout(timer)
      motionPreference.removeEventListener('change', stopOnReducedMotion)
    }
  }, [season])

  if (elapsed === null || season === null) return null

  return (
    <div className="winter-snow" aria-hidden="true" style={{ animationDelay: `-${elapsed}ms` }}>
      {flakes.map((style, i) => (
        <span
          key={i}
          className="winter-flake"
          style={{ ...style, animationDelay: `calc(var(--flake-delay) - ${elapsed}ms)` }}
        />
      ))}
    </div>
  )
}
