import { repairCompanies } from './repair-companies.js'

export const repairFlow = {
    id: 'repareren',
    title: 'Laten repareren',
    historyLabel: 'Reparatie',
    overviewPath: '/repareren',
    providers: repairCompanies,
}

const flows = [repairFlow]

export function getProviderFlow(id) {
    return flows.find(flow => flow.id === id)
}

export function providerPath(flow, id) {
    return `${flow.overviewPath}/${encodeURIComponent(id)}`
}
