import { describe, expect, it } from 'vitest'
import { PASANGAN_QUESTIONS, STARTER_QUESTIONS } from '../data/aksara'
import { PHASE2_QUESTIONS } from '../data/phase2'
import viteConfig from '../../vite.config.ts?raw'

const sources = import.meta.glob('../{data,engine,state}/**/*.{ts,tsx}', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

describe('design spec', () => {
  it('keeps the locked question counts', () => {
    expect(STARTER_QUESTIONS).toHaveLength(20)
    expect(PASANGAN_QUESTIONS).toHaveLength(20)
    expect(PHASE2_QUESTIONS).toHaveLength(15)
    for (const menu of ['practice.base', 'practice.sandangan', 'practice.pasangan']) {
      expect(PHASE2_QUESTIONS.filter((q) => q.menuKey === menu)).toHaveLength(5)
    }
  })

  it('keeps data, engine and state free of UI imports', () => {
    expect(Object.keys(sources).length).toBeGreaterThan(0)
    for (const [file, text] of Object.entries(sources)) {
      expect(text, file).not.toMatch(/from\s+['"][^'"]*\/ui\//)
    }
  })

  it('locks the PWA to portrait', () => {
    expect(viteConfig).toMatch(/orientation:\s*'portrait'/)
  })
})
