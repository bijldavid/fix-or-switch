# Gegevens voor de vijf richtingen

[Fix or Switch](../README.md) · [Flows](USER_FLOWS.md) · [Componenten](COMPONENTS.md) · [Stappenplan](ROADMAP.md)

## Huidige bronnen

| Bron | Inhoud |
| --- | --- |
| [search-items.js](../app/data/search-items.js) en [useSelectedItem.js](../app/composables/useSelectedItem.js) | Zoektermen en iconen. `prototypeItem` bepaalt de vaste boormachine. |
| [repair-companies.js](../app/data/repair-companies.js) | Zes reparateurs met slug als `id`, coördinaten, tarieven, duur, praktische info en voorbeeldreviews. |
| [provider-flows.js](../app/data/provider-flows.js) | Register van richtingen met titel, label voor de geschiedenis, overzichtspad en aanbieders. |
| [professional-repair-options.js](../app/data/professional-repair-options.js) | Filtergroepen met hun vergelijkingsfunctie, kaartkenmerken, redenen en acties. |
| [home-repair-options.js](../app/data/home-repair-options.js) | Zes vaste bronnen voor de boormachinedemo en filters voor type en moeilijkheid. Vul per kaart `image` in met een pad zoals `/images/accu.jpg`. Bij een leeg pad verschijnt het icoon. |
| [lending-providers.js](../app/data/lending-providers.js) en [lending-options.js](../app/data/lending-options.js) | Uitleenpunten en deelplatforms met leenkosten, borg en leenperiode. |
| [purchase-providers.js](../app/data/purchase-providers.js) en [purchase-options.js](../app/data/purchase-options.js) | Aanbod voor tweedehands en nieuw, met een koopprijs of prijsbereik, garantie, assortiment en voorbeeldreviews voor winkels. |
| [provider-options.js](../app/data/provider-options.js) | Filters op type en afstand, contactacties en de hoofdactie voor aanbieders met een `appStoreUrl`. |
| [provider-display.js](../app/utils/provider-display.js) | Gedeelde opmaak van afstand, score en sterren en de standaardbanner. |
| [useSessionStorage.js](../app/composables/useSessionStorage.js) | De huidige situatie, frequentie, merk, schade, overige tekst en productkeuze per tabblad. |
| [useProviderHistory.js](../app/composables/useProviderHistory.js) | Zoekgeschiedenis, bezoeken en favorieten. Deze blijven bewaard bij een nieuwe sessie in hetzelfde tabblad. |
| [session-history.js](../app/data/session-history.js) | Vijf voorbeeldsessies, het laatste bezoek per sessie, de indeling per lokale kalenderdag en de koppeling met keuzes via de sessie-ID. |
| [useImpactChoices.js](../app/composables/useImpactChoices.js) | Bewaart eigen keuzes in `sessionStorage` onder `fix-or-switch:impact-choices` tot de volgende refresh. Een gekoppelde keuze bewaart de oorspronkelijke sessie apart. Handmatige keuzes hebben geen sessie. |
| [product-models.js](../app/data/product-models.js) | Suggesties voor merk of model en fictieve nieuwprijzen per product en merk of model. Bij een onbekend model valt de prijs terug op het merk als dat één prijs heeft, daarna op het product of de categorie. |
| [impact.js](../app/data/impact.js) | De fictieve CO₂e-waarden hangen af van product of categorie en van de gemaakte keuze. Alleen reparaties en tweedehands aankopen met een bedrag tellen mee voor de besparing (`money`). Lenen en huren hebben een apart overzicht (`access`) met de uitgaven en de geschatte nieuwprijs. Bedragen staan in centen. Nul betekent gratis, `null` betekent onbekend. ‘Niet gekocht’ telt alleen mee in de verdeling van keuzes. |
| [reset-demo.client.js](../app/plugins/reset-demo.client.js) | Verwijdert bij een refresh de sleutels met prefix `fix-or-switch:` uit `sessionStorage` voordat de pagina de demo opent. |

## Afbeeldingen van aanbieders

Vul `logo` en eventueel `banner` in met een pad vanaf `public`, zoals `/images/Peerby.webp`. Zonder logo gebruikt de kaart de initialen. Zet bij een licht logo `logoBorder: true` naast `logo` voor een rand van 1 px in `var(--neutral-400)`. De rand verschijnt in het aanbod, in de pop-up op de kaart en op de detailpagina van een app.

## Voorstel voor uitbreiding

Houd één gegevensbestand per soort aanbod. Definieer per richting welke filters en kenmerken relevant zijn. Geef het overzicht en de detailpagina dezelfde aanbieder uit dezelfde bron. Laat een kleine functie per richting de zichtbare kenmerken, redenen en praktische rijen afleiden van de ingevoerde waarden.

| Vraag | Gedeeld | Per richting |
| --- | --- | --- |
| Wie biedt het aan? | `id`, naam, categorie, logo of initialen, beschrijving, type locatie of online | Dezelfde organisatie kan in meerdere richtingen een ander aanbod hebben. |
| Waar is het? | Coördinaten, afstand, adres en openingstijden als die van toepassing zijn | Een online resultaat blijft in de lijst zonder pin of fictieve afstand. |
| Wat kost het? | Gebruik getallen voor filters en formatteer bij het tonen. | Reparatie vanaf een bedrag, huren per periode met aparte borg, koopprijs of prijsbereik. Een onbekende prijs is geen nul. |
| Welke actie past? | Optionele hoofdactie, toelichting, lijst van contactacties en eventueel een appstorelink | Beschikbaarheid navragen, assortiment openen of extern naar de boormachine zoeken. |
| Welke beoordeling is er? | Score, aantal beoordelingen en eventueel lokale reviews | Een platform kan een score tonen zonder reviewpagina. Gebruik reparatieteksten alleen bij reparateurs. |

Een aanbieder kan dus tegelijk een fysiek uitleenpunt zijn, een website hebben en telefonisch beschikbaarheid bevestigen. De actie volgt uit het aanbod. Het type bepaalt alleen de presentatie en de relevante locatiegegevens.

## Navigatie en geschiedenis

Elke sessie krijgt bij het eerste bezoek aan een aanbieder een eigen `sessionId`. Het tabblad bewaart die onder `fix-or-switch:session-id`. Een nieuwe zoekopdracht vanaf Home wist de actieve ID. Een bestaande sessie openen herstelt de ID. Voor voorbeeldsessies en oudere gegevens zonder ID vormt de combinatie van richting, aanbieder en product de oorspronkelijke sleutel.

Bij elk volgend bezoek komt dezelfde kaart bovenaan onder Vandaag met de laatst bekeken richting, aanbieder, het product en de ingevulde situatievelden. Bij lenen bewaart de kaart ook de gekozen datum en duur.

```json
{ "sessionId": "s1", "flow": "laten-repareren", "id": "fix-go", "term": "Boormachine", "frequency": "optie0", "situation": "optie0" }
```

- De functie `providerPath(flow, id)` maakt de detailbestemming voor de lijst, de popup van een grote stip en eerdere sessies. Een kleine stip verwijst naar het overzicht van de andere richting met de betreffende aanbieder geselecteerd.
- Bezoeken zonder `flow` worden als reparaties gelezen. De zoekgeschiedenis bewaart de echte zoekterm, terwijl de actieve casus Boormachine blijft.
- Favorieten bewaren `flow`, `id` en het tijdstip `savedAt`. Een nieuw bezoek verandert de volgorde niet. Oude sleutels zoals `laten-repareren:fix-go` en losse ID's blijven bruikbaar en staan onder ‘Eerder’.
- De detail- en reviewroutes controleren of de aanbieder bij de gekozen richting hoort. Een onbekende slug of een reviewroute voor een aanbieder zonder reviews geeft een 404.

## Wat moet meeveranderen tijdens een sessie?

Formulier en ticket delen via `useState` dezelfde tekstwaarden. `useSessionStorage` herstelt ze uit het huidige tabblad. Zelf repareren onthoudt in `useState` of de accumelding al is getoond. Een refresh start de demo opnieuw.

Bewaar leendatum en duur bij terugkeer uit het aanbod. Bij een overstap via een kleine stip geeft `?locatie=blue-thumb` bijvoorbeeld aan welk uitleenpunt de kaart moet openen. Alleen een fysieke locatie uit de gekozen richting kan zo worden geselecteerd. Houd filterkeuzes, paneelhoogte, scrollpositie en reviewsortering lokaal. Een wisseling naar een volgende pagina begint bovenaan.
