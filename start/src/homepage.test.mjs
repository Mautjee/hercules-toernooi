import assert from 'node:assert/strict'
import test from 'node:test'

const origin = 'http://127.0.0.1:3000'

test('shared comparison links go directly home without preview state', async () => {
  for (const path of ['/designs', '/designs/', '/designs/index.html']) {
    for (const query of ['', '?variant=A', '?variant=B', '?variant=C']) {
      const response = await fetch(origin + path + query, { redirect: 'manual' })
      assert.ok([301, 302, 307, 308].includes(response.status), `${path}${query}: ${response.status}`)
      assert.equal(response.headers.get('location'), '/')
    }
  }
})

test('the streamed homepage keeps arrival details and respects closure', async () => {
  for (const path of ['/', '/?closed=true']) {
    const response = await fetch(origin + path)
    assert.equal(response.status, 200)
    const html = await response.text()
    assert.match(html, /Prototype · fictieve gegevens/)
    assert.match(html, /wedstrijdschema, de consumptiemuntjes en de spelregels/)
    assert.equal(html.includes('href="/inschrijven"'), path === '/')
    assert.equal(html.includes('Inschrijving gesloten'), path !== '/')
  }
})
