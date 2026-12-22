import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"

import { getNextProject, getProject } from "@/lib/content"

type PageProps = {
  params: Promise<{ slug: string }>
}

export const dynamic = "force-dynamic"

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params
  const project = await getProject(slug)
  if (!project) {
    return { title: "Project" }
  }
  return { title: project.title }
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params
  const project = await getProject(slug)
  if (!project) {
    notFound()
  }

  const next = await getNextProject(project.slug)
  const hero = project.hero
  const images = project.images

  return (
    <article className="mx-auto max-w-content py-16 md:py-20">
      <div className="px-6 md:px-10">
        <p className="text-olive text-xs tracking-[0.16em] uppercase">
          {[project.category, project.location, project.year]
            .filter(Boolean)
            .join(" · ")}
        </p>
        <h1 className="mt-3 font-display text-2xl font-semibold uppercase leading-tight tracking-tight text-umber md:text-3xl">
          {project.title}
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
          {project.summary}
        </p>
      </div>
      <div className="mt-10 flex flex-col gap-1 md:mt-12 md:gap-2 md:px-10">
        {hero ? (
          <Image
            src={hero.src}
            alt={hero.alt}
            width={hero.width}
            height={hero.height}
            sizes="(min-width: 1280px) 1200px, 100vw"
            priority
            className="h-auto w-full"
          />
        ) : (
          <div className="aspect-[4/3] bg-[oklch(0.9_0.012_95)]" />
        )}
        {images.map((image) => (
          <Image
            key={image.id}
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="(min-width: 1280px) 1200px, 100vw"
            className="h-auto w-full"
          />
        ))}
      </div>
      {next ? (
        <p className="mt-12 px-6 text-sm md:px-10">
          <Link href={`/work/${next.slug}`} className="hover:underline">
            Next: {next.title}
          </Link>
        </p>
      ) : null}
    </article>
  )
}
