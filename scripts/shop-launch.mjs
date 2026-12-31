// GitHub Pages serves static files. Check the store from CI, once per build.
import { appendFile, writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'

const store = 'https://plugins.maysano.com/'
const refreshTag = `<meta http-equiv="refresh" content="0;url=${store}">`

async function read(url, fetcher, json = false) {
  try {
    const response = await fetcher(url, { redirect: 'error', signal: AbortSignal.timeout(8000) })
    if (!response.ok) return null
    return json ? await response.json() : await response.text()
  } catch {
    return null
  }
}

export async function launchState(fetcher = fetch) {
  const entry = await read('https://maysano.com/shop/', fetcher)
  if (entry?.includes(refreshTag)) return { live: true, changed: false }

  const [home, index] = await Promise.all([
    read(store, fetcher),
    read(store + 'api/plugin-index', fetcher, true),
  ])
  const live = typeof home === 'string' && home.includes('href="/catalog/"') && home.includes('href="/plugins/"') &&
    index?.schema_version === '1.0' && Array.isArray(index.plugins) &&
    index.plugins.some(plugin => typeof plugin?.id === 'string' &&
      /^[a-z0-9-]+$/.test(plugin.id) && plugin.details_url === store + 'plugins/' + plugin.id + '/')
  return { live: Boolean(live), changed: Boolean(live) }
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (process.argv[2] === 'check') {
    const { live, changed } = await launchState()
    await appendFile(process.env.GITHUB_OUTPUT, `live=${live}\nchanged=${changed}\n`)
  } else if (process.argv[2] === 'redirect') {
    await writeFile(new URL('../dist/shop/index.html', import.meta.url),
      `<!doctype html><html lang="en"><head><meta charset="utf-8">${refreshTag}<title>Maysano Shop</title><link rel="canonical" href="${store}"></head><body><p><a href="${store}">Continue to Maysano Shop</a></p></body></html>\n`)
  } else {
    throw new Error('Expected check or redirect')
  }
}
