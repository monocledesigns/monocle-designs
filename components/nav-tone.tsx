"use client"

import { usePathname } from "next/navigation"
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react"

const NavToneContext = createContext<{
  onHero: boolean
  setOnHero: (onHero: boolean) => void
} | null>(null)

export function NavToneProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const [onHero, setOnHero] = useState(pathname === "/")

  return (
    <NavToneContext.Provider value={{ onHero, setOnHero }}>
      {children}
    </NavToneContext.Provider>
  )
}

export function useOnHero() {
  const tone = useContext(NavToneContext)
  if (!tone) return false
  return tone.onHero
}

export function HeroTone({ children }: { children: ReactNode }) {
  const tone = useContext(NavToneContext)
  const setOnHero = tone?.setOnHero
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const hero = ref.current
    if (!hero || !setOnHero) return

    setOnHero(true)
    const observer = new IntersectionObserver(
      ([entry]) => setOnHero(entry.isIntersecting),
      { rootMargin: "-72px 0px 0px 0px", threshold: 0 }
    )
    observer.observe(hero)
    return () => {
      observer.disconnect()
      setOnHero(false)
    }
  }, [setOnHero])

  return (
    <section ref={ref} id="hero" className="bg-umber text-paper">
      {children}
    </section>
  )
}
