import test from 'node:test'
import assert from 'node:assert/strict'
import { formatEuros, impactOptions, summarizeImpact } from '../app/data/impact.js'
import { modelPrice } from '../app/data/product-models.js'
import { items } from '../app/data/search-items.js'

const loan = { term: 'Boormachine', outcome: 'lenen-huren', paidCents: 0 }

test('De europrijs toont nul en centen, maar laat een ontbrekend bedrag leeg', () => {
    assert.equal(formatEuros(null), '')
    assert.match(formatEuros(0), /^€\s0,00$/)
    assert.match(formatEuros(1295), /^€\s12,95$/)
})

test('De legenda telt alle keuzes en de vergelijking met nieuw vereist geen aankoopintentie', () => {
    const empty = summarizeImpact([])
    assert.deepEqual(Object.values(empty.counts), [0, 0, 0, 0, 0, 0])
    const choices = [
        loan,
        { ...loan, insteadOfNew: 'unknown' },
        { ...loan, outcome: 'zelf-repareren', insteadOfNew: 'no' },
        { ...loan, outcome: 'nieuw' },
    ]
    const { counts, environment, money } = summarizeImpact(choices)
    assert.deepEqual(counts, {
        'laten-repareren': 0, 'zelf-repareren': 1, 'lenen-huren': 2, tweedehands: 0, nieuw: 1, 'niet-gekocht': 0,
    })
    assert.deepEqual(environment, { count: 3, kg: 62.4, km: 312 })
    assert.deepEqual(money, { count: 3, spentCents: 0, newCents: 22500, savedCents: 22500 })
})

test('Een bekend merk of model verfijnt de prijs alleen bij het passende product', () => {
    assert.equal(modelPrice('Boormachine', 'EasyDrill'), 109)
    assert.equal(modelPrice('Laptop', 'IdeaPad'), 599)
    assert.equal(modelPrice('Lego', 'LEGO Technic'), 69)
    assert.equal(modelPrice('Lego', 'LEGO'), undefined)
    const choices = [
        { ...loan, brand: 'Bosch EasyDrill' },
        { ...loan, brand: '  bosch easydrill 18V-40 ' },
        { ...loan, brand: 'Makita', paidCents: 6000 },
        { ...loan, brand: 'Anders' },
        { ...loan, term: 'Laptop', brand: 'Makita' },
        { ...loan, term: 'Laptop', brand: 'Lenovo' },
    ]
    const { entries, money } = summarizeImpact(choices)
    assert.deepEqual(entries.map(entry => entry.money.newCents), [10900, 10900, 12900, 7500, 85000, 59900])
    assert.equal(entries[2].money.savedCents, 6900)
    assert.equal(money.savedCents, 181100)
    assert.equal(entries[1].environment.kg, entries[3].environment.kg)
})

test('Gratis lenen telt financieel mee, een ontbrekende prijs en niet kopen niet', () => {
    const { environment, money } = summarizeImpact([
        loan,
        { ...loan, paidCents: null },
        { ...loan, outcome: 'niet-gekocht', paidCents: null },
    ])
    assert.deepEqual(environment, { count: 2, kg: 43.2, km: 216 })
    assert.deepEqual(money, { count: 1, spentCents: 0, newCents: 7500, savedCents: 7500 })
})

test('Een duurdere keuze geeft een negatief verschil en herberekenen laat oude waarden weg', () => {
    const repair = { ...loan, outcome: 'laten-repareren', paidCents: 7925 }
    const updated = summarizeImpact([repair])
    assert.equal(updated.money.savedCents, -425)
    assert.equal(updated.environment.kg, 16.8)
    assert.equal(summarizeImpact([]).money.savedCents, 0)
    assert.equal(summarizeImpact([{ ...repair, term: 'Laptop' }]).money.savedCents, 77075)
})

test('De uitsplitsing per keuze telt op tot de grafieken, ook voorbij de eerste vijf kaarten', () => {
    const choices = [
        loan,
        { ...loan, paidCents: 7500 },
        { ...loan, paidCents: null },
        { ...loan, outcome: 'niet-gekocht', paidCents: null },
        { ...loan, outcome: 'nieuw' },
        { ...loan, outcome: 'laten-repareren', paidCents: 7925 },
    ]
    const { entries, money, environment } = summarizeImpact(choices)
    assert.deepEqual(entries.map(entry => entry.choice), choices)
    assert.deepEqual(entries[0].environment, { newKg: 24, percent: 90, kg: 21.6 })
    assert.deepEqual(entries[0].money, { newCents: 7500, spentCents: 0, savedCents: 7500 })
    assert.equal(entries[1].money.savedCents, 0)
    assert.equal(entries[2].money, undefined)
    assert.equal(entries[2].environment.kg, 21.6)
    assert.equal(entries[3].environment, undefined)
    assert.equal(entries[3].money, undefined)
    assert.equal(entries[4].environment, undefined)
    assert.equal(entries[4].money, undefined)
    assert.equal(entries[5].money.savedCents, -425)
    assert.deepEqual(money, { count: 3, spentCents: 15425, newCents: 22500, savedCents: 7075 })
    assert.deepEqual(environment, { count: 4, kg: 81.6, km: 408 })
})

test('Niet gekocht telt alleen in de legenda, ook bij een eerder opgeslagen prijs', () => {
    const { counts, environment, money } = summarizeImpact([{ ...loan, outcome: 'niet-gekocht', paidCents: 500 }])
    assert.equal(counts['niet-gekocht'], 1)
    assert.equal(environment.count, 0)
    assert.equal(money.count, 0)
})

test('Een kaart zonder schatting heeft een reden en krijgt geen verzonnen nulwaarde', () => {
    const choices = [
        { ...loan, outcome: 'nieuw' },
        { ...loan, term: 'Onbekend' },
        { ...loan, paidCents: null },
        { ...loan, outcome: 'niet-gekocht', paidCents: null },
    ]
    const { entries } = summarizeImpact(choices)
    assert.equal(entries.length, choices.length)
    for (const entry of entries) {
        assert.ok(entry.reason)
        assert.equal(entry.money, undefined)
        if (entry.choice.paidCents !== null) assert.equal(entry.environment, undefined)
    }
})

test('Alle producten en alternatieven hebben voorbeeldwaarden, een onbekend product niet', () => {
    for (const { id } of impactOptions) {
        if (id === 'nieuw' || id === 'niet-gekocht') continue
        const summary = summarizeImpact(items.map(({ term }) => ({ ...loan, term, outcome: id })))
        assert.equal(summary.environment.count, items.length)
        assert.ok(Number.isFinite(summary.environment.kg) && summary.environment.kg > 0)
        assert.ok(summary.money.newCents > 0)
    }
    const unknown = summarizeImpact([{ ...loan, term: 'Onbekend' }])
    assert.equal(unknown.environment.count, 0)
    assert.equal(unknown.money.count, 0)
})
