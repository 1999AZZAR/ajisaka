import { readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'

const dist = new URL('../dist/', import.meta.url).pathname
const precached = /\.(js|css|html|ico|png|svg|woff2|ttf)$/
const limits = { precache: 1_500_000, woff2: 600_000 }

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    return statSync(path).isDirectory() ? walk(path) : [path]
  })
}

const files = walk(dist)
const sum = (re) => files.filter((f) => re.test(f)).reduce((n, f) => n + statSync(f).size, 0)
const sizes = { precache: sum(precached), woff2: sum(/\.woff2$/) }

let failed = false
for (const [key, limit] of Object.entries(limits)) {
  const ok = sizes[key] <= limit
  console.log(`${ok ? 'ok' : 'over'} ${key}: ${sizes[key]} / ${limit} bytes`)
  failed ||= !ok
}
process.exit(failed ? 1 : 0)
