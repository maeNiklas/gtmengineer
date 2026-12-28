# ReportCover

Rapportens första skärm: vänster kolumn med text, höger kolumn med en levande prickfigur.

- Konsumenten ger: brickan (`.gtm-badge`), överrubriken (`.gtm-cov-kick`), titeln `h1` med ett ord i `<em>` (blir `dot`), ingress, metarad (`.gtm-meta`, fyra siffror) och en löprubrik med datum.
- Omslaget har ett eget tema: `data-theme="cobalt"`. Använd aldrig Lime på ett omslag, den färgen är gtmengineer.se:s startsida.
- Figuren: `GTMReport.dotFigure(canvas, draw)`. Rita formen i vitt och grått på svart; vitt blir stora prickar, grått små. Visa årtal eller ett kort ord, inte meningar.
- Skriv "Årsrapport" både i brickan och överrubriken så att det syns att det är en rapport.
