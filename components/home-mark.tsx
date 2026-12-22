"use client"

import Image from "next/image"
import Link from "next/link"
import { useCallback, useEffect, useRef, useState } from "react"

import { MarkHero } from "@/components/nav-tone"
import type { Project, ProjectImage } from "@/lib/content"
import { cn } from "@/lib/utils"

const INTERVAL = 6000
const WIPE = 1800

function leadImage(project: Project) {
  return project.hero ?? project.vertical
}

function extraImage(project: Project) {
  return project.images[0] ?? project.hero ?? project.vertical
}

function mobileImage(project: Project) {
  return project.vertical ?? project.hero
}

function PairPhoto({
  image,
  alt,
  sizes,
  priority,
  className,
}: {
  image: ProjectImage | Project["hero"]
  alt: string
  sizes: string
  priority: boolean
  className?: string
}) {
  if (!image) return null
  return (
    <Image
      src={image.src}
      alt={alt}
      fill
      priority={priority}
      loading={priority ? undefined : "eager"}
      sizes={sizes}
      className={cn("object-cover", className)}
      style={{ objectPosition: image.position }}
    />
  )
}

function SwipePane({
  projects,
  side,
  active,
  prev,
}: {
  projects: Project[]
  side: 0 | 1
  active: number
  prev: number | null
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden bg-umber",
        side === 1 && "hidden md:block"
      )}
    >
      {projects.map((project, index) => {
        const isActive = index === active
        const isPrev = index === prev
        const image = side === 0 ? leadImage(project) : extraImage(project)
        const mobile = side === 0 ? mobileImage(project) : null
        return (
          <div
            key={`${project.slug}-${isActive ? "active" : "idle"}`}
            className={cn(
              "absolute inset-0 overflow-hidden",
              isActive ? "z-20" : isPrev ? "z-10" : "invisible z-0",
              isActive && prev !== null && "hero-swipe",
              isActive && prev !== null && side === 1 && "hero-swipe-late"
            )}
            aria-hidden={!isActive}
          >
            {mobile ? (
              <PairPhoto
                image={mobile}
                alt={isActive ? mobile.alt : ""}
                sizes="100vw"
                priority={index === 0}
                className="md:hidden"
              />
            ) : null}
            <PairPhoto
              image={image}
              alt={isActive ? (image?.alt ?? "") : ""}
              sizes={side === 0 ? "(min-width: 768px) 50vw, 100vw" : "50vw"}
              priority={index === 0}
              className={side === 0 ? "hidden md:block" : undefined}
            />
          </div>
        )
      })}
    </div>
  )
}

export function HomeMark({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState(0)
  const [prev, setPrev] = useState<number | null>(null)
  const dragX = useRef<number | null>(null)
  const project = projects[active]
  const count = projects.length

  const go = useCallback(
    (direction: number) => {
      if (count < 2) return
      setPrev(active)
      setActive((active + direction + count) % count)
    },
    [active, count]
  )

  useEffect(() => {
    if (prev === null) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPrev(null)
      return
    }
    const id = window.setTimeout(() => setPrev(null), WIPE)
    return () => window.clearTimeout(id)
  }, [active, prev])

  useEffect(() => {
    if (count < 2) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const id = window.setTimeout(() => go(1), INTERVAL)
    return () => window.clearTimeout(id)
  }, [active, count, go])

  if (!project) return null

  const meta = [project.category, project.location, project.year]
    .filter(Boolean)
    .join(" · ")

  return (
    <MarkHero>
      <div className="flex min-h-[calc(100svh-3.25rem)] flex-col md:min-h-[calc(100svh-4.75rem)]">
        <div className="mx-auto w-full max-w-content px-6 pt-3 pb-5 md:px-10 md:pt-5 md:pb-7">
          <h1 className="sr-only">Monocle Designs</h1>
          <div id="hero-wordmark">
            <img
              src="/brand/monocle-wordmark-dark.png"
              alt=""
              width={2000}
              height={351}
              className="h-auto w-full"
            />
          </div>
          <div className="mt-4 flex items-baseline justify-between gap-6 border-t border-khaki pt-3 text-sm text-khaki md:mt-6 md:pt-4">
            <p>Interiors and Design</p>
            <p>by Richie Stevens</p>
          </div>
        </div>

        <div
          className="relative grid min-h-[22rem] flex-1 grid-cols-1 md:grid-cols-2 md:gap-0.5"
          onPointerDown={(event) => {
            dragX.current = event.clientX
          }}
          onPointerUp={(event) => {
            const start = dragX.current
            dragX.current = null
            if (start == null) return
            const delta = event.clientX - start
            if (Math.abs(delta) > 50) go(delta < 0 ? 1 : -1)
          }}
        >
          <SwipePane projects={projects} side={0} active={active} prev={prev} />
          <SwipePane projects={projects} side={1} active={active} prev={prev} />

          <div className="absolute bottom-0 left-0 z-30 w-full max-w-md bg-paper p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-ink md:p-8 md:pb-8">
            <p className="font-display text-2xl leading-[0.95] font-semibold tracking-tight uppercase md:text-3xl">
              A Sydney agency
              <br />
              with an appetite
              <br />
              for hospitality
            </p>
            <div className="mt-6 flex items-end justify-between gap-4">
              <div aria-live="polite">
                <Link
                  href={`/work/${project.slug}`}
                  className="font-display text-sm font-semibold tracking-tight uppercase"
                >
                  {project.title}
                </Link>
                {meta ? (
                  <p className="mt-1 text-xs tracking-[0.16em] text-olive uppercase">
                    {meta}
                  </p>
                ) : null}
              </div>
              {count > 1 ? (
                <div className="flex gap-1">
                  <button
                    type="button"
                    aria-label="Previous project"
                    onClick={() => go(-1)}
                    className="grid size-11 place-items-center border border-ink text-ink transition-colors duration-300 hover:bg-ink hover:text-paper motion-reduce:transition-none"
                  >
                    <span aria-hidden>←</span>
                  </button>
                  <button
                    type="button"
                    aria-label="Next project"
                    onClick={() => go(1)}
                    className="grid size-11 place-items-center border border-ink text-ink transition-colors duration-300 hover:bg-ink hover:text-paper motion-reduce:transition-none"
                  >
                    <span aria-hidden>→</span>
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </MarkHero>
  )
}
