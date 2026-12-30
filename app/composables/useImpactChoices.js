import { impactOptions } from '~/data/impact.js'
import { findItem } from '~/data/search-items.js'

// Deel de keuzes binnen het tabblad tot de volgende demo-reset.
const storageKey = 'fix-or-switch:impact-choices'

export function useImpactChoices() {
    const choices = useState(storageKey, () => [])
    const ready = useState('impact-loaded', () => false)
    const confirmation = useState('impact-confirmation', () => '')
    const error = ref('')

    function restore() {
        try {
            const saved = JSON.parse(sessionStorage.getItem(storageKey) ?? '[]')
            choices.value = saved.filter(choice => choice?.id && findItem(choice.term)
                && impactOptions.some(option => option.id === choice.outcome))
            ready.value = true
        } catch {
            error.value = 'Je keuzes konden niet worden geladen. Controleer of je browser lokale opslag toestaat.'
        }
    }

    if (import.meta.client && !ready.value) {
        if (useNuxtApp().isHydrating) onMounted(restore)
        else restore()
    }

    function store(next, message = 'Keuze opgeslagen') {
        try {
            sessionStorage.setItem(storageKey, JSON.stringify(next))
            choices.value = next
            confirmation.value = message
            return true
        } catch {
            error.value = 'De wijziging is niet opgeslagen. Controleer de opslagruimte en instellingen van je browser.'
            return false
        }
    }

    function saveChoice(values, initial, session) {
        if (initial) {
            return store(choices.value.map(choice => choice.id === initial.id
                ? { ...values, id: choice.id, session: choice.session } : choice))
        }

        // Bewaar de bekeken optie apart van de uitkomst, ook als het bezoek later uit de demo verdwijnt.
        const source = session && {
            sessionId: session.sessionId,
            flow: session.flow, id: session.id, term: session.term, visitedAt: session.visitedAt, brand: session.brand,
        }
        const id = crypto.randomUUID?.() ?? String(Date.now())
        return store([{ ...values, id, session: source }, ...choices.value])
    }

    function removeChoice(id) {
        return store(choices.value.filter(choice => choice.id !== id), 'Keuze verwijderd')
    }

    return { choices, ready, error, confirmation, saveChoice, removeChoice }
}
