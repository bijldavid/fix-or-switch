# Hoe werkt Impact in Fix or Switch?

[Projectcontext](../PROJECT_CONTEXT.md) · [Gebruikersroutes](USER_FLOWS.md) · [Gegevensmodel](DATA_STRUCTURE.md)

*Werking van het prototype op 22 december 2026.*

Een bezoek aan een reparateur in de app vertelt ons dat iemand een mogelijkheid heeft bekeken. Of de reparatie daarna echt is uitgevoerd, weet alleen de gebruiker. Met **Impact** kan diegene de uitkomst achteraf vastleggen, ook als de uiteindelijke keuze afwijkt van wat er in de app is bekeken.

**Alleen opgeslagen keuzes tellen mee.** De verdeling in de donut volgt rechtstreeks uit wat de gebruiker vastlegt. De milieu- en geldbedragen zijn vergelijkingen met een fictief nieuw gekocht product. Ze bewijzen dus niet dat iemand daadwerkelijk een aankoop, uitstoot of uitgave heeft vermeden.

## 1. Wat moet ik invullen om iets te zien?

| Gewenst resultaat | Wat heeft de app nodig? | Wat zie je als dat ontbreekt? |
| --- | --- | --- |
| Een keuze in de donut | Een product uit de catalogus, één keuze en een druk op **Keuze opslaan**. | Een neutrale ring met vijf gelijke stukken en ‘Nog geen keuzes vastgelegd’. |
| Een milieuschatting | Een opgeslagen alternatief voor nieuw kopen. Ook **Niet gekocht** telt mee. Prijs en merk mogen leeg blijven. | ‘Nog geen schatting’ en een streepje bij de autokilometers. |
| Een financiële vergelijking | Een reparatie, leen- of huuractie of tweedehands aankoop met een ingevuld bedrag. Vul bij gratis **0** in. | ‘Nog geen schatting’ met lege balken voor de uitgaven en de nieuwprijs. |
| Een specifiekere nieuwprijs | Een merk of model waarvoor het gekozen product een voorbeeldprijs heeft. | De app gebruikt de prijs van het product of de categorie. |

Datum en aanbieder zijn altijd optioneel. De app vraagt niet of de gebruiker anders iets nieuws had gekocht. Nieuw kopen is voor alle schattingen het vaste vergelijkingspunt.

## 2. Van een bezoek naar een keuze

De gebruiker opent **Impact** via de onderste navigatie. Na een reset zijn er vijf voorbeeldsessies en nul vastgelegde keuzes. Dat verschil is ook zichtbaar op Home. **Jouw vooruitgang** telt zoekitems, sessies, bekeken bedrijven en favorieten. Deze aantallen hebben geen invloed op Impact.

### Wanneer ontstaat een sessie?

Het openen van een detailpagina van een aanbieder bij **Laten repareren**, **Lenen / huren**, **Tweedehands kopen** of **Nieuw kopen** legt een bezoek vast. Het bekijken van een zoekresultaat, het versturen van een leenbericht of het openen van een externe reparatiehandleiding levert op zichzelf geen vastgelegde uitkomst op. Voor zelf repareren kan iemand altijd handmatig een keuze toevoegen.

De geschiedenis bewaart de oplossingsrichting, aanbieder, het product en het bezoekmoment. Ingevulde gegevens uit Situatie reizen mee, waaronder merk of model, defect, frequentie en overige toelichting. Bij lenen kunnen ook de leendatum en duur meegaan. Impact gebruikt hiervan maar een deel.

De combinatie **bekeken richting + aanbieder + product** bepaalt of het om dezelfde sessie gaat. Nog eens hetzelfde product bij dezelfde aanbieder in dezelfde richting bekijken zet dat bezoek opnieuw bovenaan. De bezoekdatum is geen onderdeel van de koppeling. Wie twee afzonderlijke gebeurtenissen wil registreren, kan de tweede handmatig toevoegen.

### Waar kan ik een keuze toevoegen?

1. **Impact → Voeg een keuze toe.** Zoek op productnaam of kies een product uit de recente zoekopdrachten of een categorie. De gebruiker kiest zelf het product en de uitkomst. Een handmatige keuze blijft losstaan van eerdere sessies, ook als de gegevens overeenkomen.
2. **Impact → Hoe is het afgelopen?** Hier staan maximaal drie recente sessies zonder gekoppelde uitkomst. Tik op een kaart met een plus om het formulier te openen. Na opslaan vervalt die suggestie en schuift het volgende openstaande bezoek door. Zonder openstaande bezoeken verdwijnt de sectie.
3. **Sessies → Wat heb je uiteindelijk gedaan?** Het onderste gedeelte van een sessiekaart opent hetzelfde formulier. Het bovenste gedeelte opent de bekeken aanbieder. Bij een gekoppelde keuze verschijnt onderaan **Keuze vastgelegd** met de daadwerkelijke uitkomst. Via die regel kan de gebruiker de keuze aanpassen.

De tweede en derde route gebruiken dezelfde koppeling. De filters op de pagina Sessies veranderen de suggesties en totalen van Impact niet.

## 3. Wat vult de app al in?

Alle routes openen hetzelfde formulier. Bij een sessie toont het ticket bovenaan het product, de eerdere bezoekdatum, de bekeken richting en de aanbieder. Dat ticket blijft de oorspronkelijke situatie beschrijven als de gebruiker in het formulier iets anders kiest.

| Veld | Handmatig toevoegen | Vanuit een sessie | Gebruik |
| --- | --- | --- | --- |
| Product | Zelf selecteren uit de catalogus. | Staat vast op het ticket. | Verplicht. Bepaalt de basiswaarden voor prijs en uitstoot. |
| Welke keuze heb je gemaakt? | Geen voorselectie. | Bekeken richting is alvast geselecteerd. | Verplicht. Eén keuze tegelijk. Nogmaals aantikken maakt de selectie leeg. |
| Merk of model | Leeg. Bij focus verschijnen suggesties die meefilteren tijdens het typen. | Bij een leeg veld werken de suggesties meteen. Staat er al een merk of model, dan verschijnen ze pas zodra de gebruiker de hele tekst wist. | Kan de nieuwprijs verfijnen. Verandert de uitstoot niet. |
| Datum | Leeg. | Standaard vandaag, ook als het bezoek gisteren was. | Datum van de uitkomst. Mag worden gewijzigd of gewist. |
| Wat heb je betaald? | Leeg. | Leeg, ook als de aanbieder een prijs toonde. | Werkelijke uitgave volgens de gebruiker. Alleen nodig voor de financiële vergelijking. |
| Waar heb je dit gedaan? | Leeg. | Naam van de bekeken aanbieder. | Bewerkbare toelichting. Heeft geen invloed op de berekening. |

**De gebruiker bevestigt de uitkomst door op te slaan.** Bij een sessie kan dat direct als de voorselectie klopt. Alleen het formulier openen, iets aanklikken of teruggaan maakt geen registratie.

Een paar details zijn belangrijk bij het invullen.

- Bij een ander product in het handmatige formulier wordt het vorige merk of model gewist. Vrije tekst is toegestaan voor merk of model. Voor het product zelf moet een catalogusitem gekozen zijn.
- Bij een andere oplossingsrichting verdwijnt de eerder ingevulde aanbieder. Bij terugkeer naar de bekeken richting komt de oorspronkelijke aanbieder weer terug. Een ingevuld bedrag blijft staan zolang de nieuwe keuze ook een bedrag toestaat.
- Bij **Niet gekocht** verdwijnen aanbieder en bedrag en worden beide gewist. Merk of model en datum blijven beschikbaar.
- Het bedrag mag leeg zijn of een niet-negatief getal met maximaal twee decimalen, bijvoorbeeld `12`, `12,50` of `12.50`. Een ongeldig bedrag blokkeert opslaan. Een lege invoer betekent onbekend, ook als de tijdelijke voorbeeldtekst ‘0,00’ toont.
- De app neemt geen tarieven, borg, leenduur, defectomschrijving, afstand, gebruiksfrequentie, favorieten of onboardingvoorkeuren mee in de berekeningen.

## 4. Hoe komen de drie visualisaties tot stand?

Na opslaan opent **Jouw keuzes**. De gebruiker kan horizontaal swipen, de pijlen of stippen gebruiken en met de pijltjestoetsen navigeren. De kaarten onder de carrousel tonen steeds de gegevens die bij de actieve grafiek horen.

### Jouw keuzes

Iedere registratie telt precies één keer. Het bedrag, het merk en de datum veranderen het gewicht in de donut niet. De legenda rechtsboven toont alle zes categorieën, ook die met nul keuzes. De vijf grijze delen in de lege ring zijn alleen een visuele aanduiding.

| Opgeslagen keuze | Kleur | Fictief vermeden aandeel t.o.v. nieuw | Financiële vergelijking |
| --- | --- | ---: | --- |
| Laten repareren | Paars | 70% | Met bedrag |
| Zelf repareren | Rood | 80% | Met bedrag |
| Lenen / huren | Geel | 90% | Met bedrag |
| Tweedehands kopen | Groen | 60% | Met bedrag |
| Nieuw kopen | Lichtblauw | Geen schatting | Geen schatting |
| Niet gekocht | Donkerblauw | 100% | Geen aankoopbedrag |

Eén gebruikte categorie vult de hele ring. Bij meerdere categorieën verdeelt de app de ring naar aantallen, met kleine openingen tussen de segmenten. Het totaal staat in het midden. De kaarten tonen per product de kleur, keuze en eventuele datum.

### Milieu-impact

De app zoekt de fictieve uitstoot van een nieuw exemplaar van het product op. Heeft het product geen eigen waarde, dan gebruikt de app de waarde van de categorie. De uitkomst hierboven bepaalt welk vast percentage daarvan meetelt.

**Geschatte vermeden uitstoot per keuze = uitstoot van een nieuw product × percentage uit de tabel.**

De app rondt elke uitkomst af op één decimaal in kilogram CO₂-equivalent (CO₂e) en telt deze resultaten op. Voor de vergelijking met autorijden vermenigvuldigt de app het totaal met **5 km per kg CO₂e** en rondt af op hele kilometers. De vergelijking gaat alleen over uitstoot. De gebruiker heeft die kilometers niet aantoonbaar minder gereden.

De kaarten laten het percentage en de basiswaarde zien. De infoknop licht de vergelijking toe. Omdat alle percentages positief zijn, kan dit model geen extra uitstoot door bijvoorbeeld transport, onderdelen of een korte levensduur laten zien.

### Financiële besparing

De app zoekt per keuze een fictieve nieuwprijs in deze volgorde.

1. Een herkenbare naam of modelaanduiding binnen het gekozen product. Hoofdletters, spaties en leestekens worden bij de vergelijking genegeerd.
2. Een herkend merk met precies één voorbeeldprijs voor dat product. Zo kan ‘Bosch EasyDrill’ uit de voorbeeldsessie de prijs van de Bosch EasyDrill 18V-40 gebruiken.
3. De algemene prijs van het product en, als die ontbreekt, de prijs van de categorie.

Suggesties helpen bij het typen. Niet elk voorgesteld merk heeft een eigen prijs. De gebruiker kan ook zelf tekst invullen. De app zoekt geen actuele winkelprijzen op.

**Verschil per keuze = geschatte nieuwprijs − ingevuld bedrag.**

De app rekent in hele centen. Een positieve uitkomst verschijnt groen op de kaart, een negatieve rood en nul neutraal. De twee balken vergelijken de som van de ingevoerde bedragen met de som van de bijbehorende nieuwprijzen. Alleen keuzes die financieel meetellen komen in beide sommen. Bij een negatief totaal toont de app hoeveel er meer is betaald.

**Nieuw kopen** telt alleen mee in de donut, ook als er een bedrag is ingevuld. **Niet gekocht** telt mee voor het milieu, maar levert geen geldbedrag op. De app boekt een niet gedane aankoop dus niet automatisch als financiële besparing.

## 5. Rekenvoorbeeld voor een demo

Begin met een lege Impact-pagina. De drie onderstaande registraties laten zien waarom het aantal keuzes per grafiek kan verschillen.

| Stap | Wat doet de gebruiker? | Milieu-impact van die keuze | Financieel verschil van die keuze |
| --- | --- | ---: | ---: |
| 1 | Open de boormachine bij Toolfix Amsterdam. Laat **Laten repareren** en **Bosch EasyDrill** staan. Vul € 30 in en sla op. | 24 × 70% = 16,8 kg CO₂e | € 109 − € 30 = +€ 79 |
| 2 | Voeg handmatig een **Waterkoker** toe. Kies **Lenen / huren**, laat merk en bedrag leeg en sla op. | 9 × 90% = 8,1 kg CO₂e | Onbekend, telt niet mee |
| 3 | Voeg handmatig een **Laptop** toe. Kies **Tweedehands kopen**, vul **Lenovo IdeaPad** en € 650 in en sla op. | 220 × 60% = 132 kg CO₂e | € 599 − € 650 = −€ 51 |

De donut toont **3 keuzes** in drie gelijke delen. De milieuschatting is **156,9 kg CO₂e**, vergelijkbaar met **785 km** autorijden volgens de demo. De financiële balken tonen **€ 680 betaald** en **€ 708 nieuwprijs**. Het verschil is **€ 28 mogelijk bespaard**.

Open daarna de waterkoker en vul **€ 0** in. De algemene nieuwprijs van € 35 telt nu mee. Het financiële verschil stijgt naar **€ 63**. De donut en milieuschatting blijven gelijk.

## 6. Terugkijken, aanpassen en verwijderen

- De lijst toont eerst de vijf laatst toegevoegde keuzes. **Meer tonen** en **Minder tonen** veranderen alleen de lengte van de lijst. Alle registraties tellen mee voor de relevante totalen. De ingevulde datum bepaalt de volgorde niet.
- Als een kaart voor de gekozen grafiek geen uitkomst heeft, staat er **Telt niet mee** met een reden, zoals ‘Geen bedrag ingevuld’ of ‘Nieuw gekocht’.
- Tik op een kaart om het formulier met de opgeslagen waarden te openen. Wijzigen behoudt de positie van de kaart en de oorspronkelijke sessiekoppeling. Een bewerkt merk of een andere aanbieder overschrijft de eerdere sessie niet.
- **Keuze verwijderen** vraagt om bevestiging. Na verwijderen blijft de oorspronkelijke sessie bestaan. Ze kan weer tussen de drie suggesties verschijnen en is ook vanuit Sessies opnieuw beschikbaar.
- Na opslaan, aanpassen of verwijderen opent de eerste grafiek met de bijgewerkte totalen. De terugknop zonder opslaan gaat naar het vorige overzicht.

## 7. Wat is echt, wat is fictief en wat blijft bewaard?

| Onderdeel | Betekenis in het prototype |
| --- | --- |
| Eigen invoer | De gebruiker rapporteert zelf de keuze en eventuele uitgave. De app controleert geen bonnen, transacties of uitgevoerde reparaties bij aanbieders. |
| Geschiedenis | De vijf eerste bezoeken zijn voorbeelddata. Nieuwe bezoeken volgen uit navigatie in het prototype. De reguliere zoekroute vanaf Home gebruikt voor de demo de vaste boormachine. Bij handmatig toevoegen in Impact kan de gebruiker wel andere catalogusproducten vastleggen. |
| Berekeningen | Tellingen, verdelingen, optellingen en verschillen reageren daadwerkelijk op de opgeslagen gegevens. Nieuwprijzen, uitstootwaarden, percentages en de vergelijking met autorijden zijn verzonnen voor de demo. Er is geen externe prijsbron, levenscyclusanalyse of meting. |
| Opslag | De browser bewaart keuzes en bezoeken tijdens navigatie in hetzelfde tabblad. Er is geen accountopslag, synchronisatie tussen apparaten of backend voor Impact. |

**Een gewone refresh reset de demo al.** Bij herladen wist de app de eigen gegevens uit `sessionStorage`, ook de keuzes, bezoeken, zoekgeschiedenis en favorieten. De voorbeeldsessies keren terug en Impact begint leeg. Een harde refresh heeft hetzelfde effect. Als de browser lokale opslag blokkeert of opslaan mislukt, toont de app een foutmelding.

### Welke gegevens bewaart de browser?

Onder `fix-or-switch:impact-choices` staat per keuze een unieke identificatie, het product, de gekozen uitkomst, het merk of model, de datum, het betaalde bedrag in centen en de aanbieder. Een leeg bedrag wordt opgeslagen als `null`, gratis als `0`.

Bij een gekoppelde keuze bewaart de app daarnaast de oorspronkelijke richting, de identificatie van de aanbieder, het product, het bezoekmoment en het toen ingevulde merk of model. Zo kan het formulier het oorspronkelijke ticket en de latere keuze naast elkaar tonen. De volledige bezoekgeschiedenis staat apart onder `fix-or-switch:visits`.

De grafieken worden telkens opnieuw berekend uit de opgeslagen keuzes en de huidige voorbeeldwaarden. Een wijziging in de prijstabel zou dus ook de schatting voor een eerder opgeslagen keuze veranderen.

### Waar staat de werking in de code?

| Onderdeel | Bestanden |
| --- | --- |
| Overzicht, formulierroute en Sessies | [Impact](../app/pages/impact/index.vue), [Keuze](../app/pages/impact/keuze.vue), [Sessies](../app/pages/sessies.vue) |
| Product zoeken, invoer en validatie | [ProductPicker](../app/components/impact/ProductPicker.vue), [ChoiceForm](../app/components/impact/ChoiceForm.vue), [zoekcatalogus](../app/data/search-items.js) |
| Sessiegegevens en koppeling | [Bezoekgeschiedenis](../app/composables/useProviderHistory.js), [voorbeeldsessies en selectie](../app/data/session-history.js) |
| Uitstoot, prijzen en rekenregels | [Basiswaarden en berekeningen](../app/data/impact.js), [merken en modellen](../app/data/product-models.js) |
| Grafieken en kaarten | [Carousel](../app/components/impact/Carousel.vue), [Donut](../app/components/impact/Donut.vue), [ChoiceList](../app/components/impact/ChoiceList.vue) |
| Opslag en reset | [Keuzes](../app/composables/useImpactChoices.js), [demo-reset](../app/plugins/reset-demo.client.js) |
| Controles | [Rekenregels](../tests/impact.test.js), [sessiekoppeling](../tests/session-history.test.js) |
