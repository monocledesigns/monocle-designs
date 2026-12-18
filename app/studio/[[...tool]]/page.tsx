import { NextStudio } from "next-sanity/studio"

import { hasSanityConfig } from "@/sanity/env"

export { metadata, viewport } from "next-sanity/studio"

export default async function StudioPage() {
  if (!hasSanityConfig()) {
    return (
      <main className="mx-auto flex min-h-svh max-w-lg flex-col justify-center gap-3 p-8 text-sm leading-relaxed">
        <h1 className="text-lg font-medium">Sanity Studio not configured</h1>
        <p className="text-muted-foreground">
          Copy <code className="rounded bg-muted px-1.5 py-0.5">.env.example</code>{" "}
          to <code className="rounded bg-muted px-1.5 py-0.5">.env.local</code> and
          add your Sanity project ID and dataset, then restart the dev server.
        </p>
        <p className="text-muted-foreground">
          Prefer creating the Sanity org/project under Richie&apos;s account and
          adding yourself as an admin.
        </p>
      </main>
    )
  }

  const config = (await import("@/sanity.config")).default
  return <NextStudio config={config} />
}
