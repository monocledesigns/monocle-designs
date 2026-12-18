/**
 * Local stand-in until Sanity has a project ID.
 * Photographs live in public/projects/<slug>/:
 * hero.jpg is the cover, 01.jpg onwards are supporting images.
 */
export const homepageProjectCount = 4

export type VenueType = "Bar" | "Club" | "Restaurant" | "Workplace"

export type Project = {
  title: string
  slug: string
  venueType: VenueType
  location: string
  year: string
  summary: string
  featured: boolean
  order: number
}

export const projects: Project[] = [
  {
    title: "Beach Club",
    slug: "beach-club",
    venueType: "Club",
    location: "Sydney",
    year: "2025",
    summary:
      "Placeholder. A cover photograph and a short note on the work will replace this.",
    featured: true,
    order: 1,
  },
  {
    title: "Whiskey Bar",
    slug: "whiskey-bar",
    venueType: "Bar",
    location: "Southbank",
    year: "2025",
    summary:
      "Placeholder. A cover photograph and a short note on the work will replace this.",
    featured: true,
    order: 2,
  },
  {
    title: "Steakhouse",
    slug: "steakhouse",
    venueType: "Restaurant",
    location: "Melbourne",
    year: "2024",
    summary:
      "Placeholder. A cover photograph and a short note on the work will replace this.",
    featured: true,
    order: 3,
  },
  {
    title: "Sports Bar",
    slug: "sports-bar",
    venueType: "Bar",
    location: "Parramatta",
    year: "2024",
    summary:
      "Placeholder. A cover photograph and a short note on the work will replace this.",
    featured: true,
    order: 4,
  },
  {
    title: "League Club",
    slug: "league-club",
    venueType: "Club",
    location: "Bankstown",
    year: "2023",
    summary:
      "Placeholder. A cover photograph and a short note on the work will replace this.",
    featured: false,
    order: 5,
  },
  {
    title: "Dining Room",
    slug: "dining-room",
    venueType: "Restaurant",
    location: "Surry Hills",
    year: "2025",
    summary:
      "Placeholder. A cover photograph and a short note on the work will replace this.",
    featured: false,
    order: 6,
  },
  {
    title: "Rooftop",
    slug: "rooftop",
    venueType: "Bar",
    location: "Potts Point",
    year: "2023",
    summary:
      "Placeholder. A cover photograph and a short note on the work will replace this.",
    featured: false,
    order: 7,
  },
  {
    title: "Studio Floor",
    slug: "studio-floor",
    venueType: "Workplace",
    location: "Chippendale",
    year: "2024",
    summary:
      "Placeholder. A cover photograph and a short note on the work will replace this.",
    featured: false,
    order: 8,
  },
]

export function getProjects() {
  return [...projects].sort((a, b) => a.order - b.order)
}

export function getFeaturedProjects() {
  return getProjects()
    .filter((project) => project.featured)
    .slice(0, homepageProjectCount)
}

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug)
}

export function getNextProject(slug: string) {
  const ordered = getProjects()
  const index = ordered.findIndex((project) => project.slug === slug)
  if (index === -1 || ordered.length < 2) {
    return undefined
  }
  return ordered[(index + 1) % ordered.length]
}
