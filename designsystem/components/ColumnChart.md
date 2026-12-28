# ColumnChart

Två till fyra stående staplar med värdet ovanför och etiketten under.

- Konsumenten ger: `<div style="--h:NN%"><b>värde</b><i></i></div>` per stapel i `.gtm-cols`, sedan `.gtm-cols-lbl` med lika många `<span>`.
- `--h` är höjden relativt den högsta stapeln. Markera vinnaren med `.hi`.
- Använd den för en tydlig skillnad mellan få värden (33 mot 446, 5,9 mot 21,7 %). Fler än fyra värden: använd BarChart.
