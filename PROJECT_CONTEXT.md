# Fix or Switch

Stand op 12 december 2026. Fix or Switch is een Nederlandstalig mobiel prototype voor een CMD-afstudeerproject met CirCollab. Het helpt mensen afwegen of ze een product kunnen repareren, lenen of tweedehands kopen voordat ze nieuw kopen.

**De werkende app is het uitgangspunt voor bestaand gedrag en vormgeving.** De 30 ontwerpen in `design/` laten de gebruikerskeuzes en schermvarianten zien. Sommige ontwerpen zijn ouder dan de code. Vooral het opnieuw gemaakte scherm 040 is een globale referentie. Neem afwijkende teksten, cijfers, iconen en knoppen daaruit niet automatisch over.

| Vraag | Document |
| --- | --- |
| Welke keuzes leiden naar welk scherm? | [Gebruikersroutes en alle ontwerpnummers](docs/USER_FLOWS.md) |
| Wat kunnen de vijf flows delen? | [Gedeelde componenten](docs/COMPONENTS.md) |
| Waar horen gegevens, filters en sessiestatus thuis? | [Gegevensmodel](docs/DATA_STRUCTURE.md) |
| In welke volgorde kunnen we verbouwen en wat moet blijven werken? | [Stappen en controles](docs/ROADMAP.md) |

## Wat werkt nu?

| Route | Gedrag |
| --- | --- |
| `/` | Home, zoeken, zoekgeschiedenis, eerdere bezoeken en tellers. Iedere zoekkeuze start de uitgewerkte casus **Boormachine**. |
| `/situatie` | Situatie en gebruiksfrequentie zijn verplicht. Bij een defect komen optioneel merk/model en schade in beeld. |
| `/suggesties` | Na de laadanimatie volgen vijf opties bij een defect en drie bij vervangen of nog geen bezit. Alleen Laten repareren opent al een vervolgroute. |
| `/repareren` | Kaart en lijst met zes reparateurs, filters, selectie, popup en drie standen van het resultatenpaneel. |
| `/repareren/:slug` | Details per aanbieder, hartje, acties, redenen, praktische info, reviews en terug naar het overzicht. |
| `/repareren/:slug/reviews` | Beoordelingen en zes sorteerbare voorbeeldreviews per aanbieder. Beide detailroutes controleren de slug. |

De overige suggesties verwijzen nog naar `/suggesties`. De links in de footer zijn placeholders. Bezoeken aan een aanbieder zijn geen bevestigde reparaties of aankopen. Bedrijfsgegevens en reviews zijn fictieve voorbeelden.

## Waar zit het gedrag?

- [Home](app/pages/index.vue) gebruikt de View Transitions API bij het openen en sluiten van zoeken, met een alternatief zonder animatie. Het invoerveld krijgt focus tijdens de gebruikersactie. De mobiele viewport volgt het toetsenbord.
- [De standaardlayout](app/layouts/default.vue) bevat de footer. [De breadcrumbslayout](app/layouts/breadcrumbs.vue) houdt één header in beeld en regelt het ticket, paneelwissels en scrollherstel. [AppHeader](app/components/AppHeader.vue) leest `headerTitle` en `parentPage` uit de routemetadata.
- [De transities](app/assets/css/page-transitions.css) onderscheiden de hele layout, het paneel onder de header en alleen de inhoud onder het ticket. [Terugnavigatie](app/composables/useBackNavigation.js) bepaalt de richting, ook bij het bewerken van de situatie.
- [De zoekcatalogus](app/data/search-items.js) bepaalt de zoekresultaten en het vaste prototypeproduct. [Reparatiebedrijven](app/data/repair-companies.js) levert gegevens, opmaakfuncties en reviewteksten. [ProviderMap](app/components/provider/Map.vue) gebruikt MapLibre met een externe OpenFreeMap-kaartstijl.
- [Sessieopslag](app/composables/useSessionStorage.js) bewaart keuzes per tabblad. [De geschiedenis](app/composables/useProviderHistory.js) beheert zoektermen, bezoeken en favorieten. Er is geen backend voor aanbieders, reserveringen of beschikbaarheid.

## Opbouw van de reparatieflow

De pagina's onder [repareren](app/pages/repareren/) koppelen routes en gegevens aan zeven [gedeelde componenten](app/components/provider/). [provider-flows.js](app/data/provider-flows.js) bevat de overzichtsroute en maakt de detailbestemming voor lijst, kaartpopup en eerdere sessies. Alleen Laten repareren is aangesloten. [repair-options.js](app/data/repair-options.js) beschrijft de filters, kenmerken, redenen en acties voor reparatie.

De kaart volgt de huidige filters. Het idee om daarnaast locaties uit andere richtingen te laten zien staat als [open ontwerpkeuze](docs/USER_FLOWS.md) genoteerd.

## Techniek en conventies

Nuxt 4, Vue 3, Vue Router, JavaScript met `<script setup>`, gewone CSS en lokale Cal Sans-lettertypen. Nuxt Icon gebruikt Tabler in SVG-modus. De app laadt de globale stijlen in [app.vue](app/app.vue). [general.css](app/assets/css/general.css) bevat onder andere kleuren, afstanden en tekstgroottes. Boven 600 px is het voorbeeldscherm 393 × 852 px. Op mobiel vult het de viewport.

Gebruik `npm run dev` voor lokaal ontwikkelen en `npm run build` gevolgd door `npm run preview` voor de productieversie. Met `node --test tests/providers.test.js` controleer je de [gegevens en bestemmingen](tests/providers.test.js). De [controlelijst](docs/ROADMAP.md) beschrijft de belangrijkste interacties.
