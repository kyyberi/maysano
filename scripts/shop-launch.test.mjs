import assert from 'node:assert/strict'
import test from 'node:test'
import { launchState } from './shop-launch.mjs'

const store = 'https://plugins.maysano.com/'
const shop = 'https://maysano.com/shop/'
const home = '<a href="/catalog/">Catalog</a><a href="/plugins/">Plugins</a>'
const index = { schema_version: '1.0', plugins: [{ id: 'example', details_url: store + 'plugins/example/' }] }
function probe(pages) {
  return launchState(async url => new Response(pages[url], { status: url in pages ? 200 : 404 }))
}

test('keeps the invitation while the store is missing, parked, or has an empty catalog', async () => {
  for (const [html, data] of [['', index], [home, {}], [home, { ...index, plugins: [] }]]) {
    assert.deepEqual(await probe({ [store]: html, [store+'api/plugin-index']: JSON.stringify(data) }), { live: false, changed: false })
  }
})
test('activates when both the real store and its catalog are public', async () => {
  assert.deepEqual(await probe({ [store]: home, [store+'api/plugin-index']: JSON.stringify(index) }), { live: true, changed: true })
})
test('keeps the active redirect on later site deploys', async () => {
  assert.deepEqual(await probe({ [shop]: '<meta http-equiv="refresh" content="0;url=https://plugins.maysano.com/">' }), { live: true, changed: false })
})
