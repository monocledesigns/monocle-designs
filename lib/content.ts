import type { SanityImageSource } from "@sanity/image-url"

import { client } from "@/sanity/lib/client"
import { urlFor } from "@/sanity/lib/image"

export type Category = {
  title: string
  slug: string
}

export type ProjectImage = {
  id: string
  src: string
  width: number
  height: number
  alt: string
  position: string
}

export type Project = {
  title: string
  slug: string
  category: string
  categorySlug: string
  location: string
  year: string
  summary: string
  featured: boolean
  hero: (ProjectImage & { tile: string }) | null
  vertical: ProjectImage | null
  images: ProjectImage[]
}

const imageFields = `{
  crop,
  hotspot,
  asset,
  "dimensions": asset->metadata.dimensions,
  alt,
  _key
}`

const projectFields = `{
  title,
  "slug": slug.current,
  "category": category->title,
  "categorySlug": category->slug.current,
  location,
  year,
  summary,
  featured,
  coverAlt,
  hero ${imageFields},
  vertical ${imageFields},
  "images": images[defined(asset)] ${imageFields}
}`

type ImageValue = {
  _key?: string | null
  alt?: string | null
  crop?: SanityImageSource
  hotspot?: { x?: number | null; y?: number | null } | null
  asset?: { _ref?: string | null } | null
  dimensions?: { width?: number | null; height?: number | null } | null
}

type ProjectResult = {
  title?: string | null
  slug?: string | null
  category?: string | null
  categorySlug?: string | null
  location?: string | null
  year?: string | null
  summary?: string | null
  featured?: boolean | null
  coverAlt?: string | null
  hero?: ImageValue | null
  vertical?: ImageValue | null
  images?: Array<ImageValue | null> | null
}

function sanity() {
  if (!client) {
    throw new Error("Sanity is not configured")
  }
  return client
}

function hotspotPosition(image: ImageValue | null | undefined) {
  const x = image?.hotspot?.x
  const y = image?.hotspot?.y
  if (typeof x !== "number" || typeof y !== "number") return "50% 50%"
  return `${Math.round(x * 100)}% ${Math.round(y * 100)}%`
}

function picture(image: ImageValue | null | undefined, alt: string, id: string) {
  const sourceWidth = image?.dimensions?.width
  const sourceHeight = image?.dimensions?.height
  if (!image?.asset?._ref || !sourceWidth || !sourceHeight) return null

  const width = Math.min(sourceWidth, 2400)
  const height = Math.max(1, Math.round((sourceHeight * width) / sourceWidth))
  const src = urlFor(image as SanityImageSource).width(width).auto("format").url()
  if (!src) return null

  return { id, src, width, height, alt, position: hotspotPosition(image) }
}

function heroImage(image: ImageValue | null | undefined, alt: string) {
  const full = picture(image, alt, "hero")
  if (!full || !image) return null
  const tile = urlFor(image as SanityImageSource)
    .width(1600)
    .height(1200)
    .fit("crop")
    .auto("format")
    .url()
  if (!tile) return null
  return { ...full, tile }
}

function asProject(project: ProjectResult): Project | undefined {
  if (!project.slug || !project.title) return undefined
  const coverAlt = project.coverAlt ?? ""
  return {
    title: project.title,
    slug: project.slug,
    category: project.category ?? "",
    categorySlug: project.categorySlug ?? "",
    location: project.location ?? "",
    year: project.year ?? "",
    summary: project.summary ?? "",
    featured: Boolean(project.featured),
    hero: heroImage(project.hero, coverAlt),
    vertical: picture(project.vertical, coverAlt, "vertical"),
    images: (project.images ?? []).flatMap((image, index) => {
      const next = picture(image, image?.alt ?? "", image?._key ?? `image-${index}`)
      return next ? [next] : []
    }),
  }
}

export async function getCategories() {
  const categories = await sanity().fetch<
    Array<{ title?: string | null; slug?: string | null }>
  >(
    `*[_type == "category" && defined(slug.current)]|order(orderRank asc){
      title,
      "slug": slug.current
    }`
  )
  return categories.flatMap((category) =>
    category.title && category.slug
      ? [{ title: category.title, slug: category.slug }]
      : []
  )
}

export async function getProjects() {
  const projects = await sanity().fetch<ProjectResult[]>(
    `*[_type == "project" && defined(slug.current)]|order(orderRank asc)${projectFields}`
  )
  return projects.flatMap((project) => {
    const next = asProject(project)
    return next ? [next] : []
  })
}

export async function getFeaturedProjects() {
  const listed = await sanity().fetch<Array<ProjectResult | null> | null>(
    `*[_id == "homepage"][0].featuredProjects[]->${projectFields}`
  )
  const fromHomepage = (listed ?? []).flatMap((project) => {
    const next = project ? asProject(project) : undefined
    return next ? [next] : []
  })
  if (fromHomepage.length > 0) return fromHomepage

  const projects = await sanity().fetch<ProjectResult[]>(
    `*[_type == "project" && featured == true && defined(slug.current)]|order(orderRank asc)${projectFields}`
  )
  return projects.flatMap((project) => {
    const next = asProject(project)
    return next ? [next] : []
  })
}

export async function getProject(slug: string) {
  const project = await sanity().fetch<ProjectResult | null>(
    `*[_type == "project" && slug.current == $slug][0]${projectFields}`,
    { slug }
  )
  return project ? asProject(project) : undefined
}

export async function getNextProject(slug: string) {
  const projects = await getProjects()
  const index = projects.findIndex((project) => project.slug === slug)
  if (index === -1 || projects.length < 2) return undefined
  return projects[(index + 1) % projects.length]
}
