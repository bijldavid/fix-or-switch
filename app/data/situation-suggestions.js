import { prototypeItem } from './search-items.js'
import { modelSuggestions } from './product-models.js'

// Voorbeelden voor de boormachine uit het prototype.
export const models = modelSuggestions(prototypeItem.term)

export const problems = [
    'De accu laadt niet op',
    'De boorkop zit vast',
    'Hij gaat niet aan',
    'De motor hapert',
    'Hij maakt veel lawaai',
    'De schakelaar werkt niet',
]

const extraBySituation = {
    optie0: ['Ik heb nog garantie', 'Ik heb de bon nog', 'Ik heb al een andere accu geprobeerd'],
    optie1: [
        'Ik wil een plank ophangen', 'Ik moet in beton boren', 'Ik ga meubels monteren',
        'Ik wil meer vermogen', 'Ik wil mijn accu’s blijven gebruiken', 'Ik zoek een lichter model',
    ],
}

export function extraSuggestions(situation) {
    return [...(extraBySituation[situation] ?? []), 'Vandaag nodig', 'Klein budget']
}

export function matchingSuggestions(options, input) {
    const query = input.trim().toLowerCase()
    if (!query) return options
    const words = query.split(/\s+/)
    return options.filter(option => {
        const text = option.toLowerCase()
        return text !== query && words.every(word => text.includes(word))
    })
}
