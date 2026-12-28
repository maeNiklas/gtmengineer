# Donut

En ring som visar en andel. Använd en eller två bredvid varandra, aldrig som tårtdiagram med flera delar.

- Konsumenten ger: SVG med `viewBox="0 0 110 110"`, `circle.bg` och `circle.fg` med `r="45"` och `data-p` (procent), en `text` med värdet, och en `<p>` med förklaring.
- `GTMReport.observeCharts()` räknar ut strecket och fyller ringen när den syns.
- Ringen ritas i `dot` på spår i `soft`.
