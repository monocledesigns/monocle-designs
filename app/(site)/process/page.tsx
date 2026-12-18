import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Process",
}

const steps = [
  {
    title: "Consult",
    body: "We start with how the venue has to perform. Who it is for, how it trades, and what the space needs to do. That conversation becomes the brief.",
  },
  {
    title: "Measure",
    body: "We work from your architectural plans, or we scan the site with Matterport and walk it with you. The design is drawn from the real room.",
  },
  {
    title: "Concept and 3D",
    body: "We model the space in 3D, then refine the layout, materials and brand with you. You see the end result before the fitout starts.",
  },
  {
    title: "Development",
    body: "Approved concepts become drawings and specifications. Furniture, finishes, fixtures and lighting are documented so the job can be priced and built.",
  },
  {
    title: "Tender and procurement",
    body: "We tender the fitout with shopfitters we trust, or we work with your own team. Trade accounts mean furniture, finishes and equipment can be bought at wholesale rates.",
  },
  {
    title: "Construction",
    body: "We manage production and the build through to handover. The room should open on time, on budget, and still work once people are in it.",
  },
]

export default function ProcessPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 md:px-10 md:py-20">
      <h1 className="text-sm tracking-[0.18em] uppercase">Process</h1>
      <p className="mt-8 text-2xl leading-snug font-medium tracking-tight">
        You see the finished room before anyone builds it. Then you choose:
        take the concept and build it yourself, or keep us on for procurement
        and the fitout.
      </p>
      <ol className="mt-16 grid gap-10">
        {steps.map((step, index) => (
          <li key={step.title}>
            <h2 className="text-lg font-medium">
              <span className="text-olive mr-3 text-sm">0{index + 1}</span>
              {step.title}
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
              {step.body}
            </p>
          </li>
        ))}
      </ol>
      <p className="mt-16 text-sm tracking-[0.14em] uppercase">
        A design isn’t finished until someone is using it
      </p>
      <div className="mt-12 grid gap-8 border-t border-border pt-8 sm:grid-cols-2">
        <div>
          <h2 className="font-medium">Concept</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            You leave with the 3D model, the drawings and a specification you
            can build from.
          </p>
        </div>
        <div>
          <h2 className="font-medium">Full project</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            We stay on for tender, procurement and construction.
          </p>
        </div>
      </div>
      <Link href="/contact" className="mt-10 inline-block text-sm text-olive">
        Tell us about the venue
      </Link>
    </div>
  )
}
