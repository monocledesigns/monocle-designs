import Image from "next/image"

import { projectHero } from "@/lib/project-media"
import { cn } from "@/lib/utils"

export function ProjectCover({
  slug,
  sizes,
  className,
}: {
  slug: string
  sizes: string
  className?: string
}) {
  const src = projectHero(slug)

  return (
    <div className={cn("relative aspect-[4/3] overflow-hidden", className)}>
      {src ? (
        <Image
          src={src}
          alt=""
          fill
          sizes={sizes}
          className="object-cover transition-[scale] duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      ) : null}
    </div>
  )
}
