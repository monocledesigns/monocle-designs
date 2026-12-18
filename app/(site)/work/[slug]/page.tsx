import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"

import { projectHero, projectImages } from "@/lib/project-media"
import { getNextProject, getProject, projects } from "@/lib/projects"

type PageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) {
    return { title: "Project" }
  }
  return { title: project.title }
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) {
    notFound()
  }

  const next = getNextProject(project.slug)
  const hero = projectHero(project.slug)
  const images = projectImages(project.slug)

  return (
    <article className="mx-auto max-w-content px-6 py-16 md:px-10 md:py-20">
      <p className="text-olive text-xs tracking-[0.16em] uppercase">
        {project.venueType} · {project.location} · {project.year}
      </p>
      <h1 className="mt-3 text-3xl font-medium tracking-tight md:text-5xl">
        {project.title}
      </h1>
      <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
        {project.summary}
      </p>
      {hero ? (
        <Image
          src={hero.src}
          alt=""
          width={hero.width}
          height={hero.height}
          sizes="(min-width: 1280px) 1200px, 100vw"
          priority
          className="mt-12 h-auto w-full"
        />
      ) : (
        <div className="mt-12 aspect-[4/3] bg-[oklch(0.9_0.012_95)]" />
      )}
      {images.length > 0 ? (
        <div className="mt-8 flex flex-col gap-8">
          {images.map((image) => (
            <Image
              key={image.src}
              src={image.src}
              alt=""
              width={image.width}
              height={image.height}
              sizes="(min-width: 1280px) 1200px, 100vw"
              className="h-auto w-full"
            />
          ))}
        </div>
      ) : null}
      {next ? (
        <p className="mt-12 text-sm">
          <Link href={`/work/${next.slug}`} className="hover:underline">
            Next: {next.title}
          </Link>
        </p>
      ) : null}
    </article>
  )
}
