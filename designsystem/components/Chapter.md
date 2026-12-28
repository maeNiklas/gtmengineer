# Chapter

Ramen för varje kapitel: en sektion med eget tema, en smal sidokolumn och en bred läskolumn.

- Konsumenten ger: `<section class="gtm-ch" id data-theme data-name>`, i den `.gtm-wrap` med `.gtm-side` (nummer `.gtm-num` + löprubrik `.gtm-run`) och `.gtm-main` (kicker, h2, ingress, sedan innehåll).
- Ett tema per kapitel. Byt tema mellan kapitel så att färgerna skiljer dem åt; två intilliggande kapitel har aldrig samma tema, utom Kräm som får bära flera läskapitel i följd.
- `id` och `data-name` används av `chapterNav` för prickarna i headern.
- Under 980px läggs sidokolumnen ovanför texten.
