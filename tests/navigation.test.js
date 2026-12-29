import test from 'node:test'
import assert from 'node:assert/strict'
import { demoTabPath, isEmptyDemo } from '../app/utils/navigation.js'

test('Alleen Home en Sessies nemen de lege demo over, zonder andere parameters', () => {
    const route = { query: { empty: '1', locatie: 'toolfix-amsterdam' } }
    assert.ok(isEmptyDemo(route))
    assert.equal(demoTabPath(route, '/home'), '/home?empty=1')
    assert.equal(demoTabPath(route, '/sessies'), '/sessies?empty=1')
    assert.equal(demoTabPath(route, '/impact'), '/impact')
})

test('De gewone demo behoudt de oorspronkelijke routes', () => {
    for (const query of [{}, { empty: '0' }, { empty: null }]) {
        assert.equal(isEmptyDemo({ query }), false)
        assert.equal(demoTabPath({ query }, '/home'), '/home')
        assert.equal(demoTabPath({ query }, '/sessies'), '/sessies')
    }
})
