import fs from "node:fs"
import path from "node:path"

const extensions = new Set([".jpg", ".jpeg", ".png", ".webp"])

export type ProjectPhoto = {
  src: string
  width: number
  height: number
}

function safeSlug(slug: string) {
  return /^[a-z0-9-]+$/.test(slug) ? slug : null
}

function projectDir(slug: string) {
  const safe = safeSlug(slug)
  if (!safe) return null
  return path.join(process.cwd(), "public", "projects", safe)
}

function projectFile(slug: string, filename: string) {
  const safe = safeSlug(slug)
  if (!safe || !/^[\w.-]+$/.test(filename)) return null
  return path.join(process.cwd(), "public", "projects", safe, filename)
}

function sizeOf(file: string) {
  const buffer = fs.readFileSync(file)
  const kind = path.extname(file).toLowerCase()
  if (kind === ".png") return pngSize(buffer)
  if (kind === ".webp") return webpSize(buffer)
  return jpegSize(buffer)
}

function pngSize(buffer: Buffer) {
  if (buffer.toString("ascii", 1, 4) !== "PNG") return null
  return {
    width: buffer.readUInt32BE(16),
    height: buffer.readUInt32BE(20),
  }
}

function jpegSize(buffer: Buffer) {
  if (buffer[0] !== 0xff || buffer[1] !== 0xd8) return null
  let offset = 2
  while (offset + 9 < buffer.length) {
    if (buffer[offset] !== 0xff) return null
    const marker = buffer[offset + 1]
    if (marker === 0xd8 || marker === 0xd9) {
      offset += 2
      continue
    }
    const length = buffer.readUInt16BE(offset + 2)
    const isFrame =
      marker >= 0xc0 &&
      marker <= 0xcf &&
      marker !== 0xc4 &&
      marker !== 0xc8 &&
      marker !== 0xcc
    if (isFrame) {
      return {
        height: buffer.readUInt16BE(offset + 5),
        width: buffer.readUInt16BE(offset + 7),
      }
    }
    offset += 2 + length
  }
  return null
}

function webpSize(buffer: Buffer) {
  if (
    buffer.toString("ascii", 0, 4) !== "RIFF" ||
    buffer.toString("ascii", 8, 12) !== "WEBP"
  ) {
    return null
  }
  const format = buffer.toString("ascii", 12, 16)
  if (format === "VP8X") {
    return {
      width: 1 + buffer.readUIntLE(24, 3),
      height: 1 + buffer.readUIntLE(27, 3),
    }
  }
  if (format === "VP8 ") {
    return {
      width: buffer.readUInt16LE(26) & 0x3fff,
      height: buffer.readUInt16LE(28) & 0x3fff,
    }
  }
  if (format === "VP8L") {
    const bits = buffer.readUInt32LE(21)
    return {
      width: (bits & 0x3fff) + 1,
      height: ((bits >> 14) & 0x3fff) + 1,
    }
  }
  return null
}

function photo(slug: string, filename: string): ProjectPhoto | undefined {
  const file = projectFile(slug, filename)
  if (!file || !fs.existsSync(file)) return undefined
  const size = sizeOf(file)
  if (!size || size.width < 1 || size.height < 1) return undefined
  return { src: `/projects/${slug}/${filename}`, ...size }
}

function files(slug: string) {
  const dir = projectDir(slug)
  if (!dir || !fs.existsSync(dir)) return []
  return fs.readdirSync(dir).filter((name) => {
    return extensions.has(path.extname(name).toLowerCase())
  })
}

/** Cover: public/projects/<slug>/hero.jpg, .jpeg, .png, or .webp. */
export function projectHero(slug: string) {
  const match = files(slug).find((name) => name.toLowerCase().startsWith("hero."))
  return match ? photo(slug, match) : undefined
}

/** Supporting images: public/projects/<slug>/01.jpg, 02.jpg, and so on. */
export function projectImages(slug: string) {
  return files(slug)
    .filter((name) => /^\d+\./.test(name))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .flatMap((name) => {
      const image = photo(slug, name)
      return image ? [image] : []
    })
}
