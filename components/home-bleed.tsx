import Image from "next/image"
import Link from "next/link"

import type { Project } from "@/lib/content"
import { cn } from "@/lib/utils"

export type CaptionStyle = "olive" | "scrim" | "paper"

function BleedImage({
  project,
  caption,
  sizes,
  priority,
  className,
}: {
  project: Project
  caption: CaptionStyle
  sizes: string
  priority?: boolean
  className?: string
}) {
  const image = project.hero
  const place = [project.category, project.location].filter(Boolean).join(" · ")
  const photo = image ? (
    <Image
      src={image.src}
      alt={image.alt}
      fill
      sizes={sizes}
      priority={priority}
      className="object-cover"
      style={{ objectPosition: image.position }}
    />
  ) : null

  if (caption === "paper") {
    return (
      <Link href={`/work/${project.slug}`} className="group block bg-paper">
        <span
          className={cn(
            "relative block overflow-hidden bg-stone",
            className
          )}
        >
          {photo}
        </span>
        <span className="block px-4 py-3 text-center md:px-6 md:py-4">
          <span className="block text-sm tracking-[0.14em] text-ink uppercase md:group-hover:font-bold md:group-hover:text-olive">
            {project.title}
          </span>
          {place ? (
            <span className="mt-1 block text-xs tracking-[0.12em] text-olive uppercase md:group-hover:font-bold">
              {place}
            </span>
          ) : null}
        </span>
      </Link>
    )
  }

  return (
    <Link
      href={`/work/${project.slug}`}
      className={cn("group relative block overflow-hidden bg-stone", className)}
    >
      {photo}
      {caption === "olive" ? (
        <span className="absolute inset-x-0 bottom-0 bg-olive px-4 py-3 text-center text-paper md:px-6 md:py-4">
          <span className="block text-sm tracking-[0.14em] uppercase md:group-hover:font-bold">
            {project.title}
          </span>
          {place ? (
            <span className="mt-1 block text-xs tracking-[0.12em] text-khaki uppercase md:group-hover:font-bold">
              {place}
            </span>
          ) : null}
        </span>
      ) : (
        <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/50 to-transparent px-4 pt-20 pb-4 text-center text-paper md:px-6 md:pb-6">
          <span className="block text-sm tracking-[0.14em] uppercase md:group-hover:font-bold">
            {project.title}
          </span>
          {place ? (
            <span className="mt-1 block text-xs tracking-[0.12em] text-paper uppercase md:group-hover:font-bold">
              {place}
            </span>
          ) : null}
        </span>
      )}
    </Link>
  )
}

export function HomeBleed({
  projects,
  caption,
}: {
  projects: Project[]
  caption: CaptionStyle
}) {
  const rows: Project[][] = []
  let index = 0
  let full = true

  while (index < projects.length) {
    if (full || index === projects.length - 1) {
      rows.push([projects[index]])
      index += 1
    } else {
      rows.push(projects.slice(index, index + 2))
      index += 2
    }
    full = !full
  }

  return (
    <div
      className={cn(
        "flex flex-col bg-paper",
        caption === "paper" ? "gap-0" : "gap-1"
      )}
    >
      {caption === "paper" ? (
        <div className="flex h-20 items-center justify-center bg-paper md:h-24">
          <p className="text-xs tracking-[0.18em] text-olive uppercase">
            Our work
          </p>
        </div>
      ) : null}
      {rows.map((row, rowIndex) =>
        row.length === 1 ? (
          <BleedImage
            key={row[0].slug}
            project={row[0]}
            caption={caption}
            priority={rowIndex === 0}
            sizes="100vw"
            className="aspect-[4/3] w-full md:aspect-[16/9]"
          />
        ) : (
          <div
            key={row.map((project) => project.slug).join("-")}
            className="grid gap-1 md:grid-cols-2"
          >
            {row.map((project) => (
              <BleedImage
                key={project.slug}
                project={project}
                caption={caption}
                sizes="(min-width: 768px) 50vw, 100vw"
                className="aspect-[4/3] w-full"
              />
            ))}
          </div>
        )
      )}
    </div>
  )
}
