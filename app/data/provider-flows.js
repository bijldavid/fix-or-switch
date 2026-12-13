import { repairCompanies } from './repair-companies.js'
import { lendingProviders } from './lending-providers.js'

export const repairFlow = {
    id: 'repareren',
    title: 'Laten repareren',
    historyLabel: 'Reparatie',
    startPath: '/repareren',
    overviewPath: '/repareren',
    providers: repairCompanies,
}

export const lendingFlow = {
    id: 'lenen-huren',
    title: 'Lenen / huren',
    historyLabel: 'Lenen',
    startPath: '/lenen-huren',
    overviewPath: '/lenen-huren/aanbod',
    providers: lendingProviders,
}

const flows = [repairFlow, lendingFlow]

export function getProviderFlow(id) {
    return flows.find(flow => flow.id === id)
}

export function providerPath(flow, id) {
    return `${flow.overviewPath}/${encodeURIComponent(id)}`
}
