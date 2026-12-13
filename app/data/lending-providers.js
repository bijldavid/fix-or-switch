// Fictieve voorbeeldgegevens, ook voor bestaande namen. Bedragen zijn in euro's.
// null betekent in overleg, 0 betekent gratis. Alleen locaties hebben een kaartpin.
export const lendingProviders = [
    {
        id: 'blue-thumb',
        type: 'location',
        name: 'Tool Lending Blue Thumb',
        shortName: 'Blue Thumb',
        category: 'Spullenbibliotheek',
        initials: 'BT', logoBackground: '#F6D6AD', logoForeground: '#004B78',
        mapCoordinates: [4.886, 52.376],
        distanceKm: 1.8,
        address: 'Peterstraat 21, Amsterdam',
        openingHours: 'ma – vr 09:00 – 18:00',
        isOpen: true,
        pricePerDay: 4, deposit: 0, maxDays: 7,
        rating: 4.8, ratingCount: 136, reviewCount: 6, growth: 25,
        action: 'catalog',
        catalog: ['Accuboormachine', 'Set houtboren', 'Schuurmachine', 'Decoupeerzaag'],
        service: { label: 'Direct beschikbaar', icon: 'tabler:bolt-filled' },
        description: 'Blue Thumb is een spullenbibliotheek voor de buurt. Je leent hier een accuboormachine met oplader en een set houtboren. Vertel bij het ophalen wat je wilt ophangen, dan zoekt een vrijwilliger de juiste boor erbij.',
        benefit: 'Je krijgt een set houtboren mee en betaalt geen borg.',
    },
    {
        id: 'peerby',
        type: 'app',
        name: 'Peerby',
        category: 'Online deelplatform',
        initials: 'P', logoBackground: '#D9F6E5', logoForeground: '#00693F',
        pricePerDay: null, deposit: null, maxDays: null,
        rating: 4.8,
        action: 'search',
        description: 'Via Peerby kun je een boormachine lenen of huren van iemand in je buurt. Je ziet wat mensen aanbieden en spreekt met de eigenaar af wanneer je de machine ophaalt en terugbrengt. De kosten en borg kunnen per aanbod verschillen.',
        benefit: 'Je kunt de eigenaar vooraf vragen of de juiste boortjes erbij zitten.',
    },
    {
        id: 'deelpunt-amsterdam',
        type: 'location',
        name: 'Deelpunt Amsterdam',
        category: 'Gereedschap & klussen',
        initials: 'DA', logoBackground: '#DFE7CF', logoForeground: '#38522B',
        mapCoordinates: [4.899, 52.361],
        distanceKm: 2.4,
        address: 'Weteringschans 112, Amsterdam',
        openingHours: 'di – za 10:00 – 17:00',
        isOpen: false,
        pricePerDay: 2, deposit: 10, maxDays: 3,
        rating: 4.6, ratingCount: 94, reviewCount: 6, growth: 25,
        action: 'ask',
        service: { label: 'Op reservering', icon: 'tabler:calendar' },
        description: 'Bij Deelpunt Amsterdam delen buurtbewoners gereedschap voor kleine klussen. Je reserveert de boormachine telefonisch en haalt de koffer op bij de balie. Bij het inleveren controleren jullie samen de inhoud en krijg je de borg terug.',
        benefit: 'Je kunt een boormachine reserveren voor het hele weekend.',
    },
    {
        id: 'buurtklus',
        type: 'app',
        name: 'BuurtKlus',
        category: 'Gratis lenen van buren',
        initials: 'BK', logoBackground: '#E8DFFD', logoForeground: '#553770',
        pricePerDay: 0, deposit: 0, maxDays: 2,
        rating: 4.5,
        action: 'search',
        description: 'Plaats in BuurtKlus een oproep met je klus en de dag waarop je wilt beginnen. Buren die een boormachine over hebben kunnen reageren. Je spreekt samen een plek en tijd af om de machine uit te wisselen.',
        benefit: 'Je kunt voor een korte klus gratis gereedschap lenen.',
    },
    {
        id: 'klusverhuur-west',
        type: 'location',
        name: 'Klusverhuur West',
        category: 'Gereedschapsverhuur',
        initials: 'KW', logoBackground: '#DDE8FB', logoForeground: '#284D79',
        mapCoordinates: [4.866, 52.363],
        distanceKm: 3.6,
        address: 'Overtoom 264, Amsterdam',
        openingHours: 'ma – za 08:00 – 18:00',
        isOpen: true,
        pricePerDay: 8, deposit: 25, maxDays: 14,
        rating: 4.7, ratingCount: 218, reviewCount: 6, growth: 25,
        action: 'catalog',
        catalog: ['Accuboormachine met extra accu', 'Klopboormachine', 'Boorhamer', 'Steenborenset'],
        service: { label: 'Extra accu', icon: 'tabler:battery-charging' },
        description: 'Klusverhuur West verhuurt accuboormachines en klopboormachines. Je kiest een model aan de hand van het materiaal waarin je gaat boren. Bij de accuboormachine krijg je een tweede accu en een snellader mee.',
        benefit: 'Met de extra accu kun je doorwerken terwijl de andere oplaadt.',
    },
]

export function getLendingProvider(slug) {
    return lendingProviders.find(provider => provider.id === slug)
}

// Gedeelde voorbeeldreviews voor de fysieke uitleenpunten.
export function getLendingReviews(provider) {
    if (!provider.reviewCount) return []
    const name = provider.shortName ?? provider.name
    return [
        { name: 'Noor de Wit', date: '2026-12-06', rating: 5, title: 'Precies de juiste boor',
            text: `Ik liet bij ${name} een foto van de muur zien en kreeg meteen de juiste boor mee. De plank hing binnen een uur.` },
        { name: 'Ravi Meijer', date: '2026-11-24', rating: 5, title: 'Klaar voor gebruik',
            text: 'De accu was opgeladen en in de koffer zat een overzicht van alle onderdelen. Handig bij het inpakken achteraf.' },
        { name: 'Lina van Dijk', date: '2026-11-12', rating: 4, title: 'Even wachten',
            text: `Het was druk bij ${name} toen ik de machine kwam ophalen. Gelukkig nam de medewerker wel de tijd voor uitleg.` },
        { name: 'Sam Visser', date: '2026-10-28', rating: 5, title: 'Fijn voor één klus',
            text: 'Voor twee gordijnrails had ik maar een middag een boormachine nodig. Ik was blij dat ik er eentje kon lenen.' },
        { name: 'Yara de Jong', date: '2026-10-16', rating: 4, title: 'Duidelijke afspraken',
            text: `Bij ${name} wist ik van tevoren wat het zou kosten en wanneer ik de machine terug moest brengen.` },
        { name: 'Mo Bakker', date: '2026-09-30', rating: 5, title: 'Zo weer ingeleverd',
            text: 'Bij het terugbrengen hebben we samen de koffer nagelopen. Binnen een paar minuten stond ik weer buiten.' },
    ]
}
