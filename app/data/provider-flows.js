import { repairCompanies } from './repair-companies.js'
import { lendingProviders } from './lending-providers.js'
import { secondhandProviders, newProviders } from './purchase-providers.js'

export const professionalRepairFlow = {
    id: 'laten-repareren',
    title: 'Laten repareren',
    historyLabel: 'Reparatie',
    startPath: '/laten-repareren',
    overviewPath: '/laten-repareren',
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

export const homeRepairFlow = {
    id: 'zelf-repareren',
    title: 'Zelf repareren',
    historyLabel: 'Zelf repareren',
    startPath: '/zelf-repareren',
    overviewPath: '/zelf-repareren',
    providers: [],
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

const flows = [professionalRepairFlow, lendingFlow, homeRepairFlow, secondhandFlow, newFlow]

export function getProviderFlow(id) {
    return flows.find(flow => flow.id === id)
}

export function getProvider(flowId, slug) {
    return getProviderFlow(flowId)?.providers.find(provider => provider.id === slug)
}

export function providerPath(flow, id) {
    return `${flow.overviewPath}/${encodeURIComponent(id)}`
}
