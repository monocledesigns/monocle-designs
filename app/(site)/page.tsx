import Link from "next/link"

import { HomeBleed } from "@/components/home-bleed"
import { HomeHero } from "@/components/home-hero"
import { HomeMark } from "@/components/home-mark"
import { HomeSplit } from "@/components/home-split"
import { HomeWords } from "@/components/home-words"
import { HeroTone } from "@/components/nav-tone"
import { VariantFrame } from "@/components/variant-switcher"
import { getFeaturedProjects, getProjects } from "@/lib/content"

export const dynamic = "force-dynamic"

function HomeIntro() {
  return (
    <HeroTone>
      <div className="mx-auto max-w-content px-6 pt-16 pb-20 md:px-10 md:pt-24 md:pb-28">
        <h1 className="font-display text-5xl font-semibold uppercase leading-[0.9] tracking-tight md:text-7xl lg:text-8xl">
          A Sydney agency
          <br />
          with an appetite
          <br />
          for hospitality
        </h1>
      </div>
    </HeroTone>
  )
}

function HomeIntroAll() {
  return (
    <HeroTone>
      <div className="mx-auto max-w-content px-6 pt-16 pb-20 md:px-10 md:pt-24 md:pb-28">
        <h1 className="font-display text-5xl font-semibold uppercase leading-[0.9] tracking-tight md:text-7xl lg:text-8xl">
          A Sydney agency
          <br />
          with an appetite
          <br />
          for hospitality
        </h1>
        <p className="mt-8 max-w-measure text-lg leading-relaxed md:mt-10 md:text-xl">
          Monocle Designs is a Sydney studio for bars, clubs and commercial
          spaces. Branding, furniture and the fitout, taken through to a room
          people use.
        </p>
      </div>
    </HeroTone>
  )
}

function HomeStatement() {
  return (
    <section className="bg-umber text-paper">
      <div className="mx-auto max-w-content px-6 pt-16 pb-20 md:px-10 md:pt-24 md:pb-28">
        <h1 className="font-display text-5xl font-semibold uppercase leading-[0.9] tracking-tight md:text-7xl lg:text-8xl">
          A Sydney agency
          <br />
          with an appetite
          <br />
          for hospitality
        </h1>
      </div>
    </section>
  )
}

function HomeClose() {
  return (
    <div className="mx-auto max-w-content px-6 py-16 md:px-10 md:py-20">
      <div className="max-w-measure">
        <p className="text-2xl leading-snug font-medium tracking-tight md:text-3xl">
          Monocle Designs is a Sydney studio for bars, clubs and commercial
          spaces. Branding, furniture and the fitout, taken through to a room
          people use.
        </p>
      </div>
      <div className="mt-20 max-w-measure border-t border-olive pt-8">
        <p className="text-lg leading-relaxed">
          You see the finished room before anyone builds it. Take the concept,
          or keep the studio on through the fitout.
        </p>
        <Link href="/process" className="mt-4 inline-block text-sm text-olive">
          See the process
        </Link>
      </div>
    </div>
  )
}

export default async function HomePage() {
  const [featured, projects] = await Promise.all([
    getFeaturedProjects(),
    getProjects(),
  ])

  return (
    <VariantFrame
      variants={[
        {
          id: "1-olive",
          label: "Var 1, olive",
          content: (
            <>
              <HomeIntro />
              <HomeBleed projects={featured} caption="olive" />
              <HomeClose />
            </>
          ),
        },
        {
          id: "1-scrim",
          label: "Var 1, scrim",
          content: (
            <>
              <HomeIntro />
              <HomeBleed projects={featured} caption="scrim" />
              <HomeClose />
            </>
          ),
        },
        {
          id: "1-all",
          label: "Var 1, all",
          content: (
            <>
              <HomeIntroAll />
              <HomeBleed projects={projects} caption="olive" />
            </>
          ),
        },
        {
          id: "2",
          label: "Var 2",
          content: (
            <>
              <HomeHero projects={featured} />
              <HomeStatement />
              <HomeClose />
            </>
          ),
        },
        {
          id: "3",
          label: "Var 3",
          content: (
            <>
              <HomeWords projects={featured} />
              <HomeClose />
            </>
          ),
        },
        {
          id: "3-all",
          label: "Var 3, all",
          content: (
            <>
              <HomeWords projects={projects} peek actions="enquire" />
              <HomeBleed projects={projects} caption="paper" />
            </>
          ),
        },
        {
          id: "4",
          label: "Var 4",
          content: (
            <>
              <HomeSplit projects={featured} />
              <HomeClose />
            </>
          ),
        },
        {
          id: "5",
          label: "Var 5",
          content: (
            <>
              <HomeMark projects={featured} />
              <HomeClose />
            </>
          ),
        },
      ]}
    />
  )
}
