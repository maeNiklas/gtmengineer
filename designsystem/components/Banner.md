# Banner

Svart rad överst på varje sida, 40px hög, med en tillbakalänk till vänster och mindwile-pillret längst till höger.

- Konsumenten ger: en länk till vänster (`<a>`) och pillret `<a class="pill"><b>mindwile.com ↗</b></a>`.
- Ligger i `.gtm-hdr` ovanför `.gtm-top` så att båda är sticky tillsammans (104px totalt, sätt `scroll-padding-top:104px`).
- Färger: `frame`, `frame-ink`, pillret i `signal`. Bannern byter aldrig färg med kapitlen.
- Gör inte: fler än två länkar, ikoner eller kampanjtext.
