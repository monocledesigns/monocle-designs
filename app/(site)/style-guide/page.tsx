import type { Metadata } from "next"

import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Style guide",
}

const colours = [
  {
    name: "Paper",
    token: "bg-paper",
    hex: "#F5F4EB",
    note: "Page ground, and type on a dark band.",
  },
  {
    name: "Stone",
    token: "bg-stone",
    hex: "#E2DECE",
    note: "Nav, image stand-in, quiet rules.",
  },
  {
    name: "Khaki",
    token: "bg-khaki",
    hex: "#AAA590",
    note: "Fields, and the ring on a dark band.",
  },
  {
    name: "Umber",
    token: "bg-umber",
    hex: "#655D49",
    note: "Large type, and the ring on paper.",
  },
  {
    name: "Olive",
    token: "bg-olive",
    hex: "#323523",
    note: "Bands, labels, rules, small caps.",
  },
  {
    name: "Ink",
    token: "bg-ink",
    hex: "#1B1B13",
    note: "Sentences.",
  },
]

const poppinsWeights = [
  { name: "Regular", weight: "font-normal", value: "400" },
  { name: "Medium", weight: "font-medium", value: "500" },
  { name: "Semibold", weight: "font-semibold", value: "600" },
  { name: "Bold", weight: "font-bold", value: "700" },
  {
    name: "ExtraBold",
    weight: "font-extrabold",
    value: "800",
    inUse: "Headings, including the large titles.",
  },
  {
    name: "Black",
    weight: "font-black",
    value: "900",
    note: "Shown to compare. Heavier than the headings need.",
  },
]

const usedType = [
  {
    name: "Display",
    face: "Poppins",
    token: "font-display",
    utilities:
      "text-6xl md:text-8xl font-extrabold uppercase leading-none tracking-tight",
    light: "text-umber",
    dark: "text-paper",
    sample: "Our work",
    note: "Work page title.",
  },
  {
    name: "Display, smaller",
    face: "Poppins",
    token: "font-display",
    utilities:
      "text-5xl md:text-7xl font-extrabold uppercase leading-none tracking-tight",
    light: "text-umber",
    dark: "text-paper",
    sample: "Our work",
    note: "Smaller display.",
  },
  {
    name: "Heading",
    face: "Instrument Sans",
    token: "font-sans",
    utilities: "text-3xl font-medium tracking-tight",
    light: "text-ink",
    dark: "text-paper",
    sample: "Beach Club",
    note: "Project titles from md, and the homepage intro.",
  },
  {
    name: "Heading, small",
    face: "Instrument Sans",
    token: "font-sans",
    utilities: "text-2xl font-medium tracking-tight",
    light: "text-ink",
    dark: "text-paper",
    sample: "Beach Club",
    note: "Project titles on a narrow screen.",
  },
  {
    name: "Body",
    face: "Instrument Sans",
    token: "font-sans",
    utilities: "text-lg leading-relaxed",
    light: "text-ink",
    dark: "text-paper",
    sample:
      "Bars, clubs, restaurants and workplaces. Branding, furniture and the fitout.",
    note: "Sentences.",
  },
  {
    name: "Label",
    face: "Instrument Sans",
    token: "font-sans",
    utilities: "text-sm tracking-[0.14em] uppercase",
    light: "text-olive",
    dark: "text-khaki",
    sample: "Club · Sydney · 2025",
    note: "Filters, captions, nav.",
  },
  {
    name: "Caption",
    face: "Instrument Sans",
    token: "font-sans",
    utilities: "text-xs tracking-[0.16em] uppercase",
    light: "text-olive",
    dark: "text-khaki",
    sample: "Club",
    note: "Venue type on the homepage tiles.",
  },
]

const sizes = [
  {
    name: "Title",
    size: "36 / 48",
    sample: "Our work",
    className:
      "font-display text-4xl font-extrabold uppercase leading-none tracking-tight md:text-5xl",
  },
  {
    name: "Lead",
    size: "20",
    sample: "A room people use.",
    className: "text-xl leading-snug",
  },
  {
    name: "Body, small",
    size: "16",
    sample: "Monocle Designs is a Sydney studio.",
    className: "text-base leading-relaxed",
  },
]

const usedSpacing = [
  {
    label: "sm",
    px: 24,
    step: "6",
    gap: "gap-6",
    note: "Page inset, and the gap in a row.",
  },
  {
    label: "m",
    px: 40,
    step: "10",
    gap: "gap-10",
    note: "Page inset from md, and nav spacing.",
  },
  {
    label: "l",
    px: 64,
    step: "16",
    gap: "gap-16",
    note: "Between sections. Page padding.",
  },
  {
    label: "xl",
    px: 80,
    step: "20",
    gap: "gap-20",
    note: "Page padding from md. A larger break.",
  },
]

const otherSpacing = [
  { px: 4, step: "1", gap: "gap-1", note: "Tight stack under a title." },
  { px: 8, step: "2", gap: "gap-2", note: "Caption under a title." },
  { px: 12, step: "3", gap: "gap-3", note: "Label under an eyebrow." },
  { px: 16, step: "4", gap: "gap-4", note: "Filter padding, short gaps." },
  { px: 32, step: "8", gap: "gap-8", note: "Between a title and the sentence under it." },
  { px: 48, step: "12", gap: "gap-12", note: "Nav spacing from md." },
  { px: 96, step: "24", gap: "gap-24", note: "Held for a full band, when one is used." },
]

function SpacingPair({
  gap,
  mark,
}: {
  gap: string
  mark: string
}) {
  return (
    <div className="mt-4 grid gap-8 md:grid-cols-2">
      <div>
        <p className="text-xs tracking-[0.16em] text-olive uppercase">
          Horizontal · {mark}
        </p>
        <div className={`mt-3 flex ${gap}`}>
          <div className="size-16 shrink-0 bg-stone" />
          <div className="size-16 shrink-0 bg-olive" />
        </div>
      </div>
      <div>
        <p className="text-xs tracking-[0.16em] text-olive uppercase">
          Vertical · {mark}
        </p>
        <div className={`mt-3 flex max-w-48 flex-col ${gap}`}>
          <div className="h-10 bg-stone" />
          <div className="h-10 bg-olive" />
        </div>
      </div>
    </div>
  )
}

function InUse({ children }: { children: string }) {
  return (
    <span className="mt-2 block text-xs tracking-[0.16em] text-olive uppercase">
      In use · {children}
    </span>
  )
}

function TypeSample({
  item,
  tone,
}: {
  item: (typeof usedType)[number]
  tone: "light" | "dark"
}) {
  const dark = tone === "dark"
  const color = dark ? item.dark : item.light

  return (
    <div
      className={
        dark
          ? "bg-olive p-6 text-paper md:p-8"
          : "border border-stone bg-paper p-6 text-ink md:p-8"
      }
    >
      <p
        className={`text-xs tracking-[0.16em] uppercase ${dark ? "text-khaki" : "text-olive"}`}
      >
        {dark ? "Dark" : "Light"} · {color}
      </p>
      <p className={`mt-4 ${item.token} ${item.utilities} ${color}`}>
        {item.sample}
      </p>
    </div>
  )
}

export default function StyleGuidePage() {
  return (
    <div className="mx-auto max-w-content px-6 py-16 md:px-10 md:py-20">
      <p className="text-sm tracking-[0.16em] text-olive uppercase">
        For the build, and for Richie
      </p>
      <h1 className="font-display mt-4 text-5xl font-extrabold uppercase leading-none tracking-tight text-umber md:text-7xl">
        Style guide
      </h1>
      <p className="mt-6 max-w-measure text-lg leading-relaxed">
        The options on the table, with the ones already on the pages marked.
        Headings are Poppins ExtraBold, including the large titles.
      </p>

      <section className="mt-20 border-t border-stone pt-10">
        <h2 className="font-display text-2xl font-extrabold uppercase tracking-tight text-umber">
          Type
        </h2>
        <p className="mt-4 max-w-measure text-lg leading-relaxed">
          Poppins is <span className="font-mono text-base">font-display</span>.
          Instrument Sans is <span className="font-mono text-base">font-sans</span>,
          and it is the default. Use those utilities, and the colour utilities,
          instead of a font name or a hex in the component.
        </p>
        <ul className="mt-10 space-y-12">
          {usedType.map((item) => (
            <li key={item.name}>
              <p className="text-sm tracking-[0.16em] text-olive uppercase">
                {item.name}
              </p>
              <p className="mt-2 text-sm">
                {item.face} · {item.token}
              </p>
              <p className="mt-1 text-sm text-olive">{item.note}</p>
              <p className="mt-3 font-mono text-xs leading-relaxed text-ink">
                {item.token} {item.utilities} {item.light}
              </p>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <TypeSample item={item} tone="light" />
                <TypeSample item={item} tone="dark" />
              </div>
            </li>
          ))}
        </ul>

        <details className="mt-8 border border-stone">
          <summary className="cursor-pointer px-5 py-4 text-sm tracking-[0.14em] uppercase">
            Other sizes and weights
          </summary>
          <div className="border-t border-stone px-5 py-6">
            <h3 className="text-sm tracking-[0.16em] text-olive uppercase">
              Poppins, compared
            </h3>
            <ul className="mt-6 divide-y divide-stone border-y border-stone">
              {poppinsWeights.map((item) => (
                <li key={item.value} className="grid gap-4 py-6 md:grid-cols-2">
                  <div>
                    <p className="text-sm tracking-[0.12em] text-olive uppercase">
                      {item.name} · {item.value}
                    </p>
                    <p
                      className={`font-display mt-3 text-5xl uppercase leading-none tracking-tight md:text-6xl ${item.weight}`}
                    >
                      Our work
                    </p>
                  </div>
                  <div>
                    <p className="text-sm tracking-[0.12em] text-olive uppercase">
                      Same weight at 24px
                    </p>
                    <p
                      className={`font-display mt-3 text-2xl uppercase tracking-tight ${item.weight}`}
                    >
                      Process
                    </p>
                    {item.inUse ? <InUse>{item.inUse}</InUse> : null}
                    {item.note ? (
                      <p className="mt-2 text-sm leading-relaxed">{item.note}</p>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>

            <h3 className="mt-12 text-sm tracking-[0.16em] text-olive uppercase">
              Instrument Sans
            </h3>
            <div className="mt-6 max-w-measure">
              <p className="text-lg leading-relaxed">
                Regular. Bars, clubs, restaurants and workplaces. Branding,
                furniture and the fitout, taken through to a room people use.
              </p>
              <InUse>Body copy.</InUse>
              <p className="mt-6 text-lg font-medium leading-relaxed">
                Medium. Monocle Designs is a Sydney studio for bars, clubs and
                commercial spaces.
              </p>
              <InUse>Homepage intro, project titles.</InUse>
            </div>

            <h3 className="mt-12 text-sm tracking-[0.16em] text-olive uppercase">
              Sizes
            </h3>
            <ul className="mt-6 divide-y divide-stone border-y border-stone">
              {sizes.map((item) => (
                <li key={item.name} className="py-6">
                  <p className="text-sm tracking-[0.12em] text-olive uppercase">
                    {item.name} · {item.size}px
                  </p>
                  <p className={`mt-3 ${item.className}`}>{item.sample}</p>
                  {item.inUse ? <InUse>{item.inUse}</InUse> : null}
                </li>
              ))}
            </ul>
          </div>
        </details>
      </section>

      <section className="mt-20 border-t border-stone pt-10">
        <h2 className="font-display text-2xl font-extrabold uppercase tracking-tight text-umber">
          Colour
        </h2>
        <ul className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {colours.map((colour) => (
            <li key={colour.name}>
              <div className={`${colour.token} h-24 border border-stone`} />
              <p className="mt-3 font-medium">{colour.name}</p>
              <p className="text-sm tracking-[0.12em] text-olive uppercase">
                {colour.hex} · {colour.token}
              </p>
              <p className="mt-1 text-sm leading-relaxed">{colour.note}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-measure text-sm leading-relaxed">
          Ink stays on sentences. Olive stays on labels, rules and bands.
          Umber is for large type. Khaki is for fields. One flat colour field
          per page when a band is used. No bright green, no blue.
        </p>
      </section>

      <section className="mt-20 border-t border-stone pt-10">
        <h2 className="font-display text-2xl font-extrabold uppercase tracking-tight text-umber">
          Spacing
        </h2>
        <p className="mt-4 max-w-measure text-lg leading-relaxed">
          One step works across, down, and as padding. The same number is{" "}
          <span className="font-mono text-base">gap-6</span>,{" "}
          <span className="font-mono text-base">p-6</span>, and{" "}
          <span className="font-mono text-base">mt-6</span>.
        </p>
        <ul className="mt-10 space-y-12">
          {usedSpacing.map((step) => (
            <li key={step.label}>
              <p className="text-sm tracking-[0.16em] text-olive uppercase">
                {step.label}
              </p>
              <p className="mt-2 font-mono text-xs leading-relaxed">
                {step.step} · {step.px}px · {step.gap}
              </p>
              <p className="mt-1 text-sm text-olive">{step.note}</p>
              <SpacingPair gap={step.gap} mark={step.gap} />
            </li>
          ))}
        </ul>
        <details className="mt-10 border border-stone">
          <summary className="cursor-pointer px-5 py-4 text-sm tracking-[0.14em] uppercase">
            Other spacing
          </summary>
          <ul className="space-y-10 border-t border-stone px-5 py-6">
            {otherSpacing.map((step) => (
              <li key={step.step}>
                <p className="font-mono text-xs leading-relaxed">
                  {step.step} · {step.px}px · {step.gap}
                </p>
                <p className="mt-1 text-sm text-olive">{step.note}</p>
                <SpacingPair gap={step.gap} mark={step.gap} />
              </li>
            ))}
          </ul>
        </details>
        <dl className="mt-8 max-w-measure space-y-3 text-sm">
          <div className="flex justify-between gap-6 border-b border-stone pb-3">
            <dt>Content column</dt>
            <dd>1200px · max-w-content</dd>
          </div>
          <div className="flex justify-between gap-6 border-b border-stone pb-3">
            <dt>Text measure</dt>
            <dd>680px · max-w-measure</dd>
          </div>
          <div className="flex justify-between gap-6 border-b border-stone pb-3">
            <dt>Grid</dt>
            <dd>12 columns, 24px gutters</dd>
          </div>
        </dl>
      </section>

      <section className="mt-20 border-t border-stone pt-10">
        <h2 className="font-display text-2xl font-extrabold uppercase tracking-tight text-umber">
          Corners and shadow
        </h2>
        <div className="mt-8 flex flex-wrap gap-10">
          <figure>
            <div className="size-28 border border-olive bg-stone" />
            <figcaption className="mt-3 text-sm">
              Square. Radius is 0.
              <InUse>Every corner on the site.</InUse>
            </figcaption>
          </figure>
          <figure>
            <div className="size-28 rounded-[12px] border border-dashed border-khaki bg-stone" />
            <figcaption className="mt-3 max-w-56 text-sm">
              A 12px radius. Looked at, not used. The radius token is 0, so
              component styles stay square too.
            </figcaption>
          </figure>
        </div>
        <p className="mt-8 max-w-measure text-sm leading-relaxed">
          No drop shadows, and no stacked or offset frames. A 1px rule is the
          only edge.
        </p>
        <div className="mt-6 h-px w-full max-w-measure bg-olive" />
      </section>

      <section className="mt-20 border-t border-stone pt-10">
        <h2 className="font-display text-2xl font-extrabold uppercase tracking-tight text-umber">
          Motion
        </h2>
        <ul className="mt-6 max-w-measure space-y-4 text-lg leading-relaxed">
          <li>Fade in on arrival, about half a second.</li>
          <li>A hover that expands inside a fixed crop, about a quarter second.</li>
          <li>A rule that draws on. A label that moves from ink to olive.</li>
        </ul>
        <p className="mt-4 max-w-measure text-sm leading-relaxed">
          Nothing plays on its own. No carousel, no parallax. If someone asks
          the system for less motion, these stay still.
        </p>
      </section>

      <section className="mt-20 border-t border-stone pt-10">
        <h2 className="font-display text-2xl font-extrabold uppercase tracking-tight text-umber">
          Wordmark
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <figure className="border border-stone bg-paper p-6">
            <img
              src="/brand/monocle-wordmark-light.png"
              alt="Olive wordmark with an umber ring"
              className="h-10 w-auto"
            />
            <figcaption className="mt-4 text-sm">
              Light ground. Olive letters, umber ring.
              <InUse>The nav.</InUse>
            </figcaption>
          </figure>
          <figure className="bg-olive p-6">
            <img
              src="/brand/monocle-wordmark-dark.png"
              alt="Paper wordmark with a khaki ring"
              className="h-10 w-auto"
            />
            <figcaption className="mt-4 text-sm text-paper">
              Dark ground. Paper letters, khaki ring.
            </figcaption>
          </figure>
          <figure className="bg-stone p-6">
            <img
              src="/brand/monocle-wordmark-mono.png"
              alt="Ink wordmark"
              className="h-10 w-auto"
            />
            <figcaption className="mt-4 text-sm">Mono, all ink.</figcaption>
          </figure>
        </div>
      </section>

      <section className="mt-20 border-t border-stone pt-10">
        <h2 className="font-display text-2xl font-extrabold uppercase tracking-tight text-umber">
          Components
        </h2>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Button>Send enquiry</Button>
          <Button variant="outline">See the process</Button>
          <Button variant="link">A text link</Button>
        </div>
        <div className="mt-10 flex gap-8 border-b border-stone">
          <span className="relative pb-4 text-sm tracking-[0.14em] uppercase">
            All
            <span className="absolute inset-x-0 bottom-0 h-px bg-olive" />
          </span>
          <span className="pb-4 text-sm tracking-[0.14em] text-olive uppercase">
            Bar
          </span>
          <span className="pb-4 text-sm tracking-[0.14em] text-olive uppercase">
            Club
          </span>
        </div>
        <div className="mt-10 max-w-sm">
          <div className="aspect-[4/3] bg-stone" />
          <p className="mt-3 text-xs tracking-[0.16em] text-olive uppercase">
            Club
          </p>
          <p className="mt-1 text-lg font-medium tracking-tight">Beach Club</p>
        </div>
      </section>
    </div>
  )
}
