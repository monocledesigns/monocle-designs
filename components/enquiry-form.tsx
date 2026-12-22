"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"

const stages = ["New fitout", "Refurbishment", "Not sure yet"] as const
const needs = [
  { value: "concept", label: "Concept only" },
  { value: "full", label: "Full project, through procurement and the build" },
] as const

const fieldClass =
  "w-full border-0 border-b border-foreground/25 bg-transparent py-2 text-sm outline-none focus:border-foreground"

export function EnquiryForm({ categories }: { categories: string[] }) {
  const venueTypes = [...categories, "Other"]
  const [sent, setSent] = useState(false)

  if (sent) {
    return (
      <p className="max-w-md text-base leading-relaxed">
        Thanks. We’ll come back to you about the venue.
      </p>
    )
  }

  return (
    <form
      className="grid max-w-3xl gap-8"
      onSubmit={(event) => {
        event.preventDefault()
        setSent(true)
      }}
    >
      <div className="grid gap-8 sm:grid-cols-2">
        <label className="grid gap-2 text-sm">
          Name
          <input name="name" required autoComplete="name" className={fieldClass} />
        </label>
        <label className="grid gap-2 text-sm">
          Phone
          <input
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            className={fieldClass}
          />
        </label>
        <label className="grid gap-2 text-sm sm:col-span-2">
          Email
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            className={fieldClass}
          />
        </label>
        <label className="grid gap-2 text-sm sm:col-span-2">
          Venue or site address
          <input name="address" required className={fieldClass} />
        </label>
      </div>

      <fieldset className="grid gap-3">
        <legend className="text-sm">Venue type</legend>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {venueTypes.map((type) => (
            <label key={type} className="flex items-center gap-2 text-sm">
              <input type="radio" name="venueType" value={type} required />
              {type}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="grid gap-3">
        <legend className="text-sm">Stage</legend>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {stages.map((stage) => (
            <label key={stage} className="flex items-center gap-2 text-sm">
              <input type="radio" name="stage" value={stage} required />
              {stage}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="grid gap-3">
        <legend className="text-sm">What do you need?</legend>
        <div className="grid gap-2">
          {needs.map((need) => (
            <label key={need.value} className="flex items-center gap-2 text-sm">
              <input type="radio" name="need" value={need.value} required />
              {need.label}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="grid gap-2 text-sm">
        What does the venue have to do?
        <textarea name="note" required rows={4} className={fieldClass} />
      </label>

      <Button type="submit" className="w-fit">
        Send enquiry
      </Button>
    </form>
  )
}
