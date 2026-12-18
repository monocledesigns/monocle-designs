export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-11-01"

/** Soft defaults so the app can boot before .env.local is filled in. */
export const dataset =
  process.env.NEXT_PUBLIC_SANITY_DATASET || "production"

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || ""

/** True when a real Sanity project ID is present. */
export function hasSanityConfig() {
  return Boolean(process.env.NEXT_PUBLIC_SANITY_PROJECT_ID)
}
