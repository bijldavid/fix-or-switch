import { repairCompanies } from './repair-companies.js'
import { lendingProviders } from './lending-providers.js'
import { secondhandProviders, newProviders } from './purchase-providers.js'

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

export const secondhandFlow = {
    id: 'tweedehands',
    title: 'Tweedehands kopen',
    historyLabel: 'Tweedehands',
    startPath: '/tweedehands',
    overviewPath: '/tweedehands',
    overviewTitle: 'Tweedehands opties',
    mapLabel: 'Kaart met tweedehandswinkels in Amsterdam',
    providers: secondhandProviders,
}

export const newFlow = {
    id: 'nieuw',
    title: 'Nieuw kopen',
    historyLabel: 'Nieuw',
    startPath: '/nieuw',
    overviewPath: '/nieuw',
    overviewTitle: 'Winkels & webshops',
    mapLabel: 'Kaart met winkels in Amsterdam',
    providers: newProviders,
}

const flows = [repairFlow, lendingFlow, secondhandFlow, newFlow]

export function getProviderFlow(id) {
    return flows.find(flow => flow.id === id)
}

export function getProvider(flowId, slug) {
    return getProviderFlow(flowId)?.providers.find(provider => provider.id === slug)
}

export function providerPath(flow, id) {
    return `${flow.overviewPath}/${encodeURIComponent(id)}`
}
