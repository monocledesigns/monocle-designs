import Link from "next/link"

import { HeroTone } from "@/components/nav-tone"
import { ProjectTile } from "@/components/project-tile"
import { getFeaturedProjects } from "@/lib/projects"

export default function HomePage() {
  const featured = getFeaturedProjects()

  return (
    <>
      <HeroTone>
        <div className="mx-auto max-w-content px-6 pt-16 pb-20 md:px-10 md:pt-24 md:pb-28">
          <h1 className="font-display text-5xl font-extrabold uppercase leading-[0.9] tracking-tight md:text-7xl lg:text-8xl">
            A Sydney agency
            <br />
            with an appetite
            <br />
            for hospitality
          </h1>
        </div>
      </HeroTone>
      <div className="mx-auto max-w-content px-6 py-16 md:px-10 md:py-20">
      <div className="max-w-measure">
        <p className="text-2xl leading-snug font-medium tracking-tight md:text-3xl">
          Monocle Designs is a Sydney studio for bars, clubs and commercial
          spaces. Branding, furniture and the fitout, taken through to a room
          people use.
        </p>
      </div>

      <ul className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2">
        {featured.map((project) => (
          <li key={project.slug}>
            <ProjectTile project={project} />
          </li>
        ))}
      </ul>

      <div className="mt-20 max-w-measure border-t border-olive pt-8">
        <p className="text-lg leading-relaxed">
          You see the finished room before anyone builds it. Take the concept,
          or keep the studio on through the fitout.
        </p>
        <Link href="/process" className="mt-4 inline-block text-sm text-olive">
          See the process
        </Link>
      </div>
    </div>
    </>
  )
}
