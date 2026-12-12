# Herstructurering in kleine stappen

[Projectcontext](../PROJECT_CONTEXT.md) · [Flows en ontwerpverschillen](USER_FLOWS.md) · [Componenten](COMPONENTS.md) · [Gegevens](DATA_STRUCTURE.md)

## 1. Afgerond · reparatieflow herstructureren

De drie reparatiepagina’s gebruiken de [gedeelde componenten](COMPONENTS.md). De routes, layouts en transities zijn behouden. Geschiedenis en favorieten onderscheiden nu de richting en kunnen ook de oude gegevens lezen.

Bij de herstructurering van 12 december 2026 zijn in lokaal Chrome op 393 × 852 en 320 × 568 pixels de drie paneelstanden, filters, boven- en onderkant van de detailpagina en Reviews vergeleken met de oorspronkelijke app. De veertien schermbeelden kwamen overeen. De controles hieronder zijn bedoeld om bij volgende wijzigingen te herhalen.

## 2. De gedeelde onderdelen met een tweede flow toetsen

Begin met **Tweedehands kopen**. De Gereedschapsbank en Marktplaats testen samen een fysieke locatie en een online resultaat. Hiermee kun je de verschillende koppen, acties, praktische gegevens en filters controleren zonder eerst een extra formulier te bouwen.

Gebruik daarna **Nieuw kopen** om dezelfde opzet met andere gegevens te toetsen. Voeg vervolgens **Lenen of huren** toe met de keuze tussen bericht en zelf zoeken. Gebruik het overzicht alleen in de tweede tak. Werk **Zelf repareren** afzonderlijk uit met aanvullen van informatie, bronnen en de overstap naar een reparateur.

## Controlelijst voor de bestaande app

- [ ] Zoeken en annuleren werken met toetsenbord en aanraking. Ook Waterkoker opent de boormachine. De zoekgeschiedenis houdt de werkelijke zoekterm.
- [ ] Bij ‘kapot’ verschijnen vijf suggesties. Bij vervangen of nog geen bezit verschijnen drie. Het potlood opent Situatie met de eerder ingevulde waarden.
- [ ] Home → Situatie animeert de hele layout. Situatie → Suggesties breidt het ticket uit. Richting het overzicht blijft het ticket staan. Detail en Reviews wisselen onder één vaste header.
- [ ] Controleer voor- en achteruit navigeren en een directe link naar Reviews. De naam van de aanbieder klopt. Een nieuwe pagina begint bovenaan, ook na scrollen op de vorige.
- [ ] Alle zes reparateurs zijn bereikbaar via lijst en kaart. Dezelfde filters sturen beide aan. Een weggefilterde selectie verdwijnt ook uit de popup.
- [ ] Test volledig open, ingeklapt met selectie en ingeklapt zonder selectie. Met selectie blijft de hele blauwe rand zichtbaar, ook bij het laatste resultaat, met 1rem extra onderruimte. Zonder selectie blijft 0,75rem van de bovenkant van een kaart zichtbaar.
- [ ] De gradient reageert op scrollen. De kaartpopup toont een volledige steromtrek met gedeeltelijke vulling. Een filter of snelle wissel van locatie laat geen oude selectie achter.
- [ ] De detailpagina heeft een hartje, zes praktische rijen en de juiste contactacties. Reviews zijn sorteerbaar. Ongeldige slugs geven een 404. Eerdere bezoeken en favorieten blijven leesbaar.
- [ ] Controleer op een klein scherm (320 × 568), een gangbaar mobiel formaat (393 × 852) en met verminderde beweging. Voer de productiebuild uit.

## Extra controles zodra de nieuwe routes bestaan

- [ ] Een app verschijnt zonder kaartpin. Bij uitsluitend online resultaten blijven de resultaten bereikbaar. Het weglaten van afstand, contactknoppen of reviews laat geen lege rij achter.
- [ ] Na 131 kan de gebruiker het bericht kopiëren of delen. Na 132 blijven datum en duur bewaard bij terugkeer uit 140.
- [ ] Na 231 zijn de nieuwe gegevens ook zichtbaar in het ticket van 230. ‘Toch laten repareren’ behoudt de sessie.
- [ ] Een hervat bezoek opent de juiste richting, ook als dezelfde aanbieder in twee richtingen voorkomt.
