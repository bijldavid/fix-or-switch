import { cordlessDrillIcon } from './search-items.js'

export const homeRepairFilters = [
    {
        id: 'type',
        label: 'Type',
        icon: 'tabler:books',
        options: [
            { value: 'Video', label: 'Video’s' },
            { value: 'Handleiding', label: 'Handleidingen' },
        ],
    },
    {
        id: 'difficulty',
        label: 'Moeilijkheid',
        icon: 'tabler:chart-bar',
        options: ['Makkelijk', 'Gemiddeld', 'Moeilijk'].map(label => ({ value: label, label })),
    },
]

// Vul image in met een pad vanaf public, bijvoorbeeld '/images/acculader.jpg'.
export const homeRepairOptions = [
    {
        id: 'accu-opladen',
        title: 'Je Bosch 18V-accu opladen',
        source: 'YouTube · Engelstalig',
        description: 'Bekijk hoe je het laadniveau afleest en waaraan je ziet dat de accu oplaadt.',
        type: 'Video',
        difficulty: 'Makkelijk',
        href: 'https://www.youtube.com/watch?v=a_FpO8hns8E',
        image: '/images/Artikel 1.webp',
        icon: 'tabler:battery-charging',
    },
    {
        id: 'easydrill',
        title: 'Bosch EasyDrill 18V-40 gebruiken',
        source: 'Bosch · Producthandleiding',
        description: 'Vind de handleiding van je boormachine en kijk welke accu en lader erbij passen.',
        type: 'Handleiding',
        difficulty: 'Makkelijk',
        href: 'https://www.bosch-diy.com/nl/nl/p/easydrill-18v-40-06039d8002',
        image: '/images/Artikel 2.webp',
        icon: cordlessDrillIcon,
    },
    {
        id: 'laadstoring',
        title: 'Waarom laadt de accu niet op?',
        source: 'Bosch · Storingshulp',
        description: 'Zoek op wat het lampje op de AL 18V-20 betekent en wat de oorzaak kan zijn.',
        type: 'Handleiding',
        difficulty: 'Gemiddeld',
        href: 'https://www.bosch-diy.com/storage/diy/zip-manuals/startsats-18v-4-0ah-al18v-20-53383-zip-395989/nl-NL/12578396939.html',
        image: '',
        icon: 'tabler:bolt',
    },
    {
        id: 'slipkoppeling',
        title: 'De slipkoppeling instellen',
        source: 'YouTube · Nederlandstalig',
        description: 'Slaat de machine te vroeg door? Bekijk hoe de instellingen voor boren en schroeven werken.',
        type: 'Video',
        difficulty: 'Gemiddeld',
        href: 'https://www.youtube.com/watch?v=DuNcbLCNVVk',
        image: '',
        icon: 'tabler:settings',
    },
    {
        id: 'boorkop-handleiding',
        title: 'Een versleten boorkop vervangen',
        source: 'iFixit · Stappenplan',
        description: 'Vergelijk de verschillende bevestigingen en bekijk welke aanpak bij jouw boorkop past.',
        type: 'Handleiding',
        difficulty: 'Moeilijk',
        href: 'https://nl.ifixit.com/Guide/Vervanging+van+de+boorkop+van+een+boormachine/75418',
        image: '',
        icon: 'tabler:tools',
    },
    {
        id: 'boorkop-video',
        title: 'Een andere boorkop monteren',
        source: 'YouTube · Engelstalig',
        description: 'Volg de vervanging van de boorkop van een accuboormachine van begin tot eind.',
        type: 'Video',
        difficulty: 'Moeilijk',
        href: 'https://www.youtube.com/watch?v=dEpt74lG9UA',
        image: '',
        icon: 'tabler:tool',
    },
]

export function filterHomeRepairOptions(filters) {
    return homeRepairOptions.filter(option => homeRepairFilters.every(({ id }) =>
        filters[id] == null || option[id] === filters[id]
    ))
}
