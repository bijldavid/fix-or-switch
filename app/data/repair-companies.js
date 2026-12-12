// Voorbeeldgegevens voor het prototype, ook voor bestaande merknamen.
// De numerieke waarden sturen zowel de filters als de teksten op de kaarten.
export const defaultBanner = '/images/bedrijf-placeholder.svg'

export const repairCompanies = [
    {
        id: 'toolfix-amsterdam',
        name: 'Toolfix Amsterdam',
        shortName: 'Toolfix',
        category: 'Gereedschap & apparaten',
        initials: 'TF', logoBackground: '#d9e7d2', logoForeground: '#274531',
        banner: '/images/toolfix.png',
        mapCoordinates: [4.881, 52.357],
        distanceKm: 1.8,
        address: 'Peterstraat 21, Amsterdam',
        openingHours: 'ma – vr 09:00 – 18:00',
        appointment: 'Mogelijk',
        priceFrom: 25, priceTo: 45, daysMin: 1, daysMax: 4,
        rating: 4.5, ratingCount: 1500, reviewCount: 32, growth: 21,
        service: { label: 'Accuspecialist', icon: 'tabler:battery-charging' },
        description: 'Toolfix Amsterdam repareert elektrisch gereedschap en kleine apparaten. De monteur test de accu en de oplader apart. Zo weet je of een nieuw onderdeel voldoende is. Je krijgt vooraf een prijsopgave en beslist daarna of je de reparatie laat uitvoeren.',
        benefit: 'Je kunt de accu en oplader samen laten testen.',
        reviewItem: 'boormachine',
    },
    {
        id: 'repairlab-amsterdam',
        name: 'RepairLab Amsterdam',
        shortName: 'RepairLab',
        category: 'Elektronica & gereedschap',
        logo: '/images/repairlab-pfp.png',
        mapCoordinates: [4.926, 52.367],
        distanceKm: 2.4,
        address: 'Linnaeusstraat 48, Amsterdam',
        openingHours: 'di – za 10:00 – 18:00',
        appointment: 'Verplicht',
        priceFrom: 50, daysMin: 3, daysMax: 5,
        rating: 4.7, ratingCount: 864, reviewCount: 74, growth: 15,
        service: { label: 'Alleen op afspraak', icon: 'tabler:calendar-event' },
        description: 'Bij RepairLab onderzoeken technici storingen in printplaten, aansluitingen en schakelaars. Ze zoeken uit welk onderdeel defect is en bespreken met je wat vervanging kost. Neem bij je afspraak ook de bijbehorende kabels mee.',
        benefit: 'Een technicus onderzoekt of één klein onderdeel vervangen kan worden.',
        reviewItem: 'versterker',
    },
    {
        id: 'fix-go',
        name: 'Fix & Go',
        category: 'Gereedschap & kleine apparaten',
        initials: 'F&G', logoBackground: '#dbe4ff', logoForeground: '#263657',
        mapCoordinates: [4.875, 52.370],
        distanceKm: 1.8,
        address: 'Kinkerstraat 86, Amsterdam',
        openingHours: 'ma – za 09:00 – 19:00',
        appointment: 'Niet nodig',
        priceFrom: 25, priceTo: 45, daysMin: 1, daysMax: 4,
        rating: 4.5, ratingCount: 623, reviewCount: 51, growth: 12,
        service: { label: 'Snelle service', icon: 'tabler:bolt-filled' },
        description: 'Loop met je apparaat binnen bij de snelbalie van Fix & Go. Een medewerker controleert de kabels, stekkers en bediening. Veelgebruikte onderdelen liggen op voorraad. Als er iets besteld moet worden, krijg je een bericht zodra je het apparaat kunt ophalen.',
        benefit: 'Je kunt zonder afspraak bij de snelbalie terecht.',
        reviewItem: 'koptelefoon',
    },
    {
        id: 'de-schroefmeester',
        name: 'De Schroefmeester',
        category: 'Gereedschap & machines',
        initials: 'DS', logoBackground: '#e9eadb', logoForeground: '#4d5630',
        mapCoordinates: [4.902, 52.373],
        distanceKm: 0.9,
        address: 'Geldersekade 62, Amsterdam',
        openingHours: 'ma – vr 08:00 – 17:00',
        appointment: 'Mogelijk',
        priceFrom: 20, priceTo: 40, daysMin: 1, daysMax: 2,
        rating: 4.3, ratingCount: 348, reviewCount: 28, growth: 8,
        service: { label: 'Klaar terwijl je wacht', icon: 'tabler:bolt-filled' },
        description: 'In de werkplaats van De Schroefmeester draait het om mechanische slijtage. De vakmensen vervangen lagers en versleten tandwielen en stellen machines opnieuw af. Bij een kleine reparatie kun je vaak in de winkel wachten.',
        benefit: 'Kleine reparaties kunnen vaak meteen worden uitgevoerd.',
        reviewItem: 'schuurmachine',
    },
    {
        id: 'apparaatdokter',
        name: 'De Apparaatdokter',
        category: 'Huishoudelijke apparaten',
        initials: 'DA', logoBackground: '#e0eddf', logoForeground: '#31563b',
        mapCoordinates: [4.886, 52.379],
        distanceKm: 4.6,
        address: 'Haarlemmerstraat 92, Amsterdam',
        openingHours: 'ma – vr 08:30 – 17:30',
        appointment: 'Voor ophalen',
        priceFrom: 35, priceTo: 65, daysMin: 4, daysMax: 7,
        rating: 4.2, ratingCount: 737, reviewCount: 66, growth: 6,
        service: { label: 'Ophaalservice', icon: 'tabler:truck-delivery' },
        description: 'De Apparaatdokter helpt bij lekkages, defecte verwarmingselementen en andere storingen in huishoudelijke apparaten. Kun je het apparaat moeilijk vervoeren? Maak dan een ophaalafspraak. Na de reparatie wordt het apparaat getest en teruggebracht.',
        benefit: 'Je kunt het apparaat thuis laten ophalen en terugbrengen.',
        reviewItem: 'koffiezetapparaat',
    },
    {
        id: 'mediamarkt',
        name: 'MediaMarkt',
        category: 'Telefoons & elektronica',
        initials: 'MM', logoBackground: '#df0029', logoForeground: '#ffffff',
        mapCoordinates: [4.907, 52.381],
        distanceKm: 2.1,
        address: 'Oosterdokskade 67, Amsterdam',
        openingHours: 'ma – za 10:00 – 20:00',
        appointment: 'Mogelijk',
        priceFrom: 39, priceTo: 89, daysMin: 2, daysMax: 6,
        rating: 4.4, ratingCount: 2310, reviewCount: 138, growth: 11,
        service: { label: 'Servicebalie', icon: 'tabler:building-store' },
        description: 'Bij de servicebalie van MediaMarkt kun je een telefoon of ander elektronisch apparaat laten beoordelen. Neem je aankoopbewijs mee om de garantie te laten controleren. De medewerker bespreekt met je of de reparatie in de winkel kan of via een servicecentrum loopt.',
        benefit: 'De servicebalie kijkt eerst of je nog garantie hebt.',
        reviewItem: 'telefoon',
        website: 'https://www.mediamarkt.nl/',
    },
]

export function getRepairCompany(slug) {
    return repairCompanies.find(company => company.id === slug)
}

const euros = new Intl.NumberFormat('nl-NL', { minimumFractionDigits: 2 })
export function formatPrice(company, compact = false) {
    const { priceFrom, priceTo } = company
    const amount = value => compact ? value : euros.format(value)
    return priceTo ? `€${amount(priceFrom)} – ${amount(priceTo)}` : `Vanaf €${amount(priceFrom)}`
}

export const formatDuration = company => `${company.daysMin} – ${company.daysMax} dagen`
export const formatDistance = distanceKm => `${distanceKm.toLocaleString('nl-NL')} km`
export const formatRating = rating => rating.toFixed(1).replace('.', ',')
export const formatRatingCount = count => count.toLocaleString('nl-NL') + '+'

export function starIcon(rating, position) {
    const score = Math.round(rating * 2) / 2
    if (score >= position) return 'tabler:star-filled'
    return score === position - 0.5 ? 'tabler:star-half-filled' : 'tabler:star'
}

export function getPracticalInfo(company) {
    return [
        { icon: 'tabler:coin-euro-filled', label: 'Prijsindicatie', value: formatPrice(company) },
        { icon: 'tabler:clock-filled', label: 'Reparatieduur', value: formatDuration(company) },
        { icon: 'tabler:location-filled', label: 'Afstand', value: formatDistance(company.distanceKm) },
        { icon: 'tabler:map-pin-filled', label: 'Adres', value: company.address },
        { icon: 'tabler:clock-hour-1-filled', label: 'Openingstijden', value: company.openingHours },
        { icon: 'tabler:calendar', label: 'Op afspraak', value: company.appointment },
    ]
}

// Zes voorbeeldreviews per bedrijf. De volgorde blijft bij herladen hetzelfde.
const reviewTemplates = [
    {
        title: 'Weer in gebruik', rating: 5,
        text: (name, item) => `Ik had al een nieuwe op het oog, maar heb mijn ${item} toch naar ${name} gebracht. Gelukkig was één nieuw onderdeel genoeg. Ik gebruik hem nu weer elke dag.`,
    },
    {
        title: 'Eerst even overleggen', rating: 4,
        text: name => `Bij ${name} belden ze voordat ze aan de slag gingen. Ik kreeg twee opties met een duidelijk prijsverschil. Fijn dat ik zelf kon kiezen.`,
    },
    {
        title: 'Langer wachten dan verwacht', rating: 3,
        text: (name, item) => `Het onderdeel voor mijn ${item} was niet op voorraad. Ik moest zelf bij ${name} navragen wanneer het binnen zou zijn. De reparatie zelf is goed gelukt.`,
    },
    {
        title: 'Geen verrassingen', rating: 5,
        text: name => `De rekening kwam precies overeen met de prijs die ${name} vooraf had genoemd. Bij het ophalen mocht ik alles eerst rustig uitproberen.`,
    },
    {
        title: 'Goede uitleg', rating: 5,
        text: (name, item) => `Mijn ${item} viel steeds uit. De medewerker van ${name} liet me zien waar het aan lag en gaf me een tip om het voortaan te voorkomen.`,
    },
    {
        title: 'Netjes afgehandeld', rating: 4,
        text: name => `Het was druk bij ${name}, maar toen ik aan de beurt was namen ze echt de tijd. Ik kreeg een berichtje zodra ik weer langs kon komen.`,
    },
    {
        title: 'Klein defect, snel gevonden', rating: 5,
        text: (name, item) => `Ik dacht dat mijn ${item} helemaal kapot was. Bij ${name} vonden ze een los contact. Inmiddels werkt alles alweer een paar weken zonder problemen.`,
    },
    {
        title: 'Prettige service', rating: 4,
        text: name => `Een vriend tipte me over ${name}. Vooral de uitleg over wat er wel en niet vervangen hoefde te worden vond ik prettig.`,
    },
]
const reviewers = ['Zoë Sedney', 'Thomas van Veen', 'Mark Donker', 'Sophie Rieten', 'Dani Bakker', 'Rosa de Jong', 'Abel de Wit', 'Sam Peters']

export function getReviews(company) {
    const start = repairCompanies.findIndex(entry => entry.id === company.id)
    return Array.from({ length: 6 }, (_, index) => {
        const template = reviewTemplates[(start + index) % reviewTemplates.length]
        const date = new Date(Date.UTC(2026, 10, 28 - start - index * 5))
        return {
            name: reviewers[(start + index * 3) % reviewers.length],
            date: date.toISOString().slice(0, 10),
            title: template.title,
            rating: template.rating,
            text: template.text(company.shortName ?? company.name, company.reviewItem),
        }
    })
}
