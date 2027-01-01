BOOTS THEORY — WEBSITE PROTOTYPE V7
1 januari 2027

OPENEN
Pak alle bestanden uit in één map. Dubbelklik op index.html.
Een internetverbinding is niet nodig om de website te bekijken.

MARKTEN AANPASSEN (GEEN HTML-KENNIS NODIG)
1. Open markten.js in Kladblok of een eenvoudige teksteditor.
2. Verander de tekst tussen de dubbele aanhalingstekens bij
   datum, naam en locatie van een markt.
3. Sla het bestand op. Vernieuw de website in je browser (Ctrl+R).

EEN TWEEDE MARKT TOEVOEGEN
In markten.js vind je deze lijst:

  markten: [
    { datum: "Mei 2027", naam: "Eerste proefmarkt", locatie: "datum en locatie volgen." }
  ],

Verander deze bijvoorbeeld in (DIT IS EEN VERZONNEN VOORBEELD):

  markten: [
    { datum: "Mei 2027", naam: "Eerste proefmarkt", locatie: "datum en locatie volgen." },
    { datum: "12 juni 2027", naam: "Voorbeeldmarkt", locatie: "Voorbeeldstad" }
  ],

Let op de komma tussen de twee regels. Geef de echte marktgegevens op
zodra je ze weet. Je kunt onbeperkt regels toevoegen.

DE TEKST RONDOM DE AGENDA
In hetzelfde markten.js kun je ook 'introductie' en 'opmerking'
aanpassen. Wanneer de tweede markt bekend is, kun je dus ook
'De tweede proefmarkt wordt later aan de agenda toegevoegd.' verwijderen
door opmerking: "" te gebruiken.

OVERIGE WEBSITE-TEKST
Die staat in index.html. De vormgeving staat in styles.css.
Laat agenda.js ongemoeid: dat regelt alleen de weergave van de markten.

ALS DE SITE OP GITHUB PAGES STAAT
Open markten.js in je GitHub-repository, klik op het potloodje,
maak je wijziging en kies 'Commit changes'. De live website
neemt de wijziging daarna automatisch over.

BESTANDEN
index.html — pagina-inhoud
styles.css — vormgeving
markten.js — HIER BEWERK JE DE MARKTAGENDA
agenda.js — technische weergave, niet bewerken
assets/boots-theory-artwork.webp — transparant artwork
assets/favicon.svg — browsericoon

Geen webshop, tracking, cookies, externe lettertypen of betaalde diensten.
De domeininstellingen van bootstheoryshoes.nl zijn niet aangepast.
Het oorspronkelijke PSD-bestand is niet gewijzigd.
