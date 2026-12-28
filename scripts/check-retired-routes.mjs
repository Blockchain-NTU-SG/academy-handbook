import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const dist = 'docs/.vuepress/dist'
const legacyRoot = 'foundation/proof-of-work'
const routes = [
  ...['index', 'week-5-define', 'week-6-build', 'week-7-review', 'week-8-ship']
    .map(name => join(legacyRoot, name + '.html')),
  ...['data', 'developer', 'research', 'product-ecosystem']
    .map(name => join('tracks', name, 'index.html')),
]

const catalogue = readFileSync(join(dist, 'llms.txt'), 'utf8')
const fullCatalogue = readFileSync(join(dist, 'llms-full.txt'), 'utf8')
const assetRoot = join(dist, 'assets')
const indexFiles = readdirSync(assetRoot).filter(name => /^searchBox-.+\.js$/.test(name))
if (indexFiles.length === 0) throw new Error('Could not find the generated local search index.')
const search = indexFiles.map(name => readFileSync(join(assetRoot, name), 'utf8')).join('\n')

for (const route of routes) {
  const page = readFileSync(join(dist, route), 'utf8')
  if (!/<meta\b[^>]*name="robots"[^>]*content="noindex"/.test(page)) {
    throw new Error(`Missing noindex on ${route}`)
  }
  const path = route.replace(/(?:index)?\.html$/, '')
  const target = path.endsWith('/') ? `/${path}` : `/${path}.`
  const isIndexed = [catalogue, fullCatalogue, search].some(index => index.includes(target))
  if (isIndexed) throw new Error(`Retired route appears in a generated index: ${route}`)
}

console.log(`Verified ${routes.length} compatibility pages and their exclusion from generated indexes.`)
