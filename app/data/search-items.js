export const categories = [
    { id: 'gereedschap', label: 'Gereedschap', icon: 'tool' },
    { id: 'elektronica', label: 'Elektronica', icon: 'headphones' },
    { id: 'huishouden', label: 'Huishoudelijke apparaten', icon: 'plug' },
    { id: 'keuken', label: 'Keuken', icon: 'cooker' },
    { id: 'kleding', label: 'Kleding & accessoires', icon: 'shirt' },
    { id: 'meubels', label: 'Meubels & wonen', icon: 'armchair' },
    { id: 'tuin', label: 'Tuin', icon: 'plant' },
    { id: 'vervoer', label: 'Fietsen & vervoer', icon: 'bike' },
    { id: 'sport', label: 'Sport & outdoor', icon: 'ball-football' },
    { id: 'muziek', label: 'Muziek & hobby', icon: 'music' },
    { id: 'baby', label: 'Baby & kind', icon: 'baby-carriage' },
]

export const items = [
    // Gereedschap
    { term: 'Boormachine', category: 'gereedschap', icon: 'hammer-drill', aliases: ['boor', 'drill'] },
    { term: 'Accuboormachine', category: 'gereedschap', aliases: ['accuboor', 'schroefboormachine', 'boor'] },
    { term: 'Boorhamer', category: 'gereedschap', aliases: ['hamerboor', 'klopboor', 'boor'] },
    { term: 'Hamer', category: 'gereedschap', icon: 'hammer', aliases: ['klauwhamer'] },
    { term: 'Schroevendraaier', category: 'gereedschap', aliases: ['schroefmachine'] },
    { term: 'Decoupeerzaag', category: 'gereedschap', aliases: ['zaag'] },
    { term: 'Cirkelzaag', category: 'gereedschap', aliases: ['zaag'] },
    { term: 'Schuurmachine', category: 'gereedschap', aliases: ['schuurder'] },
    { term: 'Slijptol', category: 'gereedschap', aliases: ['haakse slijper'] },
    { term: 'Heteluchtpistool', category: 'gereedschap', aliases: ['verfbrander'] },
    { term: 'Hogedrukreiniger', category: 'gereedschap', aliases: ['hogedrukspuit'] },
    { term: 'Compressor', category: 'gereedschap', aliases: ['luchtcompressor'] },
    { term: 'Lasapparaat', category: 'gereedschap', aliases: ['lasser'] },
    { term: 'Gereedschapskist', category: 'gereedschap', icon: 'tools', aliases: ['gereedschapskoffer'] },
    { term: 'Ladder', category: 'gereedschap', icon: 'ladder', aliases: ['trap'] },
    { term: 'Rolmaat', category: 'gereedschap', icon: 'ruler-measure', aliases: ['meetlint'] },
    { term: 'Verfspuit', category: 'gereedschap', icon: 'paint', aliases: ['paintsprayer'] },
    { term: 'Bijl', category: 'gereedschap', icon: 'axe' },

    // Elektronica
    { term: 'Telefoon', category: 'elektronica', icon: 'device-mobile', aliases: ['smartphone', 'mobiel', 'gsm', 'iphone'] },
    { term: 'Laptop', category: 'elektronica', icon: 'device-laptop', aliases: ['notebook', 'macbook'] },
    { term: 'Computer', category: 'elektronica', icon: 'device-desktop', aliases: ['pc', 'desktop'] },
    { term: 'Monitor', category: 'elektronica', icon: 'device-desktop', aliases: ['beeldscherm'] },
    { term: 'Tablet', category: 'elektronica', icon: 'device-tablet', aliases: ['ipad'] },
    { term: 'Televisie', category: 'elektronica', icon: 'device-tv', aliases: ['tv'] },
    { term: 'Smartwatch', category: 'elektronica', icon: 'device-watch', aliases: ['apple watch'] },
    { term: 'Oortjes', plural: true, category: 'elektronica', aliases: ['oordopjes', 'earbuds', 'airpods'] },
    { term: 'Koptelefoon', category: 'elektronica', aliases: ['hoofdtelefoon'] },
    { term: 'Headset', category: 'elektronica', icon: 'headset' },
    { term: 'Speaker', category: 'elektronica', icon: 'device-speaker', aliases: ['luidspreker', 'box'] },
    { term: 'Soundbar', category: 'elektronica', icon: 'device-speaker' },
    { term: 'Camera', category: 'elektronica', icon: 'camera', aliases: ['fototoestel'] },
    { term: 'Drone', category: 'elektronica', icon: 'drone' },
    { term: 'Spelcomputer', category: 'elektronica', icon: 'device-gamepad-2', aliases: ['console', 'playstation', 'xbox', 'nintendo'] },
    { term: 'Controller', category: 'elektronica', icon: 'device-gamepad-2', aliases: ['gamepad'] },
    { term: 'Printer', category: 'elektronica', icon: 'printer' },
    { term: 'Toetsenbord', category: 'elektronica', icon: 'keyboard', aliases: ['keyboard'] },
    { term: 'Muis', category: 'elektronica', icon: 'mouse', aliases: ['computermuis'] },
    { term: 'Router', category: 'elektronica', icon: 'router', aliases: ['wifi', 'modem'] },
    { term: 'Microfoon', category: 'elektronica', icon: 'microphone', aliases: ['mic'] },
    { term: 'Beamer', category: 'elektronica', aliases: ['projector'] },

    // Huishoudelijke apparaten
    { term: 'Wasmachine', category: 'huishouden', icon: 'wash-machine', aliases: ['wasautomaat'] },
    { term: 'Droger', category: 'huishouden', icon: 'wash-dry', aliases: ['wasdroger'] },
    { term: 'Vaatwasser', category: 'huishouden', aliases: ['afwasmachine'] },
    { term: 'Koelkast', category: 'huishouden', icon: 'fridge', aliases: ['ijskast'] },
    { term: 'Vriezer', category: 'huishouden', icon: 'fridge', aliases: ['diepvries'] },
    { term: 'Stofzuiger', category: 'huishouden', icon: 'vacuum-cleaner' },
    { term: 'Robotstofzuiger', category: 'huishouden', icon: 'vacuum-cleaner' },
    { term: 'Strijkijzer', category: 'huishouden', icon: 'ironing', aliases: ['strijkbout'] },
    { term: 'Airco', category: 'huishouden', icon: 'air-conditioning', aliases: ['airconditioning'] },
    { term: 'Ventilator', category: 'huishouden', icon: 'propeller', aliases: ['fan'] },
    { term: 'Naaimachine', category: 'huishouden', icon: 'needle-thread' },

    // Keuken
    { term: 'Koffiezetapparaat', category: 'keuken', icon: 'coffee', aliases: ['koffiemachine', 'koffiezetter'] },
    { term: 'Espressomachine', category: 'keuken', icon: 'coffee', aliases: ['espressoapparaat'] },
    { term: 'Waterkoker', category: 'keuken' },
    { term: 'Magnetron', category: 'keuken', icon: 'microwave', aliases: ['microgolf'] },
    { term: 'Oven', category: 'keuken' },
    { term: 'Fornuis', category: 'keuken', icon: 'cooker', aliases: ['kookplaat'] },
    { term: 'Airfryer', category: 'keuken', aliases: ['friteuse'] },
    { term: 'Blender', category: 'keuken', icon: 'blender' },
    { term: 'Mixer', category: 'keuken', icon: 'blender', aliases: ['handmixer'] },
    { term: 'Keukenmachine', category: 'keuken', icon: 'blender', aliases: ['foodprocessor'] },
    { term: 'Broodrooster', category: 'keuken', aliases: ['toaster'] },
    { term: 'Tosti-ijzer', category: 'keuken', aliases: ['contactgrill'] },
    { term: 'Barbecue', category: 'keuken', icon: 'grill', aliases: ['bbq'] },

    // Kleding & accessoires
    { term: 'Jas', category: 'kleding', icon: 'jacket', aliases: ['winterjas', 'regenjas'] },
    { term: 'Broek', category: 'kleding', aliases: ['spijkerbroek', 'jeans'] },
    { term: 'Trui', category: 'kleding', aliases: ['sweater', 'hoodie'] },
    { term: 'T-shirt', category: 'kleding', aliases: ['shirt'] },
    { term: 'Overhemd', category: 'kleding', aliases: ['blouse'] },
    { term: 'Jurk', category: 'kleding', aliases: ['jurkje'] },
    { term: 'Rok', category: 'kleding' },
    { term: 'Pak', category: 'kleding', aliases: ['kostuum'] },
    { term: 'Sokken', plural: true, category: 'kleding', icon: 'sock' },
    { term: 'Schoenen', plural: true, category: 'kleding', icon: 'shoe', aliases: ['schoen', 'sneakers'] },
    { term: 'Laarzen', plural: true, category: 'kleding', icon: 'shoe', aliases: ['boots'] },
    { term: 'Rugzak', category: 'kleding', icon: 'backpack', aliases: ['schooltas', 'tas'] },
    { term: 'Handtas', category: 'kleding', aliases: ['tas'] },
    { term: 'Koffer', category: 'kleding', icon: 'luggage', aliases: ['trolley'] },
    { term: 'Zonnebril', category: 'kleding', icon: 'sunglasses' },
    { term: 'Bril', category: 'kleding', icon: 'eyeglass' },
    { term: 'Horloge', category: 'kleding', icon: 'device-watch', aliases: ['klokje'] },
    { term: 'Sieraden', plural: true, category: 'kleding', icon: 'diamond', aliases: ['ring', 'ketting', 'armband'] },

    // Meubels & wonen
    { term: 'Bank', category: 'meubels', icon: 'sofa', aliases: ['zitbank', 'sofa', 'zetel'] },
    { term: 'Fauteuil', category: 'meubels', icon: 'armchair', aliases: ['leunstoel'] },
    { term: 'Stoel', category: 'meubels', icon: 'armchair-2', aliases: ['eetkamerstoel'] },
    { term: 'Bureaustoel', category: 'meubels', icon: 'armchair-2' },
    { term: 'Tafel', category: 'meubels', icon: 'table', aliases: ['eettafel'] },
    { term: 'Salontafel', category: 'meubels', icon: 'table' },
    { term: 'Bureau', category: 'meubels', icon: 'desk' },
    { term: 'Bed', category: 'meubels', icon: 'bed', aliases: ['boxspring'] },
    { term: 'Matras', category: 'meubels', icon: 'bed' },
    { term: 'Kledingkast', category: 'meubels', icon: 'hanger', aliases: ['kast'] },
    { term: 'Boekenkast', category: 'meubels', aliases: ['kast'] },
    { term: 'Lamp', category: 'meubels', icon: 'lamp', aliases: ['bureaulamp', 'vloerlamp'] },
    { term: 'Hanglamp', category: 'meubels', icon: 'bulb', aliases: ['plafondlamp'] },
    { term: 'Spiegel', category: 'meubels' },
    { term: 'Vloerkleed', category: 'meubels', aliases: ['tapijt'] },
    { term: 'Gordijnen', plural: true, category: 'meubels' },

    // Tuin
    { term: 'Grasmaaier', category: 'tuin', icon: 'lawn-mower', aliases: ['maaier'] },
    { term: 'Robotmaaier', category: 'tuin', icon: 'lawn-mower' },
    { term: 'Heggenschaar', category: 'tuin' },
    { term: 'Kettingzaag', category: 'tuin', aliases: ['motorzaag'] },
    { term: 'Bladblazer', category: 'tuin' },
    { term: 'Schep', category: 'tuin', icon: 'shovel', aliases: ['spade'] },
    { term: 'Tuinset', category: 'tuin', icon: 'armchair', aliases: ['tuinmeubels'] },
    { term: 'Parasol', category: 'tuin' },
    { term: 'Schutting', category: 'tuin', icon: 'fence', aliases: ['hek'] },

    // Fietsen & vervoer
    { term: 'Fiets', category: 'vervoer', icon: 'bike', aliases: ['stadsfiets'] },
    { term: 'Elektrische fiets', category: 'vervoer', icon: 'bike', aliases: ['e-bike'] },
    { term: 'Racefiets', category: 'vervoer', icon: 'bike' },
    { term: 'Mountainbike', category: 'vervoer', icon: 'bike', aliases: ['mtb'] },
    { term: 'Bakfiets', category: 'vervoer', icon: 'bike' },
    { term: 'Step', category: 'vervoer', icon: 'scooter', aliases: ['autoped'] },
    { term: 'Elektrische step', category: 'vervoer', icon: 'scooter-electric' },
    { term: 'Scooter', category: 'vervoer', icon: 'motorbike', aliases: ['brommer', 'snorfiets'] },
    { term: 'Motor', category: 'vervoer', icon: 'motorbike', aliases: ['motorfiets'] },
    { term: 'Auto', category: 'vervoer', icon: 'car' },
    { term: 'Fietshelm', category: 'vervoer', icon: 'helmet', aliases: ['helm'] },

    // Sport & outdoor
    { term: 'Voetbal', category: 'sport', icon: 'ball-football' },
    { term: 'Tennisracket', category: 'sport', icon: 'ball-tennis', aliases: ['racket'] },
    { term: 'Golfclubs', plural: true, category: 'sport', icon: 'golf' },
    { term: 'Dumbbells', plural: true, category: 'sport', icon: 'barbell', aliases: ['gewichten', 'halters'] },
    { term: 'Loopband', category: 'sport', icon: 'treadmill' },
    { term: 'Hometrainer', category: 'sport' },
    { term: 'Skateboard', category: 'sport', icon: 'skateboard' },
    { term: 'Ski’s', plural: true, category: 'sport', aliases: ['ski'] },
    { term: 'Tent', category: 'sport', icon: 'tent' },
    { term: 'Slaapzak', category: 'sport' },
    { term: 'Hengel', category: 'sport', aliases: ['vishengel'] },

    // Muziek & hobby
    { term: 'Gitaar', category: 'muziek', icon: 'guitar-pick' },
    { term: 'Piano', category: 'muziek', icon: 'piano', aliases: ['keyboard'] },
    { term: 'Drumstel', category: 'muziek', aliases: ['drums'] },
    { term: 'Viool', category: 'muziek' },
    { term: 'Platenspeler', category: 'muziek', aliases: ['pick-up', 'draaitafel'] },
    { term: 'Versterker', category: 'muziek', aliases: ['amp'] },
    { term: 'Lego', category: 'muziek', icon: 'lego' },
    { term: 'Puzzel', category: 'muziek', icon: 'puzzle' },

    // Baby & kind
    { term: 'Kinderwagen', category: 'baby', icon: 'baby-carriage', aliases: ['buggy'] },
    { term: 'Autostoeltje', category: 'baby', aliases: ['maxi-cosi'] },
    { term: 'Kinderstoel', category: 'baby' },
    { term: 'Box', category: 'baby', aliases: ['babybox'] },
    { term: 'Speelgoed', category: 'baby', icon: 'horse-toy' },
    { term: 'Babyfoon', category: 'baby' },
]

const categoryIcons = Object.fromEntries(categories.map(c => [c.id, c.icon]))

// Eigen icoon als dat er is, anders het categorie-icoon
export const getIcon = item => item.icon ?? categoryIcons[item.category]

function normalize(text) {
    return text.trim().toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')
}

export function searchItems(query) {
    const term = normalize(query)
    if (!term) return []

    return items
        .map(item => {
            const name = normalize(item.term)
            const aliases = (item.aliases ?? []).map(normalize)
            let rank = Infinity

            if (name === term) rank = 0
            else if (aliases.includes(term)) rank = 1
            else if (name.startsWith(term)) rank = 2
            else if (aliases.some(alias => alias.startsWith(term))) rank = 3
            else if ([name, ...aliases].some(value => value.includes(term))) rank = 4

            return { item, rank }
        })
        .filter(match => Number.isFinite(match.rank))
        .sort((a, b) => a.rank - b.rank)
        .slice(0, 3)
        .map(match => match.item)
}

export const findItem = term => items.find(item => item.term === term)

// De zoeklijst blijft volledig, maar het prototype werkt alleen de boormachine uit.
export const prototypeItem = findItem('Boormachine')
