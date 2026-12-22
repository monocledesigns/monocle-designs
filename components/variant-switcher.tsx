"use client"

import { usePathname, useSearchParams } from "next/navigation"
import {
  createContext,
  Suspense,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react"

export type PageVariant = {
  id: string
  label: string
  content: ReactNode
}

type VariantMenuItem = {
  id: string
  label: string
  href: string
}

const VariantMenuContext = createContext<{
  variants: VariantMenuItem[]
  activeId: string | null
  setVariants: (variants: VariantMenuItem[], activeId: string | null) => void
} | null>(null)

export function VariantMenuProvider({ children }: { children: ReactNode }) {
  const [variants, setVariantItems] = useState<VariantMenuItem[]>([])
  const [activeId, setActiveId] = useState<string | null>(null)
  const setVariants = useCallback(
    (next: VariantMenuItem[], nextActive: string | null) => {
      setVariantItems(next)
      setActiveId(nextActive)
    },
    []
  )

  const value = useMemo(
    () => ({
      variants,
      activeId,
      setVariants,
    }),
    [variants, activeId, setVariants]
  )

  return (
    <VariantMenuContext.Provider value={value}>
      {children}
    </VariantMenuContext.Provider>
  )
}

export function useVariantMenu() {
  const menu = useContext(VariantMenuContext)
  if (!menu) return { variants: [], activeId: null }
  return menu
}

function VariantFrameInner({ variants }: { variants: PageVariant[] }) {
  const params = useSearchParams()
  const pathname = usePathname()
  const menu = useContext(VariantMenuContext)
  const setVariants = menu?.setVariants
  const requested = params.get("v")
  const active =
    variants.find((variant) => variant.id === requested) ?? variants[0]

  useEffect(() => {
    if (!setVariants) return
    setVariants(
      variants.map((variant) => {
        const next = new URLSearchParams(params.toString())
        next.set("v", variant.id)
        return {
          id: variant.id,
          label: variant.label,
          href: `${pathname}?${next.toString()}`,
        }
      }),
      active.id
    )
    return () => setVariants([], null)
  }, [active.id, params, pathname, setVariants, variants])

  return <div key={active.id}>{active.content}</div>
}

export function VariantFrame({ variants }: { variants: PageVariant[] }) {
  return (
    <Suspense fallback={null}>
      <VariantFrameInner variants={variants} />
    </Suspense>
  )
}
