import type { Metadata } from "next"

import { Projects46 } from "@/components/projects46"
import { VariantFrame } from "@/components/variant-switcher"
import { getCategories, getProjects } from "@/lib/content"

export const metadata: Metadata = {
  title: "Work",
}

export const dynamic = "force-dynamic"

export default async function WorkPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string | string[] }>
}) {
  const params = await searchParams
  const value = Array.isArray(params.category)
    ? params.category[0]
    : params.category
  const [categories, projects] = await Promise.all([
    getCategories(),
    getProjects(),
  ])
  const active = categories.some((category) => category.slug === value)
    ? value!
    : "all"

  return (
    <VariantFrame
      variants={[
        {
          id: "1",
          label: "Var 1",
          content: (
            <Projects46
              projects={projects}
              categories={categories}
              active={active}
            />
          ),
        },
      ]}
    />
  )
}
