import Image from "next/image"

import { cn } from "@/lib/utils"

export function ProjectCover({
  src,
  sizes,
  className,
}: {
  src?: string | null
  sizes: string
  className?: string
}) {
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
