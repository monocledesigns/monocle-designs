import Link from "next/link"

import { ProjectCover } from "@/components/project-cover"
import type { Project } from "@/lib/content"

export function ProjectTile({ project }: { project: Project }) {
  return (
    <Link href={`/work/${project.slug}`} className="group block">
      <ProjectCover
        src={project.hero?.tile}
        sizes="(min-width: 640px) 36rem, 100vw"
        className="bg-[oklch(0.9_0.012_95)]"
      />
      <p className="text-olive mt-3 text-xs tracking-[0.16em] uppercase">
        {project.category}
      </p>
      <h2 className="mt-1 text-lg font-medium tracking-tight group-hover:underline">
        {project.title}
        {project.location ? `, ${project.location}` : ""}
      </h2>
    </Link>
  )
}
