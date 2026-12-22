import { findItem } from './search-items.js'

// Fictieve nieuwprijzen in euro's. Alleen een herkende combinatie van product en merk/model
// vervangt de algemene schatting van het product.
const drills = {
    'Bosch EasyDrill 18V-40': 109, Makita: 129, DeWalt: 149, Parkside: 49, 'Black+Decker': 79, Einhell: 89,
}
const prices = {
    Boormachine: drills,
    Accuboormachine: drills,
    Schuurmachine: { Bosch: 85, Makita: 115, DeWalt: 139, Parkside: 39 },
    Laptop: { 'Apple MacBook Air': 1199, 'Lenovo IdeaPad': 599, 'HP Pavilion': 749, Acer: 649, Asus: 799 },
    Telefoon: { 'Apple iPhone': 849, 'Samsung Galaxy': 699, 'Google Pixel': 649, Fairphone: 579 },
    Camera: { 'Canon EOS': 679, 'Sony Alpha': 899, 'Nikon Z': 749, Fujifilm: 799 },
    Koptelefoon: { Sony: 149, JBL: 79, Bose: 249, Sennheiser: 169 },
    Oortjes: { 'Apple AirPods': 179, 'Samsung Galaxy Buds': 129, JBL: 69, Sony: 99 },
    Koffiezetapparaat: { 'Philips Senseo': 69, 'Nespresso Essenza Mini': 109, 'De’Longhi Magnifica': 349 },
    Waterkoker: { Philips: 39, Tefal: 29, Bosch: 45, Smeg: 149 },
    Wasmachine: { Bosch: 699, Miele: 999, Samsung: 649, AEG: 729 },
    Fiets: { Gazelle: 749, Batavus: 649, Cortina: 599, Sparta: 699 },
    'Elektrische fiets': { Gazelle: 2799, Batavus: 2399, Cortina: 1999, Sparta: 2499 },
    Step: { Micro: 109, Oxelo: 79, Razor: 69 },
    'Elektrische step': { Xiaomi: 399, Segway: 499, Pure: 549 },
    Scooter: { Vespa: 3999, Piaggio: 2699, Kymco: 2299 },
    Motor: { Honda: 7999, Yamaha: 8499, Kawasaki: 7499 },
    Auto: { 'Volkswagen Polo': 24990, 'Toyota Yaris': 23990, 'Renault Clio': 21990 },
    Fietshelm: { Abus: 59, Giro: 69, 'Lazer Compact': 39 },
    Lego: { 'LEGO City': 39, 'LEGO Friends': 29, 'LEGO Technic': 69 },
    Puzzel: { Ravensburger: 15, Jumbo: 19, Clementoni: 12 },
}

const brands = {
    gereedschap: ['Bosch', 'Makita', 'DeWalt', 'Parkside'],
    elektronica: ['Samsung', 'Sony', 'Philips', 'Apple', 'LG'],
    huishouden: ['Bosch', 'Philips', 'Miele', 'AEG'],
    keuken: ['Philips', 'Tefal', 'Bosch', 'KitchenAid'],
    kleding: ['H&M', 'Zara', 'Nike', 'Adidas', 'Levi’s'],
    meubels: ['IKEA', 'Leen Bakker', 'JYSK', 'Kwantum'],
    tuin: ['Gardena', 'Bosch', 'Makita', 'Husqvarna'],
    vervoer: ['Gazelle', 'Batavus', 'Cortina', 'Sparta'],
    sport: ['Decathlon', 'Nike', 'Adidas', 'Wilson'],
    muziek: ['Yamaha', 'Roland', 'Fender', 'Casio'],
    baby: ['Maxi-Cosi', 'Bugaboo', 'Stokke', 'Philips Avent'],
}

export function modelSuggestions(term) {
    if (Object.hasOwn(prices, term)) return Object.keys(prices[term])
    return brands[findItem(term)?.category] ?? ['Bosch', 'Philips', 'Samsung', 'Apple']
}

const normalize = text => text.toLowerCase().replace(/[^a-z0-9]/g, '')

export function modelPrice(term, brand) {
    if (!brand || !Object.hasOwn(prices, term)) return
    const query = normalize(brand)
    if (!query) return
    const entries = Object.entries(prices[term])
    for (const [name, price] of entries) {
        const model = name.split(' ').slice(1).join(' ')
        if (normalize(name) === query || normalize(model) === query || normalize(model.split(' ')[0]) === query) return price
    }

    // Bij een onvolledige modelnaam gebruiken we de voorbeeldprijs van het merk.
    const make = normalize(brand.trim().split(/\s+/)[0])
    const matches = entries.filter(([name]) => normalize(name.split(' ')[0]) === make)
    if (matches.length === 1) return matches[0][1]
}
