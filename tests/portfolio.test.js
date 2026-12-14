import test from 'node:test'
import assert from 'node:assert/strict'
import { deliver, saveInbox } from '../src/lib/delivery.js'
import { resolveLink } from '../src/lib/shortlink.js'
import { readTable, tablesFor } from '../src/lib/portfolioQueries.js'
import handler from '../api/send-email.js'

const payload = { name: ' Test ', email: 'test@example.com', subject: 'Project', message: 'Hello world' }
const fail = async () => { throw new Error('offline') }
const email = () => ({ ok: true, simulated: false, id: 'abc' })

test('public insert requires no read permission', async () => {
  const client = { from(table) {
    assert.equal(table, 'messages')
    return { insert(rows) {
      assert.deepEqual(rows, [{ ...payload, name: 'Test', is_read: false }])
      return { error: null }
    } }
  } }
  assert.equal(await saveInbox(client, payload), true)
})

test('offline inbox and database errors reject', async () => {
  await assert.rejects(saveInbox(null, payload))
  const client = { from: () => ({ insert: () => ({ error: new Error('db') }) }) }
  await assert.rejects(saveInbox(client, payload), /db/)
})

test('simulation, missing provider ID and local copies never count as delivery', async () => {
  for (const result of [{ ok: true, simulated: true }, { ok: true, simulated: false }]) {
    assert.equal((await deliver(payload, () => result, () => payload)).accepted, false)
  }
  assert.equal((await deliver(payload, fail, fail)).accepted, false)
})

test('either remote channel can independently confirm delivery', async () => {
  assert.deepEqual(await deliver(payload, email, fail), { accepted: true, sent: true, saved: false })
  assert.deepEqual(await deliver(payload, fail, () => true), { accepted: true, sent: false, saved: true })
})

test('missing email configuration returns a failure', async () => {
  const original = process.env.RESEND_API_KEY
  process.env.RESEND_API_KEY = 're_your_api_key'
  try {
    const res = { status(code) { this.code = code; return this }, json(body) { return body } }
    const response = await handler({ method: 'POST', body: payload }, res)
    assert.equal(res.code, 503)
    assert.ok(response.error)
  } finally {
    if (original === undefined) delete process.env.RESEND_API_KEY
    else process.env.RESEND_API_KEY = original
  }
})

const links = [{ id: 1, slug: 'Work', target_url: 'example.com' }]
test('wait for a completed load even with a cached destination', () => {
  for (const items of [links, []]) assert.equal(resolveLink('work', items, true).state, 'loading')
  assert.deepEqual(resolveLink('work', links, false), { state: 'ready', id: 1, url: 'https://example.com' })
})
test('network failures, disabled links and missing links are distinct', () => {
  assert.equal(resolveLink('work', [], false, true).state, 'error')
  assert.equal(resolveLink('work', [{ ...links[0], is_active: false }], false).state, 'missing')
  assert.equal(resolveLink('unknown', links, false).state, 'missing')
})

test('public data requests exclude messages and shortlinks only fetch settings', () => {
  assert.deepEqual(tablesFor('public'), ['site_settings', 'projects', 'experiences', 'skills'])
  assert.deepEqual(tablesFor('archive'), ['site_settings', 'projects'])
  assert.deepEqual(tablesFor('redirect'), ['site_settings'])
  assert.ok(tablesFor('admin').includes('messages'))
})

test('a table refresh makes one targeted query in the original sort order', () => {
  const calls = []
  const client = {
    from(table) { calls.push(table); return this },
    select() { return this },
    order(column, options) { return [column, options.ascending] },
  }
  assert.deepEqual(readTable(client, 'experiences'), ['order_index', true])
  assert.deepEqual(calls, ['experiences'])
  assert.deepEqual(readTable(client, 'messages'), ['created_at', false])
})
