"use client"

import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { Suspense, type ReactNode } from "react"

export type PageVariant = {
  id: string
  label: string
  content: ReactNode
}

function VariantFrameInner({ variants }: { variants: PageVariant[] }) {
  const params = useSearchParams()
  const pathname = usePathname()
  const router = useRouter()
  const requested = params.get("v")
  const active = variants.find((variant) => variant.id === requested) ?? variants[0]

  function select(id: string) {
    const next = new URLSearchParams(params.toString())
    next.set("v", id)
    router.replace(`${pathname}?${next.toString()}`, { scroll: false })
  }

  return (
    <>
      {active.content}
      <fieldset className="fixed bottom-4 left-4 z-50 w-48 border-2 border-dashed border-black bg-white p-3 font-sans text-black">
        <legend className="bg-white px-1 text-[10px] font-medium tracking-wide uppercase">
          Preview only
        </legend>
        <p className="mb-2 text-[10px] leading-tight">Not part of the site</p>
        <div className="flex flex-col gap-1">
          {variants.map((variant) => (
            <label
              key={variant.id}
              className="flex cursor-pointer items-center gap-2 text-xs"
            >
              <input
                type="radio"
                name="page-variant"
                checked={active.id === variant.id}
                onChange={() => select(variant.id)}
              />
              {variant.label}
            </label>
          ))}
        </div>
      </fieldset>
    </>
  )
}

export function VariantFrame({ variants }: { variants: PageVariant[] }) {
  return (
    <Suspense fallback={variants[0]?.content}>
      <VariantFrameInner variants={variants} />
    </Suspense>
  )
}
