import { ProjectsIcon } from "@sanity/icons/Projects"
import { defineArrayMember, defineField, defineType } from "sanity"

function imageAlt() {
  return defineField({
    name: "alt",
    title: "Alternative text",
    type: "string",
    description: "What is in the photograph.",
    validation: (rule) => rule.required(),
  })
}

export const project = defineType({
  name: "project",
  title: "Project",
  type: "document",
  icon: ProjectsIcon,
  groups: [
    { name: "details", title: "Details", default: true },
    { name: "images", title: "Images" },
    { name: "listing", title: "Listing" },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      group: "details",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      group: "details",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "venueType",
      title: "Venue type",
      type: "string",
      group: "details",
      options: {
        list: [
          { title: "Bar", value: "Bar" },
          { title: "Club", value: "Club" },
          { title: "Restaurant", value: "Restaurant" },
          { title: "Workplace", value: "Workplace" },
        ],
        layout: "radio",
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "location",
      title: "Location",
      type: "string",
      group: "details",
      description: "Suburb or city, as it should read on the site.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "year",
      title: "Year",
      type: "string",
      group: "details",
      description: "A single year, or a range such as 2024–25.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "summary",
      title: "Summary",
      type: "text",
      group: "details",
      rows: 4,
      description: "A short note for the project page. One paragraph.",
    }),
    defineField({
      name: "hero",
      title: "Hero",
      type: "image",
      group: "images",
      description:
        "Cover photograph. Used on the homepage, the work grid, and the top of the project page.",
      options: { hotspot: true },
      fields: [imageAlt()],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "images",
      title: "Supporting images",
      type: "array",
      group: "images",
      description: "The rest of the project, in the order they should appear.",
      of: [
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [imageAlt()],
        }),
      ],
    }),
    defineField({
      name: "featured",
      title: "Featured on the homepage",
      type: "boolean",
      group: "listing",
      description:
        "The four featured projects with the lowest sort order appear on the homepage.",
      initialValue: false,
    }),
    defineField({
      name: "order",
      title: "Sort order",
      type: "number",
      group: "listing",
      description: "Lower numbers appear first on the work page.",
      validation: (rule) => rule.required().integer().min(1),
    }),
  ],
  orderings: [
    {
      title: "Sort order",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      venueType: "venueType",
      location: "location",
      media: "hero",
    },
    prepare({ title, venueType, location, media }) {
      return {
        title,
        subtitle: [venueType, location].filter(Boolean).join(" · "),
        media,
      }
    },
  },
})
