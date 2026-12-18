import type { Metadata } from "next"

import { Projects46 } from "@/components/projects46"
import { VariantFrame } from "@/components/variant-switcher"
import { getProjects, type VenueType } from "@/lib/projects"

export const metadata: Metadata = {
  title: "Work",
}

const venues = new Set<VenueType>(["Bar", "Club", "Restaurant", "Workplace"])

export default async function WorkPage({
  searchParams,
}: {
  searchParams: Promise<{ venue?: string | string[] }>
}) {
  const params = await searchParams
  const value = Array.isArray(params.venue) ? params.venue[0] : params.venue
  const active = value && venues.has(value as VenueType) ? (value as VenueType) : "All"
  const projects = getProjects()

  return (
    <VariantFrame
      variants={[
        {
          id: "1",
          label: "Variant 1",
          content: <Projects46 projects={projects} active={active} />,
        },
      ]}
    />
  )
}
