# Van zoekopdracht naar oplossing

[Fix or Switch](../README.md) · [Componenten](COMPONENTS.md) · [Gegevens](DATA_STRUCTURE.md) · [Stappenplan](ROADMAP.md)

De drie cijfers in `design/` staan voor **flow, scherm en variant**. Zo zijn 130, 131 en 132 drie toestanden van één keuze. De nummering bepaalt geen klikvolgorde. Bij ontbrekende informatie kan 231 bijvoorbeeld vóór 230 komen.

## Overzicht van het ontwerp

Iedere nieuwe sessie doorloopt dezelfde basis. Na Suggesties kiest de gebruiker één van de beschikbare richtingen. Laten repareren, Lenen of huren, Tweedehands kopen en Nieuw kopen werken tot en met de aanbiederspagina’s. Zelf repareren opent handleidingen en video’s in een nieuw tabblad.

```mermaid
flowchart TD
    H["Home en zoeken"] --> S["Situatie"]
    S --> K["Suggesties"]
    K --> R["Laten repareren"]
    K --> L["Lenen of huren"]
    K --> Z["Zelf repareren"]
    K --> T["Tweedehands kopen"]
    K --> N["Nieuw kopen"]
    L --> B["Bericht maken, kopiëren of delen"]
    L --> D["Zelf zoeken met datum en duur"]
    D --> O["Aanbieders op kaart en in lijst"]
    R --> O
    T --> O
    N --> O
    O --> P["Fysieke locatie"]
    O --> A["Online aanbieder"]
    P --> V["Reviews indien beschikbaar"]
    A --> E["Extern zoeken of app openen"]
    Z --> I{"Voldoende informatie?"}
    I -->|Nee| F["Informatie aanvullen"]
    I -->|Ja| G["Handleidingen en video's"]
    F --> G
    G -->|Toch laten repareren| R
```

Het overzicht in het diagram is één gedeelde weergave. Elke richting behoudt zijn eigen URL, aanbod en filters. Bij repareren staan er nu uitsluitend fysieke locaties in de lijst.

Met het hartje op de detailpagina bewaar je een aanbieder onder **Profiel › Favorieten**. Daar staan winkels, reparateurs, uitleenpunten en apps bij elkaar, met de laatst bewaarde bovenaan. Een aanbieder opnieuw bekijken verandert die volgorde niet. Tik nogmaals op het hartje om de aanbieder uit de lijst te halen.

## Ontwerpschermen

| Nummer(s) | Wat de gebruiker ziet of doet | Betekenis voor de opbouw |
| --- | --- | --- |
| 005 | Home met twee zoekknoppen | Beide openen de zoekweergave en selecteren alvast de bijbehorende situatie. De oude Home is bereikbaar via `/home?layout=classic`. |
| 000, 001, 002 | Oorspronkelijke Home, zoeken met een horizontale rij categorieën en maximaal vier recente zoektermen | Tijdens het typen vervangen suggesties uit de hele catalogus de zoekgeschiedenis. Annuleren sluit het zoekscherm en wist de invoer en categoriekeuze. |
| 003, 004 | Gekozen categorie met het aantal items en alle producten in twee kolommen | Tik nogmaals op de categorie om de selectie op te heffen. Tijdens het typen verschijnen de zoeksuggesties boven de volledige categorie. |
| 010, 011, 110 | Situatie en gebruiksfrequentie | Kies ‘Er is iets kapot’ of ‘Ik heb iets nodig’. Alleen bij een defect verschijnen de velden voor merk en probleem. De keuze van Home is aanpasbaar. |
| 020, 120, 220, 221, 320, 420 | Suggesties met uiteenlopende tickets, volgorde en labels | Eén pagina. 221 toont ontbrekende informatie. 320 en 420 delen dezelfde koopkeuzes. |
| 030 | Reparateurs op kaart en in lijst | Afstand, prijs en snelheid. Het huidige inklapgedrag en filtermenu blijven leidend. |
| 040, 050 | Reparateur en reviews | Detail met contactacties, praktische informatie en een link naar beoordelingen. |
| 130 | Keuze tussen iemand vragen en zelf zoeken | Begin van Lenen of huren. De gebruiker hoeft nog geen aanbieder te kiezen. |
| 131 | Wanneer en waarvoor, met een voorbeeldbericht | Kopiëren of delen kan de flow afronden. Er volgt geen verplichte kaartstap. |
| 132 | Datum en leenduur kiezen | Deze tak leidt naar 140. Bewaar de keuzes bij terugkeer uit het overzicht. |
| 140 | Uitleenpunten en deelplatforms | Lijst met locaties en apps. Filters voor type, afstand, prijs en leenperiode. |
| 150, 151 | Hetzelfde fysieke uitleenpunt met twee mogelijke hoofdacties | Beschikbaarheid navragen of assortiment openen. Eén detailroute met een locatiekaart. |
| 152 | Peerby | Compacte kop met een directe link naar de Nederlandse App Store. Geen lokale kaartpin. |
| 230, 231 | Hulpbronnen of eerst meer informatie vragen | Bij een ontbrekend veld toont 231 het formulier met de bekende waarden. Het ticket werkt direct bij. Na verzenden of bij twee vooraf ingevulde velden toont 230 de bronnen met filters voor type en moeilijkheid. De waarschuwing biedt een overstap naar Laten repareren. |
| 330, 340, 341 | Tweedehands overzicht, fysieke winkel en Marktplaats | Filter op type, afstand en prijs. Toon informatie over onder meer garantie en assortiment. |
| 430, 440, 441 | Nieuw overzicht, fysieke winkel en online winkel | Dezelfde opbouw als tweedehands, met eigen aanbod, prijzen, argumenten en garanties. |
| 500, 501 | Impact zonder en met keuzes | Onder ‘Leg een keuze vast’ staat eerst een lege kaart. Na de eerste registratie tonen de kaarten per keuze de uitkomst, vermeden uitstoot of financiële gegevens van de actieve slide. Bij lenen en huren toont de financiële kaart de kosten van tijdelijk gebruik. |
| 510, 511 | Een product kiezen en de uitkomst vastleggen | Via ‘Leg een keuze vast’ kies je een openstaande sessie of een product uit de catalogus. Bij een sessie is de bekeken optie alvast geselecteerd. Alleen product en uitkomst zijn verplicht. Na opslaan of verwijderen opent de eerste slide van Impact. |

## Welke keuzes staan nog open?

- **Suggesties.** De code gebruikt de situatie om opties te tonen. De ontwerpen suggereren ook een andere volgorde bij een koopwens. Uit 320 en 420 volgt geen vaste regel voor het interpreteren van vrije tekst. Houd de huidige volgorde aan tot daar een expliciete keuze over is.
- **Lenen.** Gebruik voor 150 en 151 voorlopig de actie die bij de aanbieder is opgegeven. De ontwerpen geven geen betrouwbare bron voor actuele voorraad. Een assortiment kunnen bekijken zegt op zichzelf niets over beschikbaarheid op de gekozen datum.

## Verschillen die bij de uitwerking aandacht verdienen

De nummering is consistent. De punten hieronder gaan over inhoud of gedrag. Ze blokkeren de herstructurering niet.

| Schermen | Wat opvalt | Voorstel voor de uitwerking |
| --- | --- | --- |
| 030, 040, 050 | In 030 lijken de logo's van Toolfix en RepairLab verwisseld. In 040 staat bovenaan 4,8 en bij Reviews 4,5. | Blijf logo en score uit het huidige bedrijfsrecord halen. Behoud op de detailpagina alleen het hartje naast de titel. |
| 110, 120 | Bij ‘Ik heb nog geen boormachine’ is op 110 nog een veld voor schade zichtbaar. Dat past bij het andere scenario. | Behoud de huidige voorwaardelijke velden. Vraag alleen bij een defect naar schade. |
| 120, 130, 150–152 | Het ticket zegt ‘Eenmalig’. De uitleg spreekt op meerdere plekken over ‘af en toe’. | Leid de motivatie af van dezelfde frequentie als het ticket. |
| 140, 150, 151 | Blue Thumb vraagt volgens het kaartje geen borg en volgens beide details €10. ‘Direct beschikbaar’ op 140 botst ook met de onbekende voorraad op 150. | Kies één borgbedrag voor hetzelfde aanbod. Toon ‘Direct beschikbaar’ alleen bij een bevestigde beschikbaarheid. ‘Open’ beschrijft de openingstijden. |
| 320 → 330 en 420 → 430 | De vergelijking tussen nieuw en tweedehands verdwijnt uit het ticket. Er verschijnt een accuprobleem. | Houd dezelfde sessie aan, tenzij de gebruiker zelf de situatie bewerkt. |
| 340, 341 | De fysieke tweedehandswinkel heet in de praktische info nog een ‘Fysiek leenpunt’. De beschrijving van Marktplaats noemt De Gereedschapsbank. | Gebruik type en beschrijving van het gekozen aanbod. |

## Van richting wisselen op de kaart

Grote blauwe stippen tonen de fysieke locaties uit de gefilterde lijst. Kleine stippen tonen locaties uit de andere richtingen en blijven zichtbaar als de gebruiker de lijst filtert. Online aanbieders en de handleidingen van Zelf repareren hebben geen kaartpin.

Wie bij Laten repareren een uitleenpunt om de hoek ziet, kan op de kleine stip tikken om de locatie te bekijken. Pas na een tik op de knop in de popup opent het leenoverzicht (`/lenen-huren/aanbod`) met dat uitleenpunt geselecteerd. Zo werkt de overstap ook voor de andere richtingen.
