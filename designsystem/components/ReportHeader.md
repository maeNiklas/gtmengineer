# ReportHeader

Den 64px höga headern under bannern: logotypen gtmengineer.se, en prick per kapitel och rapportens namn i mono.

- Konsumenten ger: `<a class="gtm-tag">`, en tom `<nav class="gtm-dots">` och `<span class="rep">`.
- `GTMReport.chapterNav(nav, header)` fyller prickarna från alla `.gtm-ch[id]` och sätter headerns `data-theme` till den synliga sektionens tema, så headern byter färg med kapitlet.
- Logotypen är text: Space Grotesk 17px i `dot` med 4px kontur i `ink` (paint-order stroke). Ingen bildlogotyp finns.
- Under 640px döljs rapportnamnet och prickarna krymper.
