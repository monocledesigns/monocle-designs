"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect } from "react"

import { useOnHero } from "@/components/nav-tone"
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

  useEffect(() => {
    closeMenu()
  }, [pathname])

  return (
    <div className={cn("menu-root", umber && "is-umber")}>
      <input id="site-menu" type="checkbox" className="menu-toggle" />
      <label htmlFor="site-menu" className="menu-button">
        <span className="sr-only">Menu</span>
        <span className="relative block h-[10px] w-6" aria-hidden>
          <span className="menu-line menu-line-a" />
          <span className="menu-line menu-line-b" />
        </span>
      </label>
      <div className="h-[4.25rem] md:h-[4.75rem]" aria-hidden />
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 bg-umber",
          umber ? "md:bg-umber" : "md:bg-stone"
        )}
      >
        <div className="mx-auto flex max-w-content items-center justify-between px-6 py-3 md:px-10 md:py-4">
          <Link href="/" className="inline-flex" onClick={closeMenu}>
            <img
              src="/brand/monocle-wordmark-dark.png"
              alt="Monocle"
              className="h-6 w-auto md:hidden"
            />
            <img
              src={
                umber
                  ? "/brand/monocle-wordmark-dark.png"
                  : "/brand/monocle-wordmark-light.png"
              }
              alt="Monocle"
              className="hidden h-6 w-auto md:block"
            />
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
            <div className="h-[4.25rem] md:h-[4.75rem]" />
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
                        <span className="menu-type font-display text-4xl font-extrabold uppercase leading-none tracking-tight md:text-5xl">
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
            </nav>
          </div>
        </div>
      </div>
    </div>
  )
}
