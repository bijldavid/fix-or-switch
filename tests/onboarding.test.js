import test from 'node:test'
import assert from 'node:assert/strict'
import { hasOnboardingLocation } from '../app/composables/useOnboarding.js'
import { getProfileSection, hasProfileChanges, profileSections, repairOptions } from '../app/data/profile.js'

test('De locatieknop werkt direct en handmatige invoer telt vanaf drie tekens', () => {
    assert.equal(hasOnboardingLocation({ location: 'Amsterdam', manualLocation: '' }), true)
    for (const manualLocation of ['', 'A', 'Am', ' 12 ', '1 2']) {
        assert.equal(hasOnboardingLocation({ location: '', manualLocation }), false)
    }
    for (const manualLocation of ['Ams', '351', '3511 AB']) {
        assert.equal(hasOnboardingLocation({ location: '', manualLocation }), true)
    }
})

test('Het profiel toont ook bij overgeslagen vragen een overzicht met geldige onderdelen', () => {
    const guest = { preferences: [], repair: '', location: '', manualLocation: '' }
    assert.deepEqual(profileSections.map(section => section.id), ['gegevens', 'voorkeuren', 'locatie'])
    for (const section of profileSections) {
        assert.equal(getProfileSection(section.id), section)
        assert.ok(section.summary(guest).trim())
    }
    assert.equal(getProfileSection('onbekend'), undefined)
})

test('De profielkaarten gebruiken de gekozen voorkeuren, reparatietekst en ingevoerde locatie', () => {
    const preferences = ['Duurzaamheid', 'Gemak', 'Kwaliteit']
    const section = getProfileSection('voorkeuren')
    assert.equal(section.summary({ preferences }), 'Duurzaamheid · Gemak · Kwaliteit')
    for (const { value, label } of repairOptions) {
        assert.equal(section.summary({ preferences: [], repair: value }), label)
        assert.equal(section.summary({ preferences: ['Gemak'], repair: value }), 'Gemak · ' + label)
    }
    const location = getProfileSection('locatie')
    assert.equal(location.summary({ manualLocation: '3511 AB', location: '' }), '3511 AB')
    assert.equal(location.summary({ manualLocation: '', location: 'Amsterdam' }), 'Amsterdam')
})

test('Opslaan vereist een verschil met het bewaarde profiel, ook na opnieuw selecteren', () => {
    const saved = {
        username: 'Kim', photo: 'gitaar', customPhoto: '', preferences: ['Gemak', 'Kwaliteit'],
        repair: 'guided', location: '', manualLocation: 'Utrecht',
    }
    const changed = fields => hasProfileChanges(saved, { ...saved, ...fields })
    assert.equal(changed({}), false)
    assert.equal(changed({ username: ' Kim ' }), false)
    assert.equal(changed({ preferences: ['Kwaliteit', 'Gemak'] }), false)
    assert.equal(changed({ preferences: ['Gemak', 'Duurzaamheid'] }), true)
    assert.equal(changed({ preferences: [] }), true)
    assert.equal(changed({ repair: 'myself' }), true)
    assert.equal(changed({ photo: '' }), true)
    assert.equal(changed({ customPhoto: 'blob:foto' }), true)
    assert.equal(changed({ username: '' }), true)
    assert.equal(changed({ manualLocation: '' }), true)
    assert.equal(changed({ location: 'Amsterdam', manualLocation: '' }), true)
})
