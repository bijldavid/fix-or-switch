# Herstructurering in kleine stappen

[Projectcontext](../PROJECT_CONTEXT.md) · [Flows en ontwerpverschillen](USER_FLOWS.md) · [Componenten](COMPONENTS.md) · [Gegevens](DATA_STRUCTURE.md)

## 1. Afgerond · reparatieflow herstructureren

De drie reparatiepagina’s gebruiken de [gedeelde componenten](COMPONENTS.md). De routes, layouts en transities zijn behouden. Geschiedenis en favorieten onderscheiden nu de richting en kunnen ook de oude gegevens lezen.

Bij de herstructurering van 12 december 2026 zijn in lokaal Chrome op 393 × 852 en 320 × 568 pixels de drie paneelstanden, filters, boven- en onderkant van de detailpagina en Reviews vergeleken met de oorspronkelijke app. De veertien schermbeelden kwamen overeen. De controles hieronder zijn bedoeld om bij volgende wijzigingen te herhalen.

## 2. Afgerond · lenen en kopen aansluiten

**Lenen of huren** opent het aanbod via ‘Zelf op zoek gaan’. **Tweedehands kopen** en **Nieuw kopen** openen direct het gedeelde overzicht. Gebruik De Gereedschapsbank en Marktplaats of GAMMA en Bol om de verschillen tussen winkels en apps te controleren.

## 3. Afgerond · Zelf repareren

**Zelf repareren** laat gebruikers ontbrekende gegevens aanvullen, bronnen filteren en via de accumelding overstappen naar een reparateur. De kaartjes gebruiken voorlopig iconen als tijdelijke afbeeldingen.

## Controlelijst voor de bestaande app

- [ ] Kies in stap 2 drie voorkeuren. Bij 3/3 zijn alleen de gekozen kaarten nog actief. Maak één keuze ongedaan en kies een andere. Teruggaan behoudt de keuzes en overslaan wist ze.
- [ ] Stap 4 begint met Nederland in beeld. Tik op de locatieknop of typ drie tekens. De kaart zoomt één keer in op Amsterdam, de stip verschijnt en ‘Aan de slag!’ wordt actief. Spaties tellen niet mee. Wis de keuze of ga terug naar twee tekens om Nederland weer te zien.
- [ ] Tik een gekozen profielfoto, reparatievoorkeur of leenduur opnieuw aan om de keuze te wissen. Controleer ook met de spatiebalk. Bij een filter zoals ‘Gratis’ wordt ‘Alles’ weer actief.
- [ ] Zoeken en annuleren werken met toetsenbord en aanraking. Ook Waterkoker opent de boormachine. De zoekgeschiedenis houdt de werkelijke zoekterm.
- [ ] Kies Gereedschap en typ ‘telefoon’. De suggestie Telefoon verschijnt boven de volledige categorie Gereedschap. Na annuleren en opnieuw openen zijn het zoekveld en de categoriekeuze leeg.
- [ ] Bij ‘kapot’ verschijnen vijf suggesties. Bij vervangen of nog geen bezit verschijnen drie. Het potlood opent Situatie met de eerder ingevulde waarden.
- [ ] Home → Situatie animeert de hele layout. Situatie → Suggesties breidt het ticket uit. Richting het overzicht blijft het ticket staan. Detail en Reviews wisselen onder één vaste header.
- [ ] Controleer voor- en achteruit navigeren en een directe link naar Reviews. De naam van de aanbieder klopt. Een nieuwe pagina begint bovenaan, ook na scrollen op de vorige.
- [ ] Alle zes reparateurs zijn bereikbaar via lijst en kaart. Dezelfde filters sturen beide aan. Een weggefilterde selectie verdwijnt ook uit de popup.
- [ ] Controleer op alle vier de kaarten dat filters alleen de lijst en grote blauwe stippen aanpassen. Tik op een kleine stip en wissel via de popup van richting. In het nieuwe overzicht is dezelfde locatie geselecteerd.
- [ ] Test volledig open, ingeklapt met selectie en ingeklapt zonder selectie. Met selectie blijft de hele blauwe rand zichtbaar, ook bij het laatste resultaat, met 1rem extra onderruimte. Zonder selectie blijft 0,75rem van de bovenkant van een kaart zichtbaar.
- [ ] De gradient reageert op scrollen. De kaartpopup toont een volledige steromtrek met gedeeltelijke vulling. Een filter of snelle wissel van locatie laat geen oude selectie achter.
- [ ] De detailpagina heeft een hartje, zes praktische rijen en de juiste contactacties. Reviews zijn sorteerbaar. Ongeldige slugs geven een 404. Eerdere bezoeken en favorieten blijven leesbaar.
- [ ] Controleer op een klein scherm (320 × 568), een gangbaar mobiel formaat (393 × 852) en met verminderde beweging. Voer de productiebuild uit.

## Extra controles zodra de nieuwe routes bestaan

- [ ] Een app verschijnt zonder kaartpin. Bij uitsluitend online resultaten blijven de resultaten bereikbaar. Het weglaten van afstand, contactknoppen of reviews laat geen lege rij achter.
- [ ] Deel bij 131 het bericht via de knop onder het voorbeeld in de witte kaart. Zonder deelmenu kopieert de knop het bericht. Controleer ook annuleren en de melding na kopiëren.
- [ ] Wissel op een iPhone in Safari een paar keer tussen 131 en 132. De ruimte boven de knoppen blijft 2rem. Controleer dit ook na het sluiten van het toetsenbord.
- [ ] Na 132 blijven datum en duur bewaard bij terugkeer uit 140. Ook een gewiste duur blijft leeg.
- [ ] Na 231 zijn de nieuwe gegevens ook zichtbaar in het ticket van 230. ‘Toch laten repareren’ behoudt de sessie.
- [ ] Een hervat bezoek opent de juiste richting, ook als dezelfde aanbieder in twee richtingen voorkomt.
