export const repairOptions = [
    {
        value: 'outsource',
        icon: 'fos:repair-person',
        label: 'Liever uitbesteden',
        description: 'Ik laat mijn spullen het liefst door iemand anders repareren.',
    },
    {
        value: 'guided',
        icon: 'tabler:book',
        label: 'Met een beetje hulp',
        description: 'Met een handleiding wil ik het best proberen.',
    },
    {
        value: 'myself',
        icon: 'tabler:tool',
        label: 'Zelf aan de slag',
        description: 'Ik vind het leuk om zelf dingen te repareren.',
    },
]

export const profileSections = [
    {
        id: 'gegevens',
        term: 'Persoonlijke gegevens',
        icon: 'user',
        title: 'Jouw gegevens',
        description: 'Wijzig je gebruikersnaam en kies een profielfoto uit de lijst of upload een eigen foto.',
        summary: () => 'Gebruikersnaam en profielfoto',
    },
    {
        id: 'voorkeuren',
        term: 'Jouw voorkeuren',
        icon: 'adjustments-horizontal',
        title: 'Jouw voorkeuren',
        description: 'Geef aan wat je belangrijk vindt en in hoeverre je zelf wilt repareren.',
        summary: profile => {
            const repair = repairOptions.find(option => option.value === profile.repair)
            return [...profile.preferences, repair?.label].filter(Boolean).join(' · ') || 'Nog geen voorkeuren gekozen'
        },
    },
    {
        id: 'locatie',
        term: 'Locatie',
        icon: 'map-pin',
        title: 'Jouw locatie',
        description: 'Kies je huidige locatie of vul een plaats of postcode in (minimaal 3 tekens). De demo toont altijd Amsterdam en gebruikt geen gps.',
        summary: profile => profile.manualLocation || profile.location || 'Nog geen locatie ingesteld',
    },
]

export function getProfileSection(id) {
    return profileSections.find(section => section.id === id)
}

export function hasProfileChanges(saved, draft) {
    return saved.username.trim() !== draft.username.trim()
        || saved.photo !== draft.photo
        || saved.customPhoto !== draft.customPhoto
        || saved.repair !== draft.repair
        || saved.location !== draft.location
        || saved.manualLocation !== draft.manualLocation
        || saved.preferences.length !== draft.preferences.length
        || draft.preferences.some(option => !saved.preferences.includes(option))
}
