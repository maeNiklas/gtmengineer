# BarChart

Liggande staplar för att jämföra kategorier. En rad kan markeras i `dot`; övriga är `ink` på 55 %.

- Konsumenten ger: per rad `<li style="--w:NN%">` med etikett, spår `.t > .f` och värde `.v`. `--w` är stapelns längd relativt den största (100 %).
- Markera högst en rad (`.hi`), den som texten handlar om (oftast Sverige).
- Staplarna växer in när `.gtm-chart` får `.in` (se `observeCharts`).
