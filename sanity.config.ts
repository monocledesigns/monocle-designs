"use client"

import { HomeIcon } from "@sanity/icons/Home"
import { ProjectsIcon } from "@sanity/icons/Projects"
import { TagIcon } from "@sanity/icons/Tag"
import { orderableDocumentListDeskItem } from "@sanity/orderable-document-list"
import { visionTool } from "@sanity/vision"
import { defineConfig } from "sanity"
import { structureTool } from "sanity/structure"

import { apiVersion, dataset, projectId } from "./sanity/env"
import { schemaTypes } from "./sanity/schemaTypes"

export default defineConfig({
  name: "monocle-designs",
  title: "Monocle Designs",
  projectId,
  dataset,
  basePath: "/studio",
  plugins: [
    structureTool({
      structure: (S, context) =>
        S.list()
          .title("Content")
          .items([
            S.listItem()
              .title("Homepage")
              .icon(HomeIcon)
              .child(
                S.document()
                  .schemaType("homepage")
                  .documentId("homepage")
                  .title("Homepage")
              ),
            orderableDocumentListDeskItem({
              type: "project",
              title: "Projects",
              icon: ProjectsIcon,
              S,
              context,
            }),
            orderableDocumentListDeskItem({
              type: "category",
              title: "Categories",
              icon: TagIcon,
              S,
              context,
            }),
          ]),
    }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
  schema: {
    types: schemaTypes,
  },
})
