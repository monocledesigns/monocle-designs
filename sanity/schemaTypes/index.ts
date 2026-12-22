import type { SchemaTypeDefinition } from "sanity"

import { category } from "./category"
import { homepage } from "./homepage"
import { project } from "./project"

export const schemaTypes: SchemaTypeDefinition[] = [homepage, project, category]
