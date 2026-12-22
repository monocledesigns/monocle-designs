"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"

import { OverlayHero } from "@/components/nav-tone"
import type { Project } from "@/lib/content"
import { cn } from "@/lib/utils"

const INTERVAL = 6000
const FADE = 1200

function WordsPhoto({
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

export function HomeWords({
  projects,
  peek = false,
  actions = "work",
}: {
  projects: Project[]
  peek?: boolean
  actions?: "work" | "enquire"
}) {
  const [slide, setSlide] = useState({ active: 0, base: 0 })
  const project = projects[slide.active]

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
      <div
        className={cn(
          "relative overflow-hidden",
          peek
            ? "h-[calc(100svh-7.25rem)] min-h-[28rem] md:h-[calc(100svh-8rem)]"
            : "h-svh min-h-[32rem]"
        )}
      >
        {projects.map((item, index) => (
          <WordsPhoto
            key={item.slug}
            project={item}
            active={index === slide.active}
            base={index === slide.base}
            priority={index === 0}
          />
        ))}
        <div className="absolute inset-0 z-20 bg-ink/25" />
        <div className="absolute inset-x-0 top-0 z-20 h-32 bg-gradient-to-b from-ink/45 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 z-20 h-[70%] bg-gradient-to-t from-ink/75 via-ink/35 to-transparent" />

        <div className="relative z-30 flex h-full flex-col justify-end px-6 pt-24 pb-[max(2rem,env(safe-area-inset-bottom))] md:px-10 md:pb-12">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <h1 className="font-display text-[18vw] leading-[0.8] font-semibold tracking-tight text-paper uppercase md:text-[12vw] lg:text-[9.5vw]">
              Monocle
              <br />
              Designs
            </h1>

            <div className="flex max-w-sm flex-col gap-4 lg:max-w-xs lg:pb-3">
              <p className="border-b border-paper/40 pb-3 text-sm text-paper">
                by Richie Stevens
              </p>
              <p className="text-base leading-relaxed text-paper md:text-lg">
                Monocle Designs is a Sydney studio for bars, clubs and commercial
                spaces. Branding, furniture and the fitout, taken through to a
                room people use.
              </p>
              <div className="flex flex-wrap gap-3">
                {actions === "enquire" ? (
                  <>
                    <Link
                      href="/process"
                      className="inline-block border border-paper px-6 py-3 font-display text-sm font-semibold uppercase tracking-tight text-paper transition-colors duration-300 hover:bg-paper hover:text-ink motion-reduce:transition-none"
                    >
                      Our process
                    </Link>
                    <Link
                      href="/contact"
                      className="inline-block border border-paper px-6 py-3 font-display text-sm font-semibold uppercase tracking-tight text-paper transition-colors duration-300 hover:bg-paper hover:text-ink motion-reduce:transition-none"
                    >
                      Get in touch
                    </Link>
                  </>
                ) : (
                  <Link
                    href="/work"
                    className="inline-block border border-paper px-6 py-3 font-display text-sm font-semibold uppercase tracking-tight text-paper transition-colors duration-300 hover:bg-paper hover:text-ink motion-reduce:transition-none"
                  >
                    See all work
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </OverlayHero>
  )
}
