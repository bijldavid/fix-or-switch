import test from 'node:test'
import assert from 'node:assert/strict'
import { extraSuggestions, matchingSuggestions, models, problems } from '../app/data/situation-suggestions.js'
import { modelSuggestions } from '../app/data/product-models.js'
import { items } from '../app/data/search-items.js'

test('De merksuggesties volgen het gekozen product en werken voor de hele catalogus', () => {
    assert.deepEqual(modelSuggestions('Boormachine'), models)
    assert.ok(modelSuggestions('Laptop').includes('Apple MacBook Air'))
    assert.ok(!modelSuggestions('Laptop').includes('Makita'))
    for (const { term } of items) assert.ok(modelSuggestions(term).length > 0)
})

test('Suggesties filteren op delen van een merk, model of klacht, ongeacht hoofdletters en woordvolgorde', () => {
    assert.deepEqual(matchingSuggestions(models, '   '), models)
    assert.deepEqual(matchingSuggestions(models, '  DRILL   bos '), ['Bosch EasyDrill 18V-40'])
    assert.deepEqual(matchingSuggestions(problems, 'accu laadt'), ['De accu laadt niet op'])
    assert.deepEqual(matchingSuggestions(problems, 'boorkop'), ['De boorkop zit vast'])
})

test('Een gekozen antwoord en vrije tekst worden niet opnieuw voorgesteld', () => {
    assert.deepEqual(matchingSuggestions(models, 'makita'), [])
    assert.deepEqual(matchingSuggestions(problems, 'De accu laadt niet op'), [])
    assert.deepEqual(matchingSuggestions(problems, 'De koffer is beschadigd'), [])
})

test('Overig toont algemene suggesties en voorbeelden die bij de situatie passen', () => {
    const common = extraSuggestions('')
    assert.ok(common.length > 0)
    for (const [situation, keyword] of [['optie0', 'garantie'], ['optie1', 'vermogen'], ['optie2', 'plank']]) {
        const options = extraSuggestions(situation)
        assert.ok(options.some(text => text.includes(keyword)))
        assert.ok(common.every(text => options.includes(text)))
    }
    assert.ok(!extraSuggestions('optie2').some(text => text.includes('garantie')))
})
