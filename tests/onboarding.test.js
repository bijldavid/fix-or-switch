import test from 'node:test'
import assert from 'node:assert/strict'
import { hasOnboardingLocation } from '../app/composables/useOnboarding.js'

test('De locatieknop werkt direct en handmatige invoer telt vanaf drie tekens', () => {
    assert.equal(hasOnboardingLocation({ location: 'Amsterdam', manualLocation: '' }), true)
    for (const manualLocation of ['', 'A', 'Am', ' 12 ', '1 2']) {
        assert.equal(hasOnboardingLocation({ location: '', manualLocation }), false)
    }
    for (const manualLocation of ['Ams', '351', '3511 AB']) {
        assert.equal(hasOnboardingLocation({ location: '', manualLocation }), true)
    }
})
