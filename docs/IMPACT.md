# Hoe werkt Impact in Fix or Switch?

[Fix or Switch](../README.md) · [Gebruikersroutes](USER_FLOWS.md) · [Gegevensmodel](DATA_STRUCTURE.md)

*Werking van het prototype op 30 december 2026.*

Een bezoek aan een reparateur in de app vertelt ons dat iemand een mogelijkheid heeft bekeken. Of de reparatie daarna echt is uitgevoerd, weet alleen de gebruiker. Met **Impact** kan diegene de uitkomst achteraf vastleggen, ook als de uiteindelijke keuze afwijkt van wat er in de app is bekeken.

**Alleen opgeslagen keuzes tellen mee.** De verdeling in de donut volgt rechtstreeks uit wat de gebruiker vastlegt. De milieu- en geldbedragen zijn vergelijkingen met een fictief nieuw gekocht product. Ze bewijzen dus niet dat iemand daadwerkelijk een aankoop, uitstoot of uitgave heeft vermeden.

## 1. Wat moet ik invullen om iets te zien?

| Gewenst resultaat | Wat heeft de app nodig? | Wat zie je als dat ontbreekt? |
| --- | --- | --- |
| Een keuze in de donut | Een product uit de catalogus, één keuze en een druk op **Keuze opslaan**. | Een neutrale ring met vijf gelijke stukken en ‘Nog geen keuzes vastgelegd’. |
| Een milieuschatting | Een vastgelegde reparatie, leen- of huuractie of tweedehands aankoop. Prijs en merk mogen leeg blijven. | ‘Nog geen schatting’ en een streepje bij de autokilometers. |
| Een financiële besparing | Een reparatie of tweedehands aankoop met een ingevuld bedrag. Vul bij gratis **0** in. | ‘Nog geen schatting’. |
| Geleend of gehuurd | Minstens één keer lenen of huren. Vul bij gratis **0** in. | Bij een leeg bedrag toont de kaart ‘Geen bedrag ingevuld’. |
| Een specifiekere nieuwprijs | Een merk of model waarvoor het gekozen product een voorbeeldprijs heeft. | De app gebruikt de prijs van het product of de categorie. |

Datum en aanbieder zijn altijd optioneel. De app vraagt niet of de gebruiker anders iets nieuws had gekocht. Nieuw kopen is voor alle schattingen het vaste vergelijkingspunt.

## 2. Van een bezoek naar een keuze

De gebruiker opent **Impact** via de onderste navigatie. Na een reset zijn er vijf voorbeeldsessies en nul vastgelegde keuzes. Onder **Vastgelegde keuzes** staat dan een lege kaart met de tekst ‘Hier verschijnen je keuzes zodra je er een vastlegt.’

Na de eerste registratie vermeldt **Jouw vooruitgang** op Home hoeveel keuzes er zijn vastgelegd. De vier tellers voor zoekitems, sessies, bekeken bedrijven en favorieten blijven losstaan van de berekeningen. De aparte demo met `?empty=1` blijft leeg.

### Wanneer ontstaat een sessie?

Het openen van een detailpagina van een aanbieder bij **Laten repareren**, **Lenen / huren**, **Tweedehands kopen** of **Nieuw kopen** legt een bezoek vast. Het bekijken van een zoekresultaat, het versturen van een leenbericht of het openen van een externe reparatiehandleiding levert op zichzelf geen vastgelegde uitkomst op. Voor zelf repareren kan iemand altijd handmatig een keuze toevoegen.

De geschiedenis bewaart de oplossingsrichting, aanbieder, het product en het bezoekmoment. Ingevulde gegevens uit Situatie reizen mee, waaronder merk of model, defect, frequentie en overige toelichting. Bij lenen kunnen ook de leendatum en duur meegaan. Impact gebruikt hiervan maar een deel.

Elke sessie heeft **één kaart**. Ga je terug en bekijk je een andere aanbieder, dan toont de kaart de laatst bekeken aanbieder, ook als je van richting wisselt. Open je een eerdere sessie, dan blijft een vastgelegde keuze eraan gekoppeld. Start je vanaf Home een nieuwe zoekopdracht, dan krijg je bij het eerste bezoek een aparte kaart, ook als je hetzelfde product bij dezelfde aanbieder bekijkt.

### Hoe leg ik een keuze vast?

Tik op **Leg een keuze vast**. Op **Impact › Keuze vastleggen** kies je eerst het product.

- **Uit je eerdere sessies** toont alle bezoeken zonder vastgelegde uitkomst. Tik op een kaart met een plus om het formulier te openen. Na opslaan verdwijnt die sessie uit de lijst. Als alle sessies een uitkomst hebben, verdwijnt de hele sectie.
- **Zoek een product** door een naam in te typen, een recente zoekopdracht te kiezen of een categorie te openen. Je kunt ook direct op een van de **Veelgekozen producten** tikken. Zo’n keuze blijft losstaan van eerdere sessies, ook als het product overeenkomt.

Vanuit **Sessies** opent **Wat heb je uiteindelijk gedaan?** direct het formulier voor dat bezoek. Na opslaan toont de sessiekaart **Keuze vastgelegd** met de uitkomst. Tik op die regel om de keuze aan te passen. De filters op de pagina Sessies veranderen de lijst met openstaande bezoeken en de totalen van Impact niet.

## 3. Wat vult de app al in?

Alle routes openen hetzelfde formulier. Bovenaan staan de productnaam en het icoon. Bij een sessie toont het ticket ook de bezoekdatum, de bekeken richting en de aanbieder. Dat ticket blijft de oorspronkelijke situatie beschrijven als de gebruiker in het formulier iets anders kiest.

Alleen het product en de uitkomst zijn verplicht. Onder de zes opties kun je het betaalde bedrag invullen. Klap **Extra informatie** open voor merk of model, datum en aanbieder.

| Veld | Handmatig toevoegen | Vanuit een sessie | Gebruik |
| --- | --- | --- | --- |
| Product | Gekozen op het vorige scherm. | Staat vast op het ticket. | Verplicht. Bepaalt de basiswaarden voor prijs en uitstoot. |
| Wat heb je uiteindelijk gedaan? | Geen voorselectie. | Bekeken richting is alvast geselecteerd. | Verplicht. Eén keuze tegelijk. Nogmaals aantikken maakt de selectie leeg. |
| Wat heb je betaald? | Leeg. | Leeg, ook als de aanbieder een prijs toonde. | Werkelijke uitgave volgens de gebruiker. Alleen nodig voor de financiële vergelijking. |
| Merk of model | Leeg. Bij focus verschijnen suggesties die meefilteren tijdens het typen. | Bij een leeg veld werken de suggesties meteen. Staat er al een merk of model, dan verschijnen ze pas zodra de gebruiker de hele tekst wist. | Kan de nieuwprijs verfijnen. Verandert de uitstoot niet. |
| Datum | Leeg. | Standaard vandaag, ook als het bezoek gisteren was. | Datum van de uitkomst. Mag worden gewijzigd of gewist. |
| Waar heb je dit gedaan? | Leeg. | Naam van de bekeken aanbieder. | Bewerkbare toelichting. Heeft geen invloed op de berekening. |

**De gebruiker bevestigt de uitkomst door op te slaan.** Bij een sessie kan dat direct als de voorselectie klopt. Alleen het formulier openen, iets aanklikken of teruggaan maakt geen registratie.

Een paar details zijn belangrijk bij het invullen.

- Bij een ander product in het handmatige formulier wordt het vorige merk of model gewist. Vrije tekst is toegestaan voor merk of model. Voor het product zelf moet een catalogusitem gekozen zijn.
- Bij een andere oplossingsrichting verdwijnt de eerder ingevulde aanbieder. Bij terugkeer naar de bekeken richting komt de oorspronkelijke aanbieder weer terug. Een ingevuld bedrag blijft staan zolang de nieuwe keuze ook een bedrag toestaat.
- Bij **Niet gekocht** verdwijnen het bedrag en de hele sectie **Extra informatie**. De app slaat voor deze keuze geen bedrag, merk, datum of aanbieder op.
- Het bedrag mag leeg zijn of een niet-negatief getal met maximaal twee decimalen, bijvoorbeeld `12`, `12,50` of `12.50`. Een lege invoer betekent onbekend. Vul `0` in als het gratis was. Corrigeer of wis een ongeldig bedrag om te kunnen opslaan.
- De app neemt geen tarieven, borg, leenduur, defectomschrijving, afstand, gebruiksfrequentie, favorieten of onboardingvoorkeuren mee in de berekeningen.

## 4. Hoe komen de drie visualisaties tot stand?

Na opslaan opent **Jouw keuzes**. De gebruiker kan horizontaal swipen, de pijlen of stippen gebruiken en met de pijltjestoetsen navigeren. De kaarten onder de carrousel tonen steeds de gegevens die bij de actieve grafiek horen.

### Jouw keuzes

Iedere registratie telt precies één keer. Het bedrag, het merk en de datum veranderen het gewicht in de donut niet. De legenda rechtsboven toont alle zes categorieën, ook die met nul keuzes. De vijf grijze delen in de lege ring zijn alleen een visuele aanduiding.

| Opgeslagen keuze | Kleur | Fictief vermeden aandeel t.o.v. nieuw | Financiële vergelijking |
| --- | --- | ---: | --- |
| Laten repareren | Paars | 70% | Met bedrag |
| Zelf repareren | Rood | 80% | Met bedrag |
| Lenen / huren | Geel | 90% | Alleen in het overzicht per keuze |
| Tweedehands kopen | Groen | 60% | Met bedrag |
| Nieuw kopen | Lichtblauw | Geen schatting | Geen schatting |
| Niet gekocht | Donkerblauw | Geen schatting | Geen schatting |

Eén gebruikte categorie vult de hele ring. Bij meerdere categorieën verdeelt de app de ring naar aantallen, met kleine openingen tussen de segmenten. Het totaal staat in het midden. De kaarten tonen per product de kleur, keuze en eventuele datum.

### Geschatte klimaatimpact

De app zoekt de fictieve uitstoot van een nieuw exemplaar van het product op. Heeft het product geen eigen waarde, dan gebruikt de app de waarde van de categorie. De uitkomst hierboven bepaalt welk vast percentage daarvan meetelt.

**Geschatte vermeden uitstoot per keuze = uitstoot van een nieuw product × percentage uit de tabel.**

De app rondt elke uitkomst af op één decimaal in kilogram CO₂-equivalent (CO₂e) en telt deze resultaten op. Voor de vergelijking met autorijden vermenigvuldigt de app het totaal met **5 km per kg CO₂e** en rondt af op hele kilometers. De vergelijking gaat alleen over uitstoot. De gebruiker heeft die kilometers niet aantoonbaar minder gereden.

Op de Impact-pagina ronden we de schattingen af op hele kilo’s en vanaf 100 km op tientallen kilometers. Onder 1 kg blijft één decimaal zichtbaar. De kaarten laten het percentage en de basiswaarde zien. De infoknop licht de vergelijking toe. Omdat alle percentages positief zijn, kan dit model geen extra uitstoot door bijvoorbeeld transport, onderdelen of een korte levensduur laten zien.

### Financiële impact

De app zoekt per keuze een fictieve nieuwprijs in deze volgorde.

1. Een herkenbare naam of modelaanduiding binnen het gekozen product. Hoofdletters, spaties en leestekens worden bij de vergelijking genegeerd.
2. Een herkend merk met precies één voorbeeldprijs voor dat product. Zo kan ‘Bosch EasyDrill’ uit de voorbeeldsessie de prijs van de Bosch EasyDrill 18V-40 gebruiken.
3. De algemene prijs van het product en, als die ontbreekt, de prijs van de categorie.

Suggesties helpen bij het typen. Niet elk voorgesteld merk heeft een eigen prijs. De gebruiker kan ook zelf tekst invullen. De app zoekt geen actuele winkelprijzen op.

**Besparing bij reparatie of tweedehands kopen = geschatte nieuwprijs − ingevuld bedrag.**

De app rekent in hele centen. De Impact-pagina toont geschatte verschillen in hele euro’s en markeert verschillen onder één euro met ‘< € 1’. Ingevulde bedragen blijven exact. Een positieve uitkomst verschijnt groen op de kaart, een negatieve rood en nul neutraal. Het bedrag bovenaan is de totale mogelijke besparing ten opzichte van nieuw kopen. Bij een negatief totaal toont de app hoeveel er meer is betaald.

De balken **Betaald** en **Nieuw (ca.)** vergelijken de totale kosten met de geschatte nieuwprijs. Alleen reparaties en tweedehands aankopen met een ingevuld bedrag tellen mee voor de grafiek en de besparing op Impact en Home.

#### Geleend of gehuurd

Bij lenen of huren kun je een product tijdelijk gebruiken zonder dat het van jou wordt. Daarom telt het prijsverschil niet mee als besparing. Onder **Financieel overzicht per keuze** toont de kaart ‘Geleend / gehuurd’ met het betaalde bedrag of ‘Geen bedrag ingevuld’.

**Nieuw kopen** en **Niet gekocht** tellen mee in de donut. Beide blijven buiten de milieu- en geldschattingen op Impact en Home, ook als er eerder een bedrag was opgeslagen. Bij **Niet gekocht** kan de gebruiker nog aan het twijfelen zijn.

## 5. Rekenvoorbeeld voor een demo

Begin met een lege Impact-pagina. Tik voor elke registratie op **Leg een keuze vast**. De drie onderstaande registraties laten zien waarom het aantal keuzes per grafiek kan verschillen.

| Stap | Wat doet de gebruiker? | Geschatte klimaatimpact van die keuze | Financieel verschil van die keuze |
| --- | --- | ---: | ---: |
| 1 | Kies onder **Uit je eerdere sessies** de boormachine bij Toolfix Amsterdam. Laat **Laten repareren** en **Bosch EasyDrill** staan. Vul € 30 in en sla op. | 24 × 70% = 16,8 kg CO₂e | € 109 − € 30 = +€ 79 |
| 2 | Tik onder **Veelgekozen producten** op **Waterkoker**. Kies **Lenen / huren**, laat merk en bedrag leeg en sla op. | 9 × 90% = 8,1 kg CO₂e | ‘Geleend / gehuurd’ en ‘Geen bedrag ingevuld’ |
| 3 | Zoek **Laptop** via het zoekveld. Kies **Tweedehands kopen** en vul € 650 in. Open **Extra informatie**, vul **Lenovo IdeaPad** in en sla op. | 220 × 60% = 132 kg CO₂e | € 599 − € 650 = −€ 51 |

De donut toont **3 keuzes** in drie gelijke delen. De slide rondt 156,9 kg CO₂e af op **157 kg CO₂e**, vergelijkbaar met **circa 790 km** autorijden volgens de demo. Bij **Financiële impact** zie je het verschil tussen € 708 nieuwprijs en € 680 betaald, dus **€ 28 mogelijk bespaard**.

Open daarna de waterkoker en vul **€ 0** in. Op de kaart van de waterkoker staat nu **€ 0,00 betaald**. De balken blijven gelijk. De besparing blijft **€ 28**. De donut en de milieuschatting blijven gelijk.

## 6. Terugkijken, aanpassen en verwijderen

- De lijst toont eerst de vijf laatst toegevoegde keuzes. **Meer tonen** en **Minder tonen** veranderen alleen de lengte van de lijst. Alle registraties tellen mee voor de relevante totalen. De ingevulde datum bepaalt de volgorde niet.
- Als een kaart voor de gekozen grafiek geen uitkomst heeft, staat er **Telt niet mee** met een reden, zoals ‘Geen bedrag ingevuld’ of ‘Nieuw gekocht’.
- Tik op een kaart om het formulier met de opgeslagen waarden te openen. Wijzigen behoudt de positie van de kaart en de oorspronkelijke sessiekoppeling. Een bewerkt merk of een andere aanbieder overschrijft de eerdere sessie niet.
- **Keuze verwijderen** vraagt om bevestiging. De oorspronkelijke sessie is daarna weer beschikbaar onder **Uit je eerdere sessies** en op de pagina Sessies.
- Na opslaan, aanpassen of verwijderen opent de eerste grafiek met de bijgewerkte totalen. Bij opslaan verschijnt kort een bevestiging. Via de terugknop kun je zonder op te slaan terug naar de productkeuze of de pagina waar je het formulier opende.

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

Bij een gekoppelde keuze bewaart de app daarnaast de sessie-ID, de oorspronkelijke richting, de identificatie van de aanbieder, het product, het bezoekmoment en het toen ingevulde merk of model. Zo kan het formulier het oorspronkelijke ticket en de latere keuze naast elkaar tonen. Onder `fix-or-switch:visits` staat het laatste bezoek per sessie.

De grafieken worden telkens opnieuw berekend uit de opgeslagen keuzes en de huidige voorbeeldwaarden. Een wijziging in de prijstabel zou dus ook de schatting voor een eerder opgeslagen keuze veranderen.

### Waar staat de werking in de code?

| Onderdeel | Bestanden |
| --- | --- |
| Overzicht, productkeuze, formulier en Sessies | [Impact](../app/pages/impact/index.vue), [Product](../app/pages/impact/product.vue), [Keuze](../app/pages/impact/keuze.vue), [Sessies](../app/pages/sessies.vue) |
| Product zoeken, invoer en validatie | [ProductPicker](../app/components/impact/ProductPicker.vue), [zoekcatalogus](../app/data/search-items.js), [ChoiceForm](../app/components/impact/ChoiceForm.vue), [bedrag in centen](../app/utils/choice-form.js) |
| Sessiegegevens en koppeling | [Bezoekgeschiedenis](../app/composables/useProviderHistory.js), [voorbeeldsessies en selectie](../app/data/session-history.js) |
| Uitstoot, prijzen en rekenregels | [Basiswaarden en berekeningen](../app/data/impact.js), [merken en modellen](../app/data/product-models.js) |
| Grafieken en kaarten | [Carousel](../app/components/impact/Carousel.vue), [Donut](../app/components/impact/Donut.vue), [ChoiceList](../app/components/impact/ChoiceList.vue) |
| Opslag en reset | [Keuzes](../app/composables/useImpactChoices.js), [demo-reset](../app/plugins/reset-demo.client.js) |
| Controles | [Invoer van het bedrag](../tests/choice-form.test.js), [rekenregels](../tests/impact.test.js), [sessiekoppeling](../tests/session-history.test.js) |
