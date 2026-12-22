import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { categories, getIcon, items, searchItems } from '../app/data/search-items.js'

test('Elke zoekcategorie heeft een afbeelding en bevat producten', () => {
    const ids = new Set(categories.map(category => category.id))
    assert.equal(ids.size, categories.length)
    for (const { id } of categories) {
        assert.ok(existsSync(new URL(`../public/images/${id}.webp`, import.meta.url)), id)
        assert.ok(items.some(item => item.category === id), id)
    }
    for (const item of items) {
        assert.ok(ids.has(item.category), item.term)
        assert.ok(getIcon(item), item.term)
    }
})

test('Boor geeft de drie suggesties uit het ontwerp, ook de korte naam blijft vindbaar', () => {
    const matches = searchItems(' Boor ')
    assert.deepEqual(matches.map(item => item.label ?? item.term), ['Boormachine', 'Accuboor', 'Boorhamer'])
    assert.equal(searchItems('Accuboor')[0], searchItems('Accuboormachine')[0])
})

test('Beide boormachines gebruiken de lokale SVG naast de Tabler-iconen', () => {
    const [boormachine, accuboor, boorhamer] = searchItems('boor')
    assert.equal(getIcon(boormachine), 'fos:cordless-drill')
    assert.equal(getIcon(accuboor), getIcon(boormachine))
    assert.ok(existsSync(new URL('../app/assets/icons/cordless-drill.svg', import.meta.url)))
    assert.equal(getIcon(boorhamer), 'tabler:hammer')
    assert.equal(getIcon({ category: 'gereedschap' }), 'tabler:tool')
})
