import test from 'node:test'
import assert from 'node:assert/strict'
import { applyMapStyle } from '../app/utils/map-style.js'
import { revealImage } from '../app/utils/reveal-image.js'

test('Alleen de detailkaart toont straatnamen en geen kaart toont extra pictogrammen', () => {
    const text = { 'text-field': '{name}' }
    const layers = [
        { id: 'water', type: 'fill', 'source-layer': 'water' },
        { id: 'town', type: 'symbol', 'source-layer': 'place', layout: text },
        { id: 'road', type: 'symbol', 'source-layer': 'transportation_name', layout: text },
        { id: 'shield', type: 'symbol', 'source-layer': 'transportation_name', layout: { 'icon-image': 'shield' } },
    ]
    function render(labels) {
        let result
        applyMapStyle({
            setStyle(_, options) {
                result = options.transformStyle(null, { layers }).layers
            },
        }, labels)
        return result.map(layer => layer.id)
    }

    assert.deepEqual(render(), ['water'])
    assert.deepEqual(render('places'), ['water', 'town'])
    assert.deepEqual(render('streets'), ['water', 'town', 'road'])
})

test('Een afbeelding verschijnt pas na decoderen, ook als het bestand al geladen is', async () => {
    const { promise, resolve } = Promise.withResolvers()
    const image = { dataset: {}, complete: true, decode: () => promise }
    const reveal = revealImage(image)
    assert.equal(image.dataset.ready, undefined)
    resolve()
    await reveal
    assert.equal(image.dataset.ready, '')
})

test('Bij een laadfout blijft de alternatieve tekst zichtbaar en vervalt decoratie', async () => {
    const image = { dataset: {}, naturalWidth: 0, alt: '', decode: () => Promise.reject(new Error()) }
    await revealImage(image)
    assert.equal(image.dataset.ready, undefined)
    image.alt = 'Fix or Switch'
    await revealImage(image)
    assert.equal(image.dataset.ready, '')
})
