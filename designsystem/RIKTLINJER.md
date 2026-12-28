Designsystemet för gtmengineer.se:s rapporter, hämtat från årsrapporten GTM_Report_2026. Det ska se ut som en tryckt branschrapport byggd av samma prickmatris-affischer som gtmengineer.se: platta färgfält, en kontrastfärg per kapitel, siffror i prickar och påståenden i stor text med källa under.

## Innehåll och ton

- Skriv på svenska, i klarspråk, med självsäkra påståenden som alltid har en källa. Ton: en analytiker som har läst allt och säger vad det betyder för svensk B2B.
- Rubriker och påståenden är hela meningar med verb: "Flaskhalsen är namnet, inte kompetensen." Inga frågor som rubriker, inga utropstecken, inga emojis.
- Skriv "vi" om svensk B2B och "du" bara i uppmaningar ("Boka ett möte"). Rapporten talar inte om sig själv i jagform; personliga rutor (bokningsrutan) får använda "jag".
- Svenska siffror: mellanslag som tusentalsavgränsare och före procent ("29 000", "48,7 %"), decimalkomma, tankstreck i intervall ("6–9 månader").
- Engelska facktermer behålls när de är etablerade (GTM engineer, RevOps, outbound) men översätts inte ord för ord. Skriv "gjorde Breeze till en del av sin plattform", inte "vek in Breeze i".
- Säg tydligt vad det är: en årsrapport ska heta "Årsrapport" i brickan, överrubriken och headern.

## Färg

- Varje kapitel är ett tema. Sätt `data-theme` på kapitlets `.gtm-ch`; tokens `field`, `dot`, `ink`, `ink-muted`, `line`, `soft`, `window` och `window-line` byter värde med temat. Använd bara de tokens, aldrig hexkoder, i komponenter.
- Teman: `cobalt` (omslag), `cream` (innehåll, förord, läskapitel, källor), `midnight` (siffror och rekommendationer), `lime` (executive summary), `orange` (beslut), `magenta` (plattform), `pine` (signaler), `plum` (teknik).
- Omslaget är `cobalt`. Lime är gtmengineer.se:s startsida, så en rapport får aldrig öppna i Lime.
- `ink` på `field` är all text. `dot` är bara för stora siffror, prickfigurer, en markerad stapel, källstreck och fokusring, aldrig för brödtext (i `cream` och `lime` når den bara 3,1:1).
- `ink-muted` är för noter och källrader på `field`. I `orange` och `magenta` når den 3,9 respektive 3,4:1, så där ska noterna vara minst 15px.
- `frame`, `frame-ink` och `signal` är fasta: banner, sidfot och mindwile-pillret ser likadana ut i alla kapitel.
- `chapter-*` är rapportens tio kapitelfärger som fasta värden, för översikter och färgblock. Rost (`chapter-rust`, dot #ffb3e1, ink #fff3e6) och oliv (`chapter-olive`, dot #cfadff, ink #f7f2d6) användes för kapitel 1 och 4 men är inga teman här; sätt `--field`, `--dot` och `--ink` direkt på sektionen om du behöver dem.

## Typografi

- Fyra familjer, alla från Google Fonts (laddas av bundle.css): Doto för siffror, Space Grotesk för rubriker och påståenden, Inter för text, JetBrains Mono för löprubriker.
- Doto används alltid i vikt 900 med `font-variation-settings:"ROND" 100` (rundade prickar). Bara siffror, aldrig ord.
- Påståenden i `claim`, kapitelrubriker i `title-chapter`, löptext i `body` (max 66ch), källrader i `source`.
- Löprubriker (`running-head`, `kicker`, `badge`) skrivs i versaler med spärrning, i mono.
- Stora storlekar skalar med `clamp()`; tokens anger maxvärdet och stilens anteckning anger hela clamp-uttrycket.

## Layout och form

- Ett kapitel är `.gtm-wrap` (max 1240px) med en 260px sidokolumn för kapitelnummer och löprubrik och en bred läskolumn. Hårlinjer i `line` ramar in kolumnerna, som i en tryckt rapport.
- Banner 40px + header 64px är sticky (`layout-header` 104px). Headern byter tema med den synliga sektionen.
- Diagram och faktarutor ligger i fönster (`.gtm-win`) med titelrad och filnamn. Det är systemets enda skugga (`shadow-window`).
- Radier: `radius-sm` för staplar, `radius-xl` för kort, `radius-2xl` för fönster, `radius-pill` för knappar och brickor. Inga skarpa hörn på interaktiva element.
- Linjer: `border-rule` (2px ink) ovanför påståenden, metarad och innehållsförteckning; `border-window` (1.5px) runt fönster och kort.

## Diagram

- Allt ritas i kapitlets två färger: grått (`ink` på 50–55 %) för jämförelsen och `dot` för det texten handlar om. Markera högst en sak per diagram.
- BarChart för många kategorier, ColumnChart för två till fyra värden, RangeChart för spann, Waffle för storlek (alltid med skala), Donut för en andel, StackedBar för delar av en helhet.
- Varje diagram står i ett fönster och har en källa, i fönstrets not eller i påståendet bredvid.
- Animera in med `GTMReport.observeCharts()`; med reducerad rörelse visas de direkt.

## Prickfiguren

- Omslaget har en levande prickfigur: `GTMReport.dotFigure(canvas, draw)`. Formen ritas i vitt och grått på svart och samplas till prickar i `dot` som viker undan för muspekaren.
- Visa ett årtal, en loop eller ett kort ord, aldrig meningar. En figur per sida.
- Med reducerad rörelse ligger prickarna still.

## Ikoner och bilder

- Inget ikonbibliotek. Den enda ikonen är kalendern i bokningsknappen: inline-SVG, 18px, stroke 2 i `currentColor`.
- Ingen bildlogotyp: logotypen är texten "gtmengineer.se" i `.gtm-tag`.
- Foton är riktiga porträtt av Niklas från sajten, i fönster eller som runt porträtt med ram i `dot`. Inga stockbilder eller illustrationer.

## Fokus och tillgänglighet

- Fokus: 3px ring i `dot` med 3px offset, minst 3:1 mot `field` i alla teman.
- Knappens hover (`dot` bakom `ink`) blir svårläst i `cobalt` och `magenta`. Det är källans val; använd konturknapp i de temana om det spelar roll.
