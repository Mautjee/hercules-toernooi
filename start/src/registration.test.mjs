import assert from 'node:assert/strict'
import test from 'node:test'
import { teamTotal } from './registration.ts'

test('only whole teams of seven or more get an exact euro total', () => {
  const event = { minimum: 7, price: 25 }
  assert.equal(teamTotal('7', event), 175)
  assert.equal(teamTotal('8', event), 200)
  for (const count of ['6', '', '-8', '7.5', '7,5', '7.0000000000000001', '1e2', 'Infinity', '9007199254740991']) {
    assert.equal(teamTotal(count, event), null, count)
  }
})
