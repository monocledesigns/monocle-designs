"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"

import { SplitHero } from "@/components/nav-tone"
import type { Project } from "@/lib/content"
import { cn } from "@/lib/utils"

const INTERVAL = 6000
const WIPE = 1100

function SplitPhoto({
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
  const image = project.hero ?? project.vertical
  const incoming = active && !base

  if (!active && !base) return null

  return (
    <div
      className={cn(
        "absolute inset-0",
        base && "z-0",
        incoming && "z-10"
      )}
      aria-hidden={!active}
    >
      {incoming ? (
        <>
          <div className="hero-wipe hero-wipe-top absolute inset-0">
            <Photo project={project} image={image} priority={priority} active={active} />
          </div>
          <div className="hero-wipe hero-wipe-bottom absolute inset-0">
            <Photo project={project} image={image} priority={priority} active={active} />
          </div>
        </>
      ) : (
        <Photo project={project} image={image} priority={priority} active={active} />
      )}
    </div>
  )
}

function Photo({
  project,
  image,
  priority,
  active,
}: {
  project: Project
  image: Project["hero"] | Project["vertical"]
  priority: boolean
  active: boolean
}) {
  return (
    <>
      {image ? (
        <Image
          src={image.src}
          alt={active ? image.alt : ""}
          fill
          priority={priority}
          loading={priority ? undefined : "eager"}
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
          style={{ objectPosition: image.position }}
        />
      ) : null}
      <span className="sr-only">{project.title}</span>
    </>
  )
}

export function HomeSplit({ projects }: { projects: Project[] }) {
  const [slide, setSlide] = useState({ active: 0, base: 0 })
  const project = projects[slide.active]
  const dragX = useRef<number | null>(null)

  function step(direction: 1 | -1) {
    setSlide((current) => ({
      active: (current.active + direction + projects.length) % projects.length,
      base: current.active,
    }))
  }

  useEffect(() => {
    if (slide.active === slide.base) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setSlide((current) => ({ ...current, base: current.active }))
      return
    }
    const id = window.setTimeout(() => {
      setSlide((current) => ({ ...current, base: current.active }))
    }, WIPE)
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

  const details =
    projects.length > 1 ? (
      <ProjectDetails
        projects={projects}
        active={slide.active}
        base={slide.base}
        onPrev={() => step(-1)}
        onNext={() => step(1)}
      />
    ) : null

  return (
    <SplitHero>
      <div className="grid md:min-h-svh md:grid-cols-2">
        <div
          className="relative h-[46svh] min-h-[16rem] overflow-hidden md:h-svh"
          onPointerDown={(event) => {
            dragX.current = event.clientX
          }}
          onPointerUp={(event) => {
            const start = dragX.current
            dragX.current = null
            if (start == null) return
            const delta = event.clientX - start
            if (Math.abs(delta) > 50) step(delta < 0 ? 1 : -1)
          }}
        >
          {projects.map((item, index) => (
            <SplitPhoto
              key={item.slug}
              project={item}
              active={index === slide.active}
              base={index === slide.base}
              priority={index === 0}
            />
          ))}
          {projects.length > 1 ? (
            <div className="absolute inset-x-0 bottom-0 z-20 md:hidden">
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink/70 to-transparent" />
              <div className="relative flex items-center gap-4 px-6 pb-4">
                <button
                  type="button"
                  className="py-2 text-xs tracking-[0.16em] text-paper uppercase"
                  onClick={() => step(-1)}
                >
                  Prev
                </button>
                <button
                  type="button"
                  className="py-2 text-xs tracking-[0.16em] text-paper uppercase"
                  onClick={() => step(1)}
                >
                  Next
                </button>
                <div className="h-px flex-1 overflow-hidden bg-paper/35">
                  <span
                    key={slide.active}
                    className="hero-bar block h-full bg-paper"
                  />
                </div>
                <p className="text-xs tracking-[0.16em] text-paper uppercase">
                  {String(slide.active + 1).padStart(2, "0")} /{" "}
                  {String(projects.length).padStart(2, "0")}
                </p>
              </div>
            </div>
          ) : null}
        </div>

        <div className="flex flex-col justify-between bg-umber px-6 pt-8 pb-16 text-paper md:pt-32 md:pb-12 md:pl-12 md:pr-[max(2.5rem,calc((100vw-var(--container-content))/2+2.5rem))]">
          <div className="max-w-xl">
            <h1 className="font-display text-4xl font-semibold uppercase leading-[0.9] tracking-tight md:text-5xl lg:text-6xl">
              A Sydney agency
              <br />
              with an appetite
              <br />
              for hospitality
            </h1>
            <p className="mt-6 max-w-measure text-lg leading-relaxed text-paper md:mt-8">
              Monocle Designs is a Sydney studio for bars, clubs and commercial
              spaces. Branding, furniture and the fitout, taken through to a room
              people use.
            </p>
            <Link
              href="/work"
              className="mt-8 inline-block border border-paper px-6 py-3 font-display text-sm font-semibold uppercase tracking-tight text-paper transition-colors duration-300 hover:bg-paper hover:text-ink motion-reduce:transition-none"
            >
              See all work
            </Link>
          </div>

          <div className="mt-12 hidden md:block">{details}</div>
        </div>
      </div>
    </SplitHero>
  )
}

function ProjectDetails({
  projects,
  active,
  base,
  onPrev,
  onNext,
}: {
  projects: Project[]
  active: number
  base: number
  onPrev: () => void
  onNext: () => void
}) {
  return (
    <div>
      <div className="relative min-h-28 overflow-hidden md:min-h-24">
        {projects.map((item, index) => {
          const current = index === active
          const leaving = index === base && active !== base
          if (!current && !leaving) return null
          const meta = [item.category, item.location, item.year]
            .filter(Boolean)
            .join(" · ")
          return (
            <div
              key={item.slug}
              className={cn(
                "absolute inset-x-0 top-0",
                leaving ? "hero-fade-out" : active !== base ? "hero-fade" : null
              )}
            >
              <Link
                href={`/work/${item.slug}`}
                className="font-display text-xl font-semibold uppercase leading-none tracking-tight text-paper md:text-2xl"
              >
                {item.title}
              </Link>
              {meta ? (
                <p className="mt-2 text-xs tracking-[0.16em] text-khaki uppercase">
                  {meta}
                </p>
              ) : null}
            </div>
          )
        })}
      </div>
      <div className="mt-6 flex items-center gap-4">
        <button
          type="button"
          className="text-xs tracking-[0.16em] text-paper uppercase"
          onClick={onPrev}
        >
          Prev
        </button>
        <button
          type="button"
          className="text-xs tracking-[0.16em] text-paper uppercase"
          onClick={onNext}
        >
          Next
        </button>
        <div className="h-px flex-1 overflow-hidden bg-paper/30">
          <span key={active} className="hero-bar block h-full bg-paper" />
        </div>
        <p className="text-xs tracking-[0.16em] text-paper uppercase">
          {String(active + 1).padStart(2, "0")} /{" "}
          {String(projects.length).padStart(2, "0")}
        </p>
      </div>
    </div>
  )
}
