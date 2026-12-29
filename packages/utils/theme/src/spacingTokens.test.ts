import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { describe, expect, it } from 'vitest'

const baseCss = readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'base.css'), 'utf8')

const spacingTokens = [...baseCss.matchAll(/--spacing-sz-(\d+):\s*([^;]+);/g)].map(
  ([, name, value]) => ({
    name: Number(name),
    value: (value ?? '').trim(),
  })
)

// Resolves "0rem" or "calc(<n>rem * var(--spacing-factor))" to its size in px at the default factor.
const toPixels = (value: string) => {
  const match = value.match(/^(?:calc\()?([\d.]+)rem(?:\s*\*\s*var\(--spacing-factor\))?\)?$/)
  if (!match) throw new Error(`Unexpected spacing value: ${value}`)
  return Number(match[1]) * 16
}

describe('spacing sz tokens', () => {
  it('declares the sz scale', () => {
    expect(spacingTokens.length).toBeGreaterThan(0)
    expect(spacingTokens.map(token => token.name)).toContain(608)
  })

  it.each(spacingTokens)(
    '--spacing-sz-$name matches the pixel size in its name',
    ({ name, value }) => {
      expect(toPixels(value)).toBeCloseTo(name, 5)
    }
  )
})
