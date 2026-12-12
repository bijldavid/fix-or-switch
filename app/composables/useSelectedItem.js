import { getIcon, prototypeItem } from '~/data/search-items.js'

export const frequencyLabels = {
    optie0: 'Eenmalig',
    optie1: 'Regelmatig',
    optie2: 'Vaak',
}

export function useSelectedItem() {
    const item = prototypeItem
    const product = item.term.toLowerCase()
    const icon = getIcon(item)
    const situationLabels = {
        optie0: `Mijn ${product} ${item.plural ? 'zijn' : 'is'} kapot`,
        optie1: `Ik wil mijn huidige ${product} vervangen`,
        optie2: `Ik heb nog geen ${product}`,
    }

    return { item, product, icon, situationLabels }
}
