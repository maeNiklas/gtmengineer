# Button

Rund knapp, 48px hög. Fylld (`.gtm-btn`) för sidans huvudhandling, kontur (`.gtm-btn.ghost`) för en andra.

- Konsumenten ger: en `<a class="gtm-btn">` med text, valfritt en ikon (inline-SVG, 18px, stroke `currentColor`).
- Högst en fylld knapp per vy. Text: verb först, "Boka ett möte".
- Hover: bakgrund i `dot`, text i `ink`. I Kobolt och Magenta blir den texten svårläst (vitt på lime); källan har det så, så byt till konturknapp där om det stör.
- Fokus: 3px ring i `dot`.
