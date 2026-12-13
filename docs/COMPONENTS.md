# Welke onderdelen delen we?

[Projectcontext](../PROJECT_CONTEXT.md) · [Flows](USER_FLOWS.md) · [Gegevens](DATA_STRUCTURE.md) · [Stappenplan](ROADMAP.md)

De reparatiepagina’s gebruiken de bestaande Nuxt-layouts en delen hun onderdelen via `app/components/provider/`. Een pagina kiest de gegevens, bepaalt de navigatie en stelt de routemetadata in. De gedeelde componenten verzorgen de weergave en interacties. Zo kan de leenroute een extra keuzescherm hebben en blijft de kaart hetzelfde werken.

## Routes

| Richting | Start | Overzicht | Detail |
| --- | --- | --- | --- |
| Laten repareren | `/repareren` | Direct bij de start | `/repareren/:slug` |
| Lenen of huren | `/lenen-huren` | `/lenen-huren/aanbod` na ‘Zelf op zoek gaan’ | `/lenen-huren/aanbod/:slug` |
| Tweedehands kopen | `/tweedehands` | Direct bij de start | `/tweedehands/:slug` |
| Nieuw kopen | `/nieuw` | Direct bij de start | `/nieuw/:slug` |
| Zelf repareren, voorstel | `/zelf-repareren` | Invoer of hulpbronnen op dezelfde pagina | Externe bron |

Gebruik bij beschikbare reviews het bestaande patroon `…/:slug/reviews`. De terugknop en ‘Bekijk andere opties’ gebruiken dezelfde vorige stap uit `parentPage` als de breadcrumb. Bij lenen is dit vanaf een aanbieder het aanbod en daarna de keuze tussen een bericht en zelf zoeken. Ook bij een hervatte sessie blijft die volgorde intact. Na Situatie keer je terug naar het tabblad vanwaar je de sessie opende.

## Gedeelde componenten

Nuxt gebruikt de mapnaam in de componentnaam. Zo wordt `provider/Overview.vue` in een template `<ProviderOverview>`. De CSS staat bij de component die de HTML rendert. Overzicht, detail en reviews hebben elk één hoofdelement voor de bestaande transities.

| Component | Verantwoordelijkheid |
| --- | --- |
| [Overview.vue](../app/components/provider/Overview.vue) | Ontvangt titel, kaartlabel, aanbieders en filtergroepen. Beheert lijst, kaartselectie, drie paneelstanden, slepen, scrollen en gradient. Berekent één gefilterde lijst. |
| [Map.vue](../app/components/provider/Map.vue) | Maakt markers voor locaties met coördinaten en toont de gefilterde selectie. Meldt `select` en `clear`. Gebruikt dezelfde `provider.to` als het kaartje. |
| [Card.vue](../app/components/provider/Card.vue) | Toont identiteit, kenmerken, badge of score en optionele afstand. De geselecteerde link gebruikt `aria-current` en de blauwe omlijning. |
| [Filters.vue](../app/components/provider/Filters.vue) | Rendert het filtermenu en geeft de gekozen waarden via `v-model` door aan het overzicht. |
| [Detail.vue](../app/components/provider/Detail.vue) | Combineert kop, favoriet, acties, redenen, praktische gegevens en terugknop. Toont reviews als de pagina `reviewsTo` meegeeft. |
| [Actions.vue](../app/components/provider/Actions.vue) | Verdeelt de breedte over de beschikbare contactacties. De actie opent een link of toont de meegegeven demo-uitleg. |
| [Reviews.vue](../app/components/provider/Reviews.vue) | Toont de samenvatting en sorteert een kopie van de meegegeven reviews. |

De [overzichtspagina](../app/pages/repareren/index.vue) koppelt kenmerken en links aan de bedrijven. De [detailpagina](../app/pages/repareren/%5Bslug%5D/index.vue) beheert de navigatie, bezoeken en favorieten. Deze pagina en de [reviewpagina](../app/pages/repareren/%5Bslug%5D/reviews.vue) valideren de slug.

### Waar verschilt de weergave?

| Ontwerpen | Kop | Acties | Onderste deel |
| --- | --- | --- | --- |
| 040 | Fysieke locatie met foto of bestaande placeholder | Bel, route, afspraak, website | Redenen, praktische info, reviews |
| 150, 151, 340, 440 | Fysieke locatie | Hoofdactie, eventueel toelichting, daarna contactknoppen | Dezelfde secties met andere gegevens |
| 152, 341, 441 | Compact met logo, type en eventueel een score | Extern zoeken | Redenen, praktische info, eventueel een link naar de appstore |

Een fysiek uitleenpunt heeft een banner en een app heeft een compacte kop. Geef alle acties in één lijst aan `ProviderDetail`. Zet de hoofdactie vooraan met `primary: true` om die de volle breedte te geven. `ProviderActions` verdeelt de overige knoppen gelijk over één rij.

### Wat blijft bij de afzonderlijke route?

- **Lenen** beheert keuze, bericht, datum en leenduur. Alleen ‘Zelf op zoek’ opent het gedeelde overzicht. Een bericht ontstaat lokaal en de gebruiker kiest zelf of die het deelt.
- **Zelf repareren** beheert ontbrekende gegevens, bronnen, filters en de overstap naar een reparateur. Deel waar zinvol de velden voor merk en defect met Situatie. Deze route heeft geen kaart of aanbieder nodig.
- **Suggesties** bepaalt welke richtingen beschikbaar zijn en in welke volgorde. Het ticket blijft in [breadcrumbs.vue](../app/layouts/breadcrumbs.vue). Daardoor blijft ook het potlood op alle betrokken pagina's één interactie.
