import test from 'node:test'
import assert from 'node:assert/strict'
import { formatEstimatedCO2, formatEstimatedEuros, formatDifference, formatEuros, impactOptions, shortPrice, summarizeImpact } from '../app/data/impact.js'
import { modelPrice } from '../app/data/product-models.js'
import { items } from '../app/data/search-items.js'

const loan = { term: 'Boormachine', outcome: 'lenen-huren', paidCents: 0 }
const repair = { term: 'Boormachine', outcome: 'laten-repareren', paidCents: 0 }

test('De europrijs toont nul en centen, maar laat een ontbrekend bedrag leeg', () => {
    assert.equal(formatEuros(null), '')
    assert.match(formatEuros(0), /^€\s0,00$/)
    assert.match(formatEuros(1295), /^€\s12,95$/)
    assert.equal(shortPrice(null), '')
    assert.match(shortPrice(5000), /^€\s50$/)
    assert.match(shortPrice(1250), /^€\s12,50$/)
})

test('Geschatte verschillen worden afgerond zonder kleine bedragen als nul te tonen', () => {
    assert.equal(formatEstimatedCO2(156.9), '157 kg CO₂e')
    assert.equal(formatEstimatedCO2(0.6), '0,6 kg CO₂e')
    assert.equal(formatEstimatedEuros(null), '')
    assert.match(formatEstimatedEuros(45), /^< €\s1$/)
    assert.match(formatDifference(1295), /^\+€\s13$/)
    assert.match(formatDifference(-1295), /^−€\s13$/)
    assert.match(formatDifference(-25), /^< €\s1 nadeel$/)
    assert.match(formatDifference(0), /^€\s0$/)
})

test('De legenda telt alle keuzes en de vergelijking met nieuw vereist geen aankoopintentie', () => {
    const empty = summarizeImpact([])
    assert.deepEqual(Object.values(empty.counts), [0, 0, 0, 0, 0, 0])
    assert.equal(empty.access.count, 0)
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
    assert.deepEqual(money, { count: 1, spentCents: 0, newCents: 7500, savedCents: 7500 })
})

test('Een bekend merk of model verfijnt de prijs alleen bij het passende product', () => {
    assert.equal(modelPrice('Boormachine', 'EasyDrill'), 109)
    assert.equal(modelPrice('Laptop', 'IdeaPad'), 599)
    assert.equal(modelPrice('Lego', 'LEGO Technic'), 69)
    assert.equal(modelPrice('Lego', 'LEGO'), undefined)
    const choices = [
        { ...repair, brand: 'Bosch EasyDrill' },
        { ...repair, brand: '  bosch easydrill 18V-40 ' },
        { ...repair, brand: 'Makita', paidCents: 6000 },
        { ...repair, brand: 'Anders' },
        { ...repair, term: 'Laptop', brand: 'Makita' },
        { ...repair, term: 'Laptop', brand: 'Lenovo' },
    ]
    const { entries, money } = summarizeImpact(choices)
    assert.deepEqual(entries.map(entry => entry.money.newCents), [10900, 10900, 12900, 7500, 85000, 59900])
    assert.equal(entries[2].money.savedCents, 6900)
    assert.equal(money.savedCents, 181100)
    assert.equal(entries[1].environment.kg, entries[3].environment.kg)
})

test('Gratis lenen, een onbekend bedrag en een betaalde huur blijven te onderscheiden', () => {
    const missing = { ...loan, paidCents: null, brand: 'Bosch EasyDrill' }
    const rental = { ...loan, term: 'Camera', paidCents: 4995 }
    assert.deepEqual(summarizeImpact([missing]).access, { count: 1, paidCount: 0, spentCents: null, newCents: 10900 })
    assert.deepEqual(summarizeImpact([loan]).access, { count: 1, paidCount: 1, spentCents: 0, newCents: 7500 })
    const { access, money, entries } = summarizeImpact([missing, loan, rental])
    assert.deepEqual(money, { count: 0, spentCents: 0, newCents: 0, savedCents: 0 })
    assert.deepEqual(access, { count: 3, paidCount: 2, spentCents: 4995, newCents: 62400 })
    assert.deepEqual(entries.map(entry => entry.access), [
        { newCents: 10900, spentCents: null },
        { newCents: 7500, spentCents: 0 },
        { newCents: 44000, spentCents: 4995 },
    ])
    assert.ok(entries.every(entry => !entry.money))
})

test('Bij een onbekende nieuwprijs blijven de kosten bekend en de totale nieuwprijs onbekend', () => {
    const unknown = { ...loan, term: 'Onbekend', paidCents: 1550 }
    const { access, entries } = summarizeImpact([unknown, loan])
    assert.deepEqual(entries[0].access, { spentCents: 1550, newCents: null })
    assert.deepEqual(access, { count: 2, paidCount: 2, spentCents: 1550, newCents: null })
})

test('Lenen en huren blijven buiten de besparing en beide balken, ook na een wijziging', () => {
    const purchases = [
        { term: 'Boormachine', outcome: 'laten-repareren', paidCents: 7000 },
        { term: 'Waterkoker', outcome: 'zelf-repareren', paidCents: 3100 },
        { term: 'Hamer', outcome: 'tweedehands', paidCents: 1350 },
    ]
    const rental = { term: 'Fiets', outcome: 'lenen-huren', paidCents: 5000, session: { flow: 'nieuw' } }
    const { money, access } = summarizeImpact([rental, ...purchases])
    assert.deepEqual(money, { count: 3, spentCents: 11450, newCents: 12500, savedCents: 1050 })
    assert.deepEqual(access, { count: 1, paidCount: 1, spentCents: 5000, newCents: 55000 })
    assert.deepEqual(summarizeImpact(purchases).money, money)
    const edited = summarizeImpact([{ ...rental, outcome: 'tweedehands' }, ...purchases])
    assert.equal(edited.access.count, 0)
    assert.equal(edited.money.savedCents, 51050)
})

test('Een duurdere keuze geeft een negatief verschil en herberekenen laat oude waarden weg', () => {
    const expensive = { ...repair, paidCents: 7925 }
    const updated = summarizeImpact([expensive])
    assert.equal(updated.money.savedCents, -425)
    assert.equal(updated.environment.kg, 16.8)
    assert.equal(summarizeImpact([]).money.savedCents, 0)
    assert.equal(summarizeImpact([{ ...expensive, term: 'Laptop' }]).money.savedCents, 77075)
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
    const { entries, money, environment, access } = summarizeImpact(choices)
    assert.deepEqual(entries.map(entry => entry.choice), choices)
    assert.deepEqual(entries[0].environment, { newKg: 24, percent: 90, kg: 21.6 })
    assert.deepEqual(access, { count: 3, paidCount: 2, spentCents: 7500, newCents: 22500 })
    assert.equal(entries[2].environment.kg, 21.6)
    assert.equal(entries[3].environment, undefined)
    assert.equal(entries[3].money, undefined)
    assert.equal(entries[4].environment, undefined)
    assert.equal(entries[4].money, undefined)
    assert.equal(entries[5].money.savedCents, -425)
    assert.deepEqual(money, { count: 1, spentCents: 7925, newCents: 7500, savedCents: -425 })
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
        { ...repair, paidCents: null },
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
        const total = id === 'lenen-huren' ? summary.access : summary.money
        assert.ok(total.newCents > 0)
    }
    const unknown = summarizeImpact([{ ...loan, term: 'Onbekend' }])
    assert.equal(unknown.environment.count, 0)
    assert.equal(unknown.money.count, 0)
})
