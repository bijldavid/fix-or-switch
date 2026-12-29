# Welke onderdelen delen we?

[Fix or Switch](../README.md) · [Flows](USER_FLOWS.md) · [Gegevens](DATA_STRUCTURE.md) · [Stappenplan](ROADMAP.md)

De reparatiepagina’s gebruiken de bestaande Nuxt-layouts en delen hun onderdelen via `app/components/provider/`. Een pagina kiest de gegevens, bepaalt de navigatie en stelt de routemetadata in. De gedeelde componenten verzorgen de weergave en interacties. Zo kan de leenroute een extra keuzescherm hebben en blijft de kaart hetzelfde werken.

## Routes

| Richting | Start | Overzicht | Detail |
| --- | --- | --- | --- |
| Laten repareren | `/laten-repareren` | Direct bij de start | `/laten-repareren/:slug` |
| Lenen of huren | `/lenen-huren` | `/lenen-huren/aanbod` na ‘Uitleenpunt zoeken’ of via een andere kaart | `/lenen-huren/aanbod/:slug` |
| Tweedehands kopen | `/tweedehands` | Direct bij de start | `/tweedehands/:slug` |
| Nieuw kopen | `/nieuw` | Direct bij de start | `/nieuw/:slug` |
| Zelf repareren | `/zelf-repareren` | Zo nodig gegevens aanvullen, daarna filterbare hulpbronnen | Externe handleiding of video |

Gebruik bij beschikbare reviews het bestaande patroon `…/:slug/reviews`. De terugknop volgt `parentPage`. Na openen vanuit Favorieten gaat de terugpijl terug naar die lijst. ‘Bekijk andere opties’ opent altijd het aanbod. Bij lenen toont de kop van het aanbod via `breadcrumbParent` de tekst ‘Suggesties › Lenen / huren’. De terugpijl opent nog steeds de keuze tussen een bericht en zelf zoeken.

## Gedeelde componenten

Nuxt gebruikt de mapnaam in de componentnaam. Zo wordt `provider/Overview.vue` in een template `<ProviderOverview>`. De CSS staat bij de component die de HTML rendert. Overzicht, detail en reviews hebben elk één hoofdelement voor de bestaande transities.

| Component | Verantwoordelijkheid |
| --- | --- |
| [Overview.vue](../app/components/provider/Overview.vue) | Ontvangt de richting via `flowId`, titel, kaartlabel, aanbieders en filtergroepen. Beheert de gefilterde lijst, kaartselectie, drie paneelstanden, slepen, scrollen en gradient. Bij weinig ruimte onder het ticket begint de lijst ingeklapt. |
| [Map.vue](../app/components/provider/Map.vue) | Toont locaties met coördinaten. De popup van een grote blauwe stip linkt naar dezelfde detailpagina als het lijstitem. De popup van een kleine stip biedt een overstap naar de andere richting. |
| [Card.vue](../app/components/provider/Card.vue) | Toont identiteit, kenmerken, badge of score en optionele afstand. De geselecteerde link gebruikt `aria-current` en de blauwe omlijning. |
| [Filters.vue](../app/components/provider/Filters.vue) | Rendert het filtermenu en geeft de gekozen waarden via `v-model` door aan het overzicht. |
| [Detail.vue](../app/components/provider/Detail.vue) | Combineert kop, favoriet, acties, redenen, praktische gegevens en terugknop. Toont een locatiekaart bij `mapCoordinates` en reviews bij `reviewsTo`. |
| [Actions.vue](../app/components/provider/Actions.vue) | Opent links direct. Zonder `href` verschijnt een annuleerbaar laadscherm. Na vijf seconden zie je de details weer op dezelfde scrollpositie. |
| [Reviews.vue](../app/components/provider/Reviews.vue) | Toont de samenvatting en sorteert een kopie van de meegegeven reviews. |

De [overzichtspagina](../app/pages/laten-repareren/index.vue) en [Favorieten](../app/pages/profiel/favorieten.vue) gebruiken allebei `getProviderCard` voor de kenmerken en links. De [detailpagina](../app/pages/laten-repareren/%5Bslug%5D/index.vue) beheert de navigatie, bezoeken en favorieten. Deze pagina en de [reviewpagina](../app/pages/laten-repareren/%5Bslug%5D/reviews.vue) valideren de slug.

[MapCanvas](../app/components/MapCanvas.vue) toont de kaart na het eerste `idle`-signaal van MapLibre. De overzichten, detailpagina’s en locatiekeuze delen deze component. [AppImage](../app/components/AppImage.vue) laat afbeeldingen na het decoderen geleidelijk verschijnen. Beide houden rekening met verminderde beweging.

### Waar verschilt de weergave?

| Ontwerpen | Kop | Acties | Onderste deel |
| --- | --- | --- | --- |
| 040 | Fysieke locatie met foto of bestaande placeholder | Afspraak maken, met daaronder bel, route en website | Redenen, praktische info met eventuele App Store-link, locatie, reviews |
| 150, 151, 340, 440 | Fysieke locatie | Hoofdactie, daarna overige acties en contactknoppen | Dezelfde secties met andere gegevens |
| 152, 341, 441 | Compact met logo, type en eventueel een score | App Store of extern zoeken | Redenen en praktische info |

Een fysiek uitleenpunt heeft een banner en een app heeft een compacte kop. Geef alle acties in één lijst aan `ProviderDetail`. Zet de hoofdactie vooraan met `primary: true` om die de volle breedte te geven. `ProviderActions` verdeelt de overige knoppen gelijk over één rij.

### Wat blijft bij de afzonderlijke route?

- **Lenen** beheert keuze, bericht, datum en leenduur. Een bericht ontstaat lokaal en de gebruiker kiest zelf of die het deelt.
- **Zelf repareren** deelt de velden voor merk en defect met Situatie. De pagina gebruikt `ProviderFilters` en [HomeRepairCard](../app/components/HomeRepairCard.vue). De afsluitbare melding biedt een overstap naar Laten repareren met behoud van het ticket.
- **Suggesties** bepaalt welke richtingen beschikbaar zijn en in welke volgorde. Het ticket blijft in [breadcrumbs.vue](../app/layouts/breadcrumbs.vue). Daardoor blijft ook het potlood op alle betrokken pagina's één interactie.
