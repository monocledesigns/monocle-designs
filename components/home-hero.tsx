"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"

import { OverlayHero } from "@/components/nav-tone"
import type { Project } from "@/lib/content"
import { cn } from "@/lib/utils"

function HeroPhoto({
  project,
  active,
  base,
  priority,
}: {
  project: Project
  active: boolean
  base: boolean
  priority: boolean
}) {
  const landscape = project.hero
  const portrait = project.vertical ?? project.hero
  const showing = active || base
  const incoming = active && !base

  return (
    <div
      className={cn(
        "absolute inset-0",
        base && "z-0 opacity-100",
        incoming && "z-10 hero-fade",
        !showing && "z-0 opacity-0"
      )}
      aria-hidden={!active}
    >
      {portrait ? (
        <Image
          src={portrait.src}
          alt={active ? portrait.alt : ""}
          fill
          priority={priority}
          loading={priority ? undefined : "eager"}
          sizes="100vw"
          className={cn("object-cover md:hidden", showing && "hero-zoom")}
          style={{ objectPosition: portrait.position }}
        />
      ) : null}
      {landscape ? (
        <Image
          src={landscape.src}
          alt={active ? landscape.alt : ""}
          fill
          priority={priority}
          loading={priority ? undefined : "eager"}
          sizes="100vw"
          className={cn("hidden object-cover md:block", showing && "hero-zoom")}
          style={{ objectPosition: landscape.position }}
        />
      ) : null}
    </div>
  )
}

const INTERVAL = 6000
const FADE = 1200

export function HomeHero({ projects }: { projects: Project[] }) {
  const [slide, setSlide] = useState({ active: 0, base: 0 })
  const project = projects[slide.active]

  function show(next: number) {
    setSlide((current) =>
      next === current.active ? current : { active: next, base: current.active }
    )
  }

  useEffect(() => {
    if (slide.active === slide.base) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setSlide((current) => ({ ...current, base: current.active }))
      return
    }
    const id = window.setTimeout(() => {
      setSlide((current) => ({ ...current, base: current.active }))
    }, FADE)
    return () => window.clearTimeout(id)
  }, [slide.active, slide.base])

  useEffect(() => {
    if (projects.length < 2) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const id = window.setInterval(() => {
      setSlide((current) => ({
        active: (current.active + 1) % projects.length,
        base: current.active,
      }))
    }, INTERVAL)
    return () => window.clearInterval(id)
  }, [slide.active, projects.length])

  if (!project) return null

  return (
    <OverlayHero>
      <div className="relative h-svh min-h-[32rem] overflow-hidden">
        {projects.map((item, index) => (
          <HeroPhoto
            key={item.slug}
            project={item}
            active={index === slide.active}
            base={index === slide.base}
            priority={index === 0}
          />
        ))}
        <div className="absolute inset-0 z-20 bg-ink/35" />
        <div className="pointer-events-none absolute inset-0 z-20 grid place-items-center px-6">
          {projects.map((item, index) => {
            const current = index === slide.active
            const leaving = index === slide.base && slide.active !== slide.base
            if (!current && !leaving) return null
            return (
              <Link
                key={item.slug}
                href={`/work/${item.slug}`}
                aria-hidden={!current}
                tabIndex={current ? undefined : -1}
                className={cn(
                  "pointer-events-auto absolute max-w-3xl text-center font-display text-3xl font-semibold uppercase leading-none tracking-tight text-paper md:text-5xl",
                  leaving ? "hero-fade-out" : slide.active !== slide.base ? "hero-fade" : null
                )}
              >
                {item.title}
              </Link>
            )
          })}
        </div>
        <div className="absolute inset-x-0 bottom-[calc(max(1.5rem,env(safe-area-inset-bottom))+4.25rem)] z-30 flex justify-center px-6 md:bottom-24">
          <Link
            href="/work"
            className="border border-paper px-6 py-3 font-display text-sm font-semibold uppercase tracking-tight text-paper transition-colors duration-300 hover:bg-paper hover:text-ink motion-reduce:transition-none"
          >
            See all work
          </Link>
        </div>
        {projects.length > 1 ? (
          <div className="absolute inset-x-0 bottom-0 z-20 flex items-end justify-between px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] md:bottom-8 md:px-10 md:pb-0">
            <div className="flex gap-2">
              {projects.map((item, index) => (
                <button
                  key={item.slug}
                  type="button"
                  aria-label={`Show ${item.title}`}
                  aria-current={index === slide.active ? "true" : undefined}
                  onClick={() => show(index)}
                  className="h-1 w-8 overflow-hidden bg-paper/40"
                >
                  <span
                    key={index === slide.active ? `fill-${slide.active}` : item.slug}
                    className={cn(
                      "block h-full bg-paper",
                      index === slide.active ? "hero-bar" : "w-0"
                    )}
                  />
                </button>
              ))}
            </div>
            <p className="text-xs tracking-[0.16em] text-paper uppercase">
              {String(slide.active + 1).padStart(2, "0")} /{" "}
              {String(projects.length).padStart(2, "0")}
            </p>
          </div>
        ) : null}
      </div>
    </OverlayHero>
  )
}
