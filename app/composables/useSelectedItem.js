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
        optie0: 'Er is iets kapot',
        optie1: 'Ik heb iets nodig',
    }

    return { item, product, icon, situationLabels }
}
