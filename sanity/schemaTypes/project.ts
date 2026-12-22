import { ProjectsIcon } from "@sanity/icons/Projects"
import {
  orderRankField,
  orderRankOrdering,
} from "@sanity/orderable-document-list"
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
    orderRankField({ type: "project" }),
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
      name: "category",
      title: "Category",
      type: "reference",
      group: "details",
      to: [{ type: "category" }],
      description:
        "Shown on the project and as a chip on the work page. Create a new category from this field if it is not in the list.",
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
      name: "coverAlt",
      title: "Cover description (alt text)",
      type: "string",
      group: "images",
      description:
        "What is in the cover photograph. One description covers both crops.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "hero",
      title: "Hero",
      type: "image",
      group: "images",
      description:
        "Landscape crop of the cover, 4:3. Export at 2400 × 1800. Used on the work grid and the top of the project page. The homepage crops from this photograph. Drag the hotspot onto the part that must stay in frame.",
      options: { hotspot: true },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "vertical",
      title: "Vertical crop",
      type: "image",
      group: "images",
      description:
        "Optional taller crop of the same photograph, 9:16, for a fullscreen image on a phone. Export at 1440 × 2560. Not shown on the site yet. Drag the hotspot onto the part that must stay in frame.",
      options: { hotspot: true },
    }),
    defineField({
      name: "images",
      title: "Supporting images",
      type: "array",
      group: "images",
      description:
        "The rest of the project, in the order they should appear on the project page. Any shape. Export at least 2400px on the longest side. Each image has its own description.",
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
        "Used only if the Homepage list is empty. The homepage order itself is set on the Homepage document, separate from this list.",
      initialValue: false,
    }),
  ],
  orderings: [orderRankOrdering],
  preview: {
    select: {
      title: "title",
      category: "category.title",
      location: "location",
      media: "hero",
    },
    prepare({ title, category, location, media }) {
      return {
        title,
        subtitle: [category, location].filter(Boolean).join(" · "),
        media,
      }
    },
  },
})
