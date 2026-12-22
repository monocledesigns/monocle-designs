"use client"

import { usePathname, useSearchParams } from "next/navigation"
import {
  createContext,
  Suspense,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react"

const useClientLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect

const NavToneContext = createContext<{
  onHero: boolean
  overlay: boolean
  split: boolean
  mark: boolean
  compact: boolean
  setOnHero: (onHero: boolean) => void
  setOverlay: (overlay: boolean) => void
  setSplit: (split: boolean) => void
  setMark: (mark: boolean) => void
  setCompact: (compact: boolean) => void
} | null>(null)

function NavToneState({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const [onHero, setOnHero] = useState(pathname === "/")
  const [overlay, setOverlay] = useState(false)
  const [split, setSplit] = useState(false)
  const [mark, setMark] = useState(false)
  const [compact, setCompact] = useState(false)

  return (
    <NavToneContext.Provider
      value={{
        onHero,
        overlay,
        split,
        mark,
        compact,
        setOnHero,
        setOverlay,
        setSplit,
        setMark,
        setCompact,
      }}
    >
      <Suspense fallback={null}>
        <NavToneFromUrl />
      </Suspense>
      {children}
    </NavToneContext.Provider>
  )
}

function NavToneFromUrl() {
  const pathname = usePathname()
  const params = useSearchParams()
  const tone = useContext(NavToneContext)
  const setOverlay = tone?.setOverlay
  const setSplit = tone?.setSplit
  const setMark = tone?.setMark
  const setCompact = tone?.setCompact
  const variant = params.get("v")
  const overlayStart =
    pathname === "/" &&
    (variant === "2" ||
      variant === "3" ||
      variant === "3-all" ||
      variant === "4")
  const splitStart = pathname === "/" && variant === "4"
  const markStart = pathname === "/" && variant === "5"

  useClientLayoutEffect(() => {
    setOverlay?.(overlayStart)
    setSplit?.(splitStart)
    setMark?.(markStart)
    setCompact?.(false)
  }, [
    markStart,
    overlayStart,
    setCompact,
    setMark,
    setOverlay,
    setSplit,
    splitStart,
  ])

  return null
}

export function NavToneProvider({ children }: { children: ReactNode }) {
  return <NavToneState>{children}</NavToneState>
}

export function useOnHero() {
  const tone = useContext(NavToneContext)
  if (!tone) return false
  return tone.onHero
}

export function useNavOverlay() {
  const tone = useContext(NavToneContext)
  if (!tone) return false
  return tone.overlay
}

export function useNavSplit() {
  const tone = useContext(NavToneContext)
  if (!tone) return false
  return tone.split
}

export function useNavMark() {
  const tone = useContext(NavToneContext)
  if (!tone) return false
  return tone.mark
}

export function useNavCompact() {
  const tone = useContext(NavToneContext)
  if (!tone) return false
  return tone.compact
}

function useHeroObserver(
  ref: React.RefObject<HTMLElement | null>,
  onChange: ((active: boolean) => void) | undefined
) {
  useEffect(() => {
    const hero = ref.current
    if (!hero || !onChange) return

    onChange(true)
    const observer = new IntersectionObserver(
      ([entry]) => onChange(entry.isIntersecting),
      { rootMargin: "-72px 0px 0px 0px", threshold: 0 }
    )
    observer.observe(hero)
    return () => {
      observer.disconnect()
      onChange(false)
    }
  }, [onChange, ref])
}

export function HeroTone({ children }: { children: ReactNode }) {
  const tone = useContext(NavToneContext)
  const setOnHero = tone?.setOnHero
  const ref = useRef<HTMLElement>(null)
  useHeroObserver(ref, setOnHero)

  return (
    <section ref={ref} id="hero" className="bg-umber text-paper">
      {children}
    </section>
  )
}

export function OverlayHero({ children }: { children: ReactNode }) {
  const tone = useContext(NavToneContext)
  const setOnHero = tone?.setOnHero
  const setOverlay = tone?.setOverlay
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const hero = ref.current
    if (!hero || !setOnHero || !setOverlay) return

    setOnHero(true)
    setOverlay(true)
    const observer = new IntersectionObserver(
      ([entry]) => {
        setOnHero(entry.isIntersecting)
        setOverlay(entry.isIntersecting)
      },
      { rootMargin: "-72px 0px 0px 0px", threshold: 0 }
    )
    observer.observe(hero)
    return () => {
      observer.disconnect()
      setOnHero(false)
      setOverlay(false)
    }
  }, [setOnHero, setOverlay])

  return (
    <section ref={ref} id="hero" className="relative bg-ink text-paper">
      {children}
    </section>
  )
}

export function SplitHero({ children }: { children: ReactNode }) {
  const tone = useContext(NavToneContext)
  const setOnHero = tone?.setOnHero
  const setOverlay = tone?.setOverlay
  const setSplit = tone?.setSplit
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const hero = ref.current
    if (!hero || !setOnHero || !setOverlay || !setSplit) return

    setOnHero(true)
    setOverlay(true)
    setSplit(true)
    const observer = new IntersectionObserver(
      ([entry]) => {
        setOnHero(entry.isIntersecting)
        setOverlay(entry.isIntersecting)
        setSplit(entry.isIntersecting)
      },
      { rootMargin: "-72px 0px 0px 0px", threshold: 0 }
    )
    observer.observe(hero)
    return () => {
      observer.disconnect()
      setOnHero(false)
      setOverlay(false)
      setSplit(false)
    }
  }, [setOnHero, setOverlay, setSplit])

  return (
    <section ref={ref} id="hero" className="relative bg-umber text-paper">
      {children}
    </section>
  )
}

export function MarkHero({ children }: { children: ReactNode }) {
  const tone = useContext(NavToneContext)
  const setOnHero = tone?.setOnHero
  const setMark = tone?.setMark
  const setCompact = tone?.setCompact
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const hero = ref.current
    if (!hero || !setOnHero || !setMark || !setCompact) return

    setOnHero(true)
    setMark(true)
    const wordmark = hero.querySelector("#hero-wordmark")
    const heroObserver = new IntersectionObserver(
      ([entry]) => {
        setOnHero(entry.isIntersecting)
        if (!entry.isIntersecting) setCompact(true)
      },
      { rootMargin: "-72px 0px 0px 0px", threshold: 0 }
    )
    const markObserver = new IntersectionObserver(
      ([entry]) => setCompact(!entry.isIntersecting),
      { rootMargin: "-72px 0px 0px 0px", threshold: 0 }
    )
    heroObserver.observe(hero)
    if (wordmark) markObserver.observe(wordmark)
    return () => {
      heroObserver.disconnect()
      markObserver.disconnect()
      setOnHero(false)
      setMark(false)
      setCompact(false)
    }
  }, [setCompact, setMark, setOnHero])

  return (
    <section ref={ref} id="hero" className="bg-umber text-paper">
      {children}
    </section>
  )
}
