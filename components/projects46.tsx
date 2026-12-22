import Link from "next/link"

import { ProjectCover } from "@/components/project-cover"
import type { Category, Project } from "@/lib/content"
import { cn } from "@/lib/utils"

export function Projects46({
  projects,
  categories,
  active,
}: {
  projects: Project[]
  categories: Category[]
  active: string
}) {
  const visible =
    active === "all"
      ? projects
      : projects.filter((project) => project.categorySlug === active)
  const filters = [{ title: "All", slug: "all" }, ...categories]

  return (
    <section className="bg-paper">
      <div className="mx-auto w-full max-w-content px-6 py-16 md:px-10 md:py-20">
        <h1 className="font-display text-6xl font-semibold uppercase leading-none tracking-tight text-umber md:text-8xl">
          Our work
        </h1>
        <p className="mt-8 max-w-measure text-lg leading-relaxed">
          Bars, clubs, restaurants and workplaces.
        </p>

        <div
          role="group"
          aria-label="Filter projects"
          className="mt-14 flex flex-wrap gap-x-6 gap-y-2 border-b border-stone md:mt-20 md:gap-x-8"
        >
          {filters.map((filter) => {
            const isActive = active === filter.slug
            const href =
              filter.slug === "all" ? "/work" : `/work?category=${filter.slug}`
            return (
              <Link
                key={filter.slug}
                href={href}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "relative flex min-h-11 items-end pb-4 text-sm tracking-[0.14em] uppercase",
                  isActive ? "text-ink" : "text-olive"
                )}
              >
                {filter.title}
                {isActive ? (
                  <span className="absolute inset-x-0 bottom-0 h-px bg-olive" />
                ) : null}
              </Link>
            )
          })}
        </div>

        <ul className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 md:mt-12 lg:gap-x-10 lg:gap-y-16">
          {visible.map((project) => (
            <li key={project.slug}>
              <Link href={`/work/${project.slug}`} className="group block">
                <ProjectCover
                  src={project.hero?.tile}
                  sizes="(min-width: 1024px) 36rem, (min-width: 640px) 50vw, 100vw"
                  className="bg-stone"
                />
                <h2 className="mt-5 text-2xl font-medium tracking-tight group-hover:underline md:text-3xl">
                  {project.title}
                </h2>
                <p className="mt-2 text-sm tracking-[0.12em] text-olive uppercase">
                  {[project.category, project.location, project.year]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
