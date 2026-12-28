# GTM Report – designsystem

Designsystemet bakom årsrapporten [GTM_Report_2026](../GTM_Report_2026/). Det är byggt för att återanvändas i nya rapporter, presentationer och sidor på gtmengineer.se.

Komponentöversikten finns på `/designsystem/` på sajten.

## Filer

| Fil | Innehåll |
| --- | --- |
| `tokens.json` | Källan för alla värden: åtta färgteman, typografi, avstånd, radier, skugga, linjer och layout |
| `tokens.css` | CSS-variabler genererade från `tokens.json` (`--field`, `--dot`, `--ink` …). Varje `[data-theme]` byter färgerna |
| `gtm-report.css` | Alla komponenter som klasser med prefixet `gtm-`. Laddar typsnitten från Google Fonts |
| `gtm-report.js` | `window.GTMReport` med fyra funktioner: `dotFigure`, `observeCharts`, `waffle` och `chapterNav` (typer i `gtm-report.d.ts`) |
| `RIKTLINJER.md` | Regler för ton, färg, typografi, layout, diagram och tillgänglighet |
| `components/*.md` | En fil per komponent: vad den används till och vilken markup den behöver |
| `index.html` | Översiktssida med alla komponenter |

## Kom igång

```html
<link rel="stylesheet" href="/designsystem/tokens.css">
<link rel="stylesheet" href="/designsystem/gtm-report.css">

<body class="gtm">
  <section class="gtm-ch" id="k1" data-theme="midnight" data-name="Kapitel 1">
    <div class="gtm-wrap">
      <aside class="gtm-side"><div class="sticky"><span class="gtm-num">01</span><span class="gtm-run">Kapitel 1</span></div></aside>
      <div class="gtm-main">
        <div class="gtm-claim">
          <p class="lbl"><b>Påstående 01</b><span>Rollen</span></p>
          <h3>Flaskhalsen är namnet, inte kompetensen.</h3>
          <p>Förklaring …</p>
          <p class="src">Källa: …</p>
        </div>
      </div>
    </div>
  </section>
  <script src="/designsystem/gtm-report.js"></script>
  <script>GTMReport.observeCharts();</script>
</body>
```

**Teman:** `cobalt` (omslag), `cream`, `midnight`, `lime`, `orange`, `magenta`, `pine`, `plum`. Rapporter öppnar i `cobalt`, aldrig i `lime`, eftersom lime är sajtens startsida.

## Ändra ett värde

1. Ändra i `tokens.json`.
2. Generera om `tokens.css` med samma namn (`--<tokennamn>`).
3. Uppdatera designsystemet i Claude om du vill att det ska följa med.

Samma system finns som Claude-designsystem med namnet **GTM Report**. Rapportsidan `GTM_Report_2026` har fortfarande sin egen inbyggda CSS och påverkas inte av ändringar här.
