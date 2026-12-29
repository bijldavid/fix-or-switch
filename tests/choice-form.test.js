import test from 'node:test'
import assert from 'node:assert/strict'
import { parsePaidCents } from '../app/utils/choice-form.js'

test('Een leeg bedrag blijft onbekend en gratis wordt als nul cent opgeslagen', () => {
    for (const value of ['', '  ']) assert.equal(parsePaidCents(value), null)
    for (const value of ['0', '0,00', '0.0']) assert.equal(parsePaidCents(value), 0)
    assert.equal(parsePaidCents('12'), 1200)
    assert.equal(parsePaidCents(' 12,5 '), 1250)
    assert.equal(parsePaidCents('12.05'), 1205)
})

test('Een ongeldige uitgave wordt niet als een leeg of afgerond bedrag behandeld', () => {
    for (const value of ['-1', '12,345', '12.', 'abc', '1e3', '9999999999999999']) {
        assert.ok(Number.isNaN(parsePaidCents(value)))
    }
})
