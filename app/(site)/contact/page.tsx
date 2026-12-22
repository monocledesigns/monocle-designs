import type { Metadata } from "next"

import { EnquiryForm } from "@/components/enquiry-form"
import { getCategories } from "@/lib/content"

export const metadata: Metadata = {
  title: "Contact",
}

export const dynamic = "force-dynamic"

export default async function ContactPage() {
  const categories = await getCategories()
  return (
    <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20">
      <h1 className="text-sm tracking-[0.18em] uppercase">Contact</h1>
      <div className="mt-10 grid gap-12 border-b border-border pb-12 md:grid-cols-3">
        <div>
          <h2 className="text-sm font-medium">Studio</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            402/46 Kippax Street
            <br />
            Surry Hills NSW 2010
          </p>
          <p className="mt-3 text-sm">
            <a
              href="https://maps.google.com/?q=402/46+Kippax+Street+Surry+Hills+NSW+2010"
              className="text-olive"
            >
              Map
            </a>
          </p>
        </div>
        <div>
          <h2 className="text-sm font-medium">Phone</h2>
          <p className="mt-3 text-sm">
            <a href="tel:+61418772437">0418 772 437</a>
          </p>
        </div>
        <div>
          <h2 className="text-sm font-medium">Email</h2>
          <p className="mt-3 text-sm">
            <a href="mailto:richie@monocledesigns.com.au">
              richie@monocledesigns.com.au
            </a>
          </p>
        </div>
      </div>
      <div className="mt-12">
        <h2 className="text-2xl font-medium tracking-tight">Project enquiry</h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
          Tell us about the venue. We’ll come back to you about a concept, or
          about taking the project through the fitout.
        </p>
        <div className="mt-10">
          <EnquiryForm categories={categories.map((category) => category.title)} />
        </div>
      </div>
    </div>
  )
}
