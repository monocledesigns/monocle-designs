import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About",
}

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 md:px-10 md:py-20">
      <h1 className="text-sm tracking-[0.18em] uppercase">About</h1>
      <div className="mt-8 grid gap-6 text-lg leading-relaxed">
        <p>
          Monocle Designs is a Sydney studio for hospitality and commercial
          interiors. The work covers branding, custom furniture and the fitout,
          from the first conversation through to a room people use.
        </p>
        <p>
          Richie Stevens leads the studio from Surry Hills. He has more than
          ten years in practice, including a season on Channel 9’s Home-Made,
          and work with Bunnings Warehouse and Wattyl.
        </p>
      </div>
    </div>
  )
}
