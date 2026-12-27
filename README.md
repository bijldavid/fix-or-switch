# Fix or Switch

Fix or Switch is een Nederlandstalig mobiel prototype voor een CMD-afstudeerproject met CirCollab. Het helpt mensen afwegen of ze een product kunnen repareren, lenen, huren of tweedehands kopen voordat ze iets nieuws kopen. In [Impact](docs/IMPACT.md) kunnen ze achteraf vastleggen wat ze hebben gedaan en hun geschatte besparing en milieu-impact bekijken.

Ga verder als gast of doorloop de onboarding. Vanuit Home start je de demo met een boormachine. De prijzen en impactcijfers zijn fictief. Als je de pagina vernieuwt, begint de demo weer met de voorbeeldgegevens.

[Lokaal starten](#lokaal-starten) · [Documentatie](#documentatie) · [Schermen en routes](#schermen-en-routes) · [Techniek en conventies](#techniek-en-conventies)

## Lokaal starten

Gebruik Node.js met npm, bijvoorbeeld Node.js 24 vanaf versie 24.15.0. Voer de volgende opdrachten uit in de hoofdmap van het project.

```bash
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000) of het adres dat Nuxt in de terminal toont. Op mobiel vult de app het scherm. Boven 600 px breed toont de app een voorbeeldscherm van 393 × 852 px.

| Opdracht | Doel |
| --- | --- |
| `node --test tests/*.test.js` | Voer de [tests](tests/) uit. |
| `npm run build` | Maak een productiebuild. |
| `npm run preview` | Bekijk de productiebuild lokaal. |

## Documentatie

De werkende app is het uitgangspunt voor gedrag en vormgeving. De [ontwerpen](design/) laten de gebruikerskeuzes en schermvarianten zien. Sommige ontwerpen zijn ouder dan de code. Vooral [scherm 040](design/laten%20repareren%20flow/040%20Laten%20repareren%20-%20detail%20pagina.png) is een globale referentie. Teksten, cijfers, iconen en knoppen kunnen daar afwijken.

| Vraag | Document |
| --- | --- |
| Welke keuzes leiden naar welk scherm? | [Gebruikersroutes en alle ontwerpnummers](docs/USER_FLOWS.md) |
| Wat moet de gebruiker invullen en hoe berekent Impact de resultaten? | [Werking van Impact met rekenvoorbeeld](docs/IMPACT.md) |
| Welke onderdelen delen de vijf oplossingsrichtingen? | [Gedeelde componenten](docs/COMPONENTS.md) |
| Waar horen gegevens, filters en sessiestatus thuis? | [Gegevensmodel](docs/DATA_STRUCTURE.md) |
| Welke stappen zijn afgerond en wat moet blijven werken? | [Stappen en controles](docs/ROADMAP.md) |

## Schermen en routes

De links in de eerste kolom openen de bijbehorende broncode.

| Route | Gedrag |
| --- | --- |
| [`/`](app/pages/index.vue) | Startscherm met een eigen [blauwe layout](app/layouts/start.vue). Start de onboarding of ga verder als gast. |
| [`/onboarding/…`](app/pages/onboarding/) | Vier stappen voor profiel, maximaal drie voorkeuren, zelf repareren en locatie. De [layout](app/layouts/onboarding.vue) houdt de voortgang en knoppen in beeld. Elke vraag kan worden overgeslagen. |
| [`/voorbereiden`](app/pages/voorbereiden.vue) | Kort laadscherm na stap 4 of bij doorgaan als gast. Home vervangt dit scherm in de browsergeschiedenis. |
| [`/home`](app/pages/home.vue) | Home, zoeken op naam of via categorieën, zoekgeschiedenis, eerdere bezoeken en tellers. Elke nieuwe sessie start de uitgewerkte casus **Boormachine**. |
| [`/sessies`](app/pages/sessies.vue) | Vorige sessies met filters voor type en favorieten. Bovenaan de kaart open je de aanbieder, onderaan voeg je de uitkomst toe aan Impact of pas je die aan. Home toont de twee recentste bezoeken zonder die extra rij. |
| [`/impact`](app/pages/impact/index.vue) | Drie swipebare visualisaties en maximaal drie sessiesuggesties. De vijf recentste keuzes tonen de uitkomst, vermeden uitstoot of besparing van de actieve slide. ‘Meer tonen’ klapt de rest uit. Open een kaart om de keuze te wijzigen of te verwijderen. De totalen gebruiken ook de ingeklapte keuzes. |
| [`/impact/keuze`](app/pages/impact/keuze.vue) | Hetzelfde formulier voor toevoegen, aanpassen en verwijderen. ‘Merk of model’ geeft [suggesties](app/data/product-models.js) bij handmatige invoer en bij een sessie. Bij een vooraf ingevulde sessiewaarde verschijnen ze pas na het leegmaken van het veld. |
| [`/profiel`](app/pages/profiel/index.vue) | Het gebruikersicoon rechtsboven op Home opent het profieloverzicht zonder onderste navigatie. Hier staan de naam en foto, persoonlijke gegevens, voorkeuren, locatie en favorieten. |
| [`/profiel/favorieten`](app/pages/profiel/favorieten.vue) | Bewaarde aanbieders per dag, met de laatst toegevoegde bovenaan. Filter op type aanbod of open een aanbieder. Tik op het hartje op de detailpagina om een favoriet te verwijderen. |
| [`/profiel/:onderdeel`](app/pages/profiel/%5Bonderdeel%5D.vue) | De drie bewerkpagina’s gebruiken dezelfde [velden](app/components/profile/) als de onboarding. ‘Jouw voorkeuren’ bevat ook ‘Zelf repareren’. Opslaan kan alleen bij een geldige wijziging. De terugpijl laat de oorspronkelijke waarden staan. |
| [`/situatie`](app/pages/situatie.vue) | Situatie en gebruiksfrequentie zijn verplicht. Bij een defect komen merk/model en schade in beeld. Alleen het actieve tekstveld toont een horizontaal scrollbare rij [suggesties](app/data/situation-suggestions.js) direct onder het veld. |
| [`/suggesties`](app/pages/suggesties.vue) | Vijf opties bij een defect en drie bij vervangen of nog geen bezit. Bij teruggaan verschijnen de opties direct. |
| [`/zelf-repareren`](app/pages/zelf-repareren/index.vue) | Vul zo nodig merk of model en defect aan. Filter zes externe bronnen op type en moeilijkheid. De accumelding verschijnt bij de eerste weergave van de lijst na elke refresh. |
| [`/laten-repareren`](app/pages/laten-repareren/index.vue) | Kaart en lijst met zes reparateurs, filters, selectie, popup en drie standen van het resultatenpaneel. |
| [`/laten-repareren/:slug`](app/pages/laten-repareren/%5Bslug%5D/index.vue) | Details per aanbieder, hartje, acties, redenen, praktische info, reviews en terug naar het overzicht. |
| [`/laten-repareren/:slug/reviews`](app/pages/laten-repareren/%5Bslug%5D/reviews.vue) | Beoordelingen en zes sorteerbare voorbeeldreviews per aanbieder. Beide detailroutes controleren de slug. |
| [`/lenen-huren`](app/pages/lenen-huren/index.vue) | Maak een bericht om te delen of kies ‘Zelf op zoek gaan’ om het aanbod te bekijken. |
| [`/lenen-huren/aanbod`](app/pages/lenen-huren/aanbod/index.vue) | Bekijk uitleenpunten en deelplatforms. Filter op type, afstand, prijs per dag en leenperiode. |
| [`/lenen-huren/aanbod/:slug`](app/pages/lenen-huren/aanbod/%5Bslug%5D/index.vue) | Elke leenaanbieder heeft een eigen detailpagina. Alleen fysieke locaties hebben een kaartpin en een [reviewpagina](app/pages/lenen-huren/aanbod/%5Bslug%5D/reviews.vue). |
| [`/tweedehands`](app/pages/%5Bkoop%5D/index.vue) en [`/nieuw`](app/pages/%5Bkoop%5D/index.vue) | Direct naar de kaart en lijst met drie winkels en twee apps per richting. Filter op type, afstand en koopprijs. |
| [`/:koop/:slug`](app/pages/%5Bkoop%5D/%5Bslug%5D/index.vue) | Tweedehands en nieuw delen de detailpagina voor winkels en apps. Alleen fysieke winkels hebben een kaartpin en een [reviewpagina](app/pages/%5Bkoop%5D/%5Bslug%5D/reviews.vue). |

Bezoeken aan een aanbieder zijn geen bevestigde reparaties of aankopen. Bedrijfsgegevens, locaties, prijzen, voorraad, garanties en reviews zijn fictieve voorbeelden. De hoofdknop opent de Nederlandse App Store als er een app beschikbaar is. Acties zonder externe bestemming tonen vijf seconden een laadscherm dat je kunt annuleren.

## Waar zit het gedrag?

- [De onboarding](app/composables/useOnboarding.js) bewaart de antwoorden en een eventuele eigen foto lokaal tot de pagina opnieuw wordt geladen. De kaart toont eerst Nederland. Na een tik op de locatieknop of het invoeren van minstens drie tekens zonder spaties zoomt de demo zonder gps in op het centrum van Amsterdam. De keuzes veranderen de suggesties nog niet.
- [ClearableRadio](app/components/ClearableRadio.vue) laat gebruikers een keuze wissen door er nogmaals op te tikken of op de spatiebalk te drukken. Bij filters wordt dan ‘Alles’ actief.
- [Home](app/pages/home.vue) en [handmatig toevoegen](app/components/impact/ProductPicker.vue) delen het [zoekgedrag](app/composables/useItemSearch.js) en de [veldopmaak](app/assets/css/item-search.css). De mobiele viewport volgt het toetsenbord. Bij verminderde beweging of zonder View Transitions API wisselt de inhoud direct.
- [De standaardlayout](app/layouts/default.vue) bevat de footer. [De breadcrumbslayout](app/layouts/breadcrumbs.vue) houdt één header in beeld en regelt het ticket, paneelwissels en scrollherstel. [AppHeader](app/components/AppHeader.vue) leest `headerTitle` en `parentPage` uit de routemetadata.
- [De transities](app/assets/css/page-transitions.css) laten Home, Sessies en Impact in elkaar overvloeien. Binnen een flow schuift de layout, het paneel of de inhoud onder het ticket. [Terugnavigatie](app/composables/useBackNavigation.js) volgt de vorige stap uit `parentPage`, ook bij een hervatte sessie.
- [De zoekcatalogus](app/data/search-items.js) bepaalt de zoekresultaten en het vaste prototypeproduct. [Reparatiebedrijven](app/data/repair-companies.js) levert gegevens, opmaakfuncties en reviewteksten. [ProviderMap](app/components/provider/Map.vue) gebruikt MapLibre met een externe OpenFreeMap-kaartstijl.
- [Sessieopslag](app/composables/useSessionStorage.js) bewaart keuzes per tabblad. [De geschiedenis](app/composables/useProviderHistory.js) beheert zoektermen, bezoeken en favorieten. Een gewone of harde refresh [zet de demo terug](app/plugins/reset-demo.client.js) naar de voorbeeldgegevens. Er is geen backend voor aanbieders, reserveringen of beschikbaarheid.
- [Impact](app/composables/useImpactChoices.js) bewaart de vastgelegde keuzes per tabblad tot de volgende refresh. [De berekeningen](app/data/impact.js) gebruiken fictieve waarden. De [carrousel](app/components/impact/Carousel.vue) en de [voorkeurskaarten](app/components/profile/Preferences.vue) laden hun afbeeldingen uit [public/images](public/images/).

## Opbouw van de aanbiederspagina’s

De pagina’s voor repareren, lenen en kopen gebruiken zeven [gedeelde componenten](app/components/provider/). [provider-flows.js](app/data/provider-flows.js) bevat de routes en maakt de detailbestemming voor lijst, kaartpopup en eerdere sessies.

De twee [kooproutes](app/pages/%5Bkoop%5D/) delen één set pagina’s. De parameter `koop` bepaalt welk aanbod uit [purchase-providers.js](app/data/purchase-providers.js) wordt gebruikt. [purchase-options.js](app/data/purchase-options.js) beschrijft de filters, kenmerken, redenen en acties. Het prijsfilter gebruikt de ondergrens van het getoonde bereik.

De vier overzichtskaarten starten onder een hoek van 25°. De knop met het vizier herstelt het overzicht. De grote blauwe stippen volgen de filters van de lijst. Kleine stippen tonen locaties uit andere richtingen. Wie via de popup [van richting wisselt](docs/USER_FLOWS.md#van-richting-wisselen-op-de-kaart), ziet de gekozen locatie meteen geselecteerd in het nieuwe overzicht. Op de detailpagina van een fysieke aanbieder staat dezelfde stip op een kleine kaart met straatnamen.

Het [resultatenpaneel](app/components/provider/Overview.vue) volgt de sleepbeweging op de greep. Bij loslaten opent het na een verticale veeg van minstens 10 px omhoog en sluit het na eenzelfde veeg omlaag. Tikken wisselt de stand ook. De [kaart](app/components/provider/Map.vue) houdt tijdens het slepen een vaste canvasgrootte. Alleen het zichtbare deel verandert.

## Techniek en conventies

Nuxt 4, Vue 3, Vue Router, JavaScript met `<script setup>`, gewone CSS en lokale Cal Sans-lettertypen. Nuxt Icon gebruikt Tabler in SVG-modus. De app laadt de globale stijlen in [app.vue](app/app.vue). [general.css](app/assets/css/general.css) bevat onder andere kleuren, afstanden en tekstgroottes. [select-field.css](app/assets/css/select-field.css) bevat de gedeelde opmaak voor tekstvelden en keuzelijsten. De [controlelijst](docs/ROADMAP.md) beschrijft de belangrijkste interacties.
