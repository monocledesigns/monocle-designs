import createImageUrlBuilder from "@sanity/image-url"
import type { SanityImageSource } from "@sanity/image-url"

import { dataset, hasSanityConfig, projectId } from "../env"

const builder = hasSanityConfig()
  ? createImageUrlBuilder({ projectId, dataset })
  : null

export function urlFor(source: SanityImageSource) {
  if (!builder) {
    throw new Error("Sanity is not configured — set NEXT_PUBLIC_SANITY_PROJECT_ID")
  }

  return builder.image(source)
}
