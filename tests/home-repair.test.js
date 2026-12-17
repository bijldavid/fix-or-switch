import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { filterHomeRepairOptions, homeRepairFilters, homeRepairOptions } from '../app/data/home-repair-options.js'

test('Elke hulpbron heeft een unieke sleutel, een externe link en geldige filterwaarden', () => {
    assert.equal(new Set(homeRepairOptions.map(option => option.id)).size, homeRepairOptions.length)
    for (const option of homeRepairOptions) {
        assert.equal(new URL(option.href).protocol, 'https:')
        assert.ok(option.image || option.icon)
        if (option.image) assert.ok(existsSync(new URL(`../public${option.image}`, import.meta.url)), option.image)
        for (const group of homeRepairFilters) {
            assert.ok(group.options.some(({ value }) => value === option[group.id]))
        }
    }
})

test('Type en moeilijkheid werken samen en Alles wist alleen de gekozen filtergroep', () => {
    assert.deepEqual(filterHomeRepairOptions({}), homeRepairOptions)
    const videos = filterHomeRepairOptions({ type: 'Video', difficulty: null })
    const easyVideos = filterHomeRepairOptions({ type: 'Video', difficulty: 'Makkelijk' })
    assert.deepEqual(videos, homeRepairOptions.filter(option => option.type === 'Video'))
    assert.deepEqual(easyVideos, videos.filter(option => option.difficulty === 'Makkelijk'))
    assert.ok(easyVideos.length > 0 && easyVideos.length < videos.length)
    assert.deepEqual(filterHomeRepairOptions({ type: null, difficulty: null }), homeRepairOptions)
})
