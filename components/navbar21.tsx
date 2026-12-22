"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect } from "react"

import {
  useNavCompact,
  useNavMark,
  useNavOverlay,
  useNavSplit,
  useOnHero,
} from "@/components/nav-tone"
import { useVariantMenu } from "@/components/variant-switcher"
import { cn } from "@/lib/utils"

const links = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/process", label: "Process" },
  { href: "/contact", label: "Contact" },
]

function isCurrent(pathname: string, href: string) {
  if (href === "/") return pathname === "/"
  return pathname === href || pathname.startsWith(`${href}/`)
}

function closeMenu() {
  const input = document.getElementById("site-menu")
  if (input instanceof HTMLInputElement) input.checked = false
}

export function Navbar21() {
  const pathname = usePathname()
  const umber = useOnHero()
  const overlay = useNavOverlay()
  const split = useNavSplit()
  const mark = useNavMark()
  const compact = useNavCompact()
  const hideWordmark = mark && !compact
  const variantMenu = useVariantMenu()

  useEffect(() => {
    closeMenu()
  }, [pathname])

  return (
    <div
      className={cn(
        "menu-root",
        umber && "is-umber",
        overlay && "is-overlay",
        split && "is-split"
      )}
    >
      <input id="site-menu" type="checkbox" className="menu-toggle" />
      <label htmlFor="site-menu" className="menu-button">
        <span className="sr-only">Menu</span>
        <span className="relative block h-[10px] w-6" aria-hidden>
          <span className="menu-line menu-line-a" />
          <span className="menu-line menu-line-b" />
        </span>
      </label>
      <div
        className={cn(
          "nav-spacer h-[3.25rem] md:h-[4.75rem]",
          overlay && "hidden"
        )}
        aria-hidden
      />
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-colors duration-500 ease-out motion-reduce:transition-none",
          overlay ? "bg-transparent" : umber ? "bg-umber" : "bg-stone"
        )}
      >
        <div className="mx-auto flex h-[3.25rem] max-w-content items-center justify-between px-6 md:h-auto md:px-10 md:py-4">
          <Link
            href="/"
            aria-label="Monocle"
            aria-hidden={hideWordmark}
            tabIndex={hideWordmark ? -1 : undefined}
            className={cn(
              "relative inline-flex h-6",
              hideWordmark && "pointer-events-none"
            )}
            onClick={closeMenu}
          >
            <span className="relative block h-6">
              <img
                src="/brand/monocle-wordmark-dark.png"
                alt=""
                className={cn(
                  "h-6 w-auto transition-opacity duration-500 ease-out motion-reduce:transition-none",
                  hideWordmark
                    ? "opacity-0"
                    : umber || overlay
                      ? "opacity-100"
                      : "opacity-0"
                )}
              />
              <img
                src="/brand/monocle-wordmark-light.png"
                alt=""
                className={cn(
                  "absolute inset-0 h-6 w-auto transition-opacity duration-500 ease-out motion-reduce:transition-none",
                  hideWordmark || umber || overlay ? "opacity-0" : "opacity-100"
                )}
              />
            </span>
          </Link>
          <span className="size-11" aria-hidden />
        </div>
      </header>
      <div className="menu-sheet" aria-hidden={false}>
        <div className="menu-slide">
          <label htmlFor="site-menu" className="menu-scrim">
            <span className="sr-only">Close menu</span>
          </label>
          <div className="menu-panel" />
          <div className="relative mx-auto flex h-full w-full max-w-content flex-col items-end px-6 md:px-10">
            <div className="h-[3.25rem] md:h-[4.75rem]" />
            <nav
              aria-label="Pages"
              className="pointer-events-auto flex w-max max-w-full flex-1 flex-col items-end justify-center overflow-y-auto pr-3 pb-[max(2rem,env(safe-area-inset-bottom))] select-none"
            >
              <ul className="flex flex-col items-end gap-6 md:gap-5">
                {links.map((link, index) => {
                  const current = isCurrent(pathname, link.href)
                  return (
                    <li
                      key={link.href}
                      className="menu-link"
                      style={{ animationDelay: `${0.28 + index * 0.08}s` }}
                    >
                      <Link
                        href={link.href}
                        aria-current={current ? "page" : undefined}
                        className="group relative inline-block pb-3 md:pb-2"
                        onClick={closeMenu}
                      >
                        <span className="menu-type font-display text-4xl font-semibold uppercase leading-none tracking-tight md:text-5xl">
                          {link.label}
                        </span>
                        <span
                          className={cn(
                            "menu-rule absolute inset-x-0 bottom-0 h-1 origin-right motion-reduce:transition-none",
                            current
                              ? "scale-x-100"
                              : "scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100"
                          )}
                        />
                      </Link>
                    </li>
                  )
                })}
              </ul>
              <Link
                href="/style-guide"
                className="menu-link menu-type mt-8 inline-block py-2 text-sm tracking-[0.14em] uppercase md:mt-10"
                style={{ animationDelay: `${0.28 + links.length * 0.08}s` }}
                onClick={closeMenu}
              >
                Style guide
              </Link>
              {variantMenu.variants.length > 0 ? (
                <div
                  className={cn(
                    "mt-4 md:mt-6 md:flex md:w-auto md:flex-col md:items-end md:gap-1",
                    variantMenu.variants.length > 1
                      ? "grid w-[min(100%,18rem)] grid-cols-2 justify-items-stretch gap-x-2"
                      : "flex justify-end"
                  )}
                >
                  {variantMenu.variants.map((variant, index) => (
                    <Link
                      key={variant.id}
                      href={variant.href}
                      aria-current={
                        variant.id === variantMenu.activeId ? "true" : undefined
                      }
                      className="menu-link menu-type inline-flex min-h-11 items-center justify-end px-2 text-sm tracking-[0.14em] uppercase md:min-h-0 md:px-0 md:py-1"
                      style={{
                        animationDelay: `${0.36 + (links.length + index) * 0.08}s`,
                      }}
                      onClick={closeMenu}
                    >
                      {variant.label}
                    </Link>
                  ))}
                </div>
              ) : null}
            </nav>
          </div>
        </div>
      </div>
    </div>
  )
}
