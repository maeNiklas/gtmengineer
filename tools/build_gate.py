#!/usr/bin/env python3
"""Bygger gate/GTM_Report_2026.html (omslaget + e-postrutan) från GTM_Report_2026/index.html.
Kör om efter ändringar i rapportens omslag:  python3 tools/build_gate.py"""
import re, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
src = (root / 'GTM_Report_2026/index.html').read_text()

head, rest = src.split('</head>', 1)
body_top = rest.split('<!-- INNEHÅLL -->', 1)[0]          # header + omslag
footer = re.search(r'<footer>.*?</footer>', src, re.S).group(0)
script = re.search(r'<script>(.*?)</script>', src, re.S).group(1)
script = re.sub(r'// prickdiagram.*?(?=// donuts)', '', script, flags=re.S)  # rapportens diagram finns inte här

head = head.replace('<meta name="description"', '<meta name="robots" content="noindex">\n<meta name="description"', 1)
GATE_CSS = '''
<style>
/* e-postspärr: dimmar omslaget och visar en ruta för e-postadressen */
html,body{overflow:hidden;height:100%}
.gate{position:fixed;inset:0;z-index:50;display:grid;place-items:center;padding:20px;background:rgba(8,10,40,.62);-webkit-backdrop-filter:blur(5px) saturate(.9);backdrop-filter:blur(5px) saturate(.9);overflow-y:auto}
.gate .win{--bg:#0a1020;--dot:#d8f000;--ink:#eef3fb;--wbg:#141b2e;--wline:rgba(238,243,251,.2);color:var(--ink);width:min(520px,100%);box-shadow:0 40px 90px -30px rgba(0,0,0,.8)}
.gate .wb{gap:18px;padding:clamp(22px,3vw,32px)}
.gate .kick{color:var(--dot)}
.gate h2{font-size:clamp(28px,3.4vw,38px);line-height:1.06}
.gate p{font-size:15.5px;line-height:1.55;opacity:.92}
.gate form{display:flex;flex-direction:column;gap:12px}
.gate label{font:500 12px "JetBrains Mono",monospace;letter-spacing:.08em;text-transform:uppercase;opacity:.85}
.gate input[type=email]{width:100%;height:52px;border-radius:12px;border:1.5px solid rgba(238,243,251,.35);background:#0a1020;color:var(--ink);font:16px Inter,sans-serif;padding:0 16px}
.gate input[type=email]:focus{outline:3px solid var(--dot);outline-offset:2px;border-color:var(--dot)}
.gate .hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}
.gate button{min-height:52px;border:0;border-radius:999px;background:var(--dot);color:#0a1020;font:700 16px "Space Grotesk",sans-serif;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:10px}
.gate button:hover{background:#fff}
.gate button:disabled{opacity:.6;cursor:wait}
.gate .fine{font-size:12.5px;opacity:.7;line-height:1.5}
.gate .msg{font-size:14.5px;border-left:3px solid var(--dot);padding-left:12px}
.gate .msg.err{border-color:#ff8a8a;color:#ffd0d0}
.gate .done h2{color:var(--dot)}
.gate [hidden]{display:none!important}
</style>
'''
OVERLAY = '''
<div class="gate" role="dialog" aria-modal="true" aria-labelledby="gate-h">
  <div class="win">
    <div class="bar"><i></i><i></i><i></i><span>GTM_Report_2026 · låst</span></div>
    <div class="wb" id="gate-form">
      <p class="kick">Årsrapport 2026 · Gratis</p>
      <h2 id="gate-h">Läs hela årsrapporten om GTM i B2B</h2>
      <p>Fem kapitel, 21 påståenden med källor och mina rekommendationer för svensk B2B 2027. Fyll i din e-postadress så mejlar jag en länk som öppnar rapporten.</p>
      <p class="msg err" id="gate-bad" hidden>Länken har gått ut eller fungerar inte. Fyll i din adress igen så får du en ny.</p>
      <form id="gate" novalidate>
        <label for="gate-email">Din e-postadress</label>
        <input id="gate-email" name="email" type="email" autocomplete="email" inputmode="email" placeholder="namn@foretag.se" required>
        <div class="hp" aria-hidden="true"><label>Företag<input name="company" tabindex="-1" autocomplete="off"></label></div>
        <button type="submit" id="gate-btn">Skicka länken till mig &rarr;</button>
        <p class="msg err" id="gate-err" role="alert" hidden></p>
      </form>
      <p class="fine">Din adress används för att skicka rapporten och för att Niklas Gustavsson ska kunna höra av sig om den. Inga nyhetsbrev utan att du ber om dem.</p>
    </div>
    <div class="wb done" id="gate-done" hidden>
      <p class="kick">Kolla din inkorg</p>
      <h2 tabindex="-1" id="gate-done-h">Länken är på väg</h2>
      <p>Jag har skickat en länk till <b id="gate-to"></b>. Klicka på den så öppnas hela rapporten. Länken gäller i 7 dagar.</p>
      <p class="fine">Inget mejl efter några minuter? Titta i skräpposten, eller <a href="#" id="gate-again">försök med en annan adress</a>.</p>
    </div>
  </div>
</div>
<script>
{
  const f=document.getElementById('gate'),btn=document.getElementById('gate-btn'),err=document.getElementById('gate-err'),em=document.getElementById('gate-email');
  if(new URLSearchParams(location.search).get('lank')==='ogiltig')document.getElementById('gate-bad').hidden=false;
  const show=(m)=>{err.textContent=m;err.hidden=false};
  f.addEventListener('submit',async e=>{
    e.preventDefault();err.hidden=true;
    const email=em.value.trim();
    if(!/^[^\\s@]+@[^\\s@]+\\.[a-z]{2,}$/i.test(email)){show('Skriv en giltig e-postadress, till exempel namn@foretag.se.');em.focus();return}
    btn.disabled=true;btn.textContent='Skickar …';
    try{
      const r=await fetch('/api/request-access',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({email,company:f.company.value})});
      if(r.ok){document.getElementById('gate-to').textContent=email;document.getElementById('gate-form').hidden=true;document.getElementById('gate-done').hidden=false;document.getElementById('gate-done-h').focus();return}
      const d=await r.json().catch(()=>({}));
      show(d.error==='invalid_email'?'Skriv en giltig e-postadress, till exempel namn@foretag.se.':'Det gick inte att skicka mejlet just nu. Försök igen om en stund.');
    }catch{show('Det gick inte att nå servern. Kontrollera uppkopplingen och försök igen.')}
    btn.disabled=false;btn.innerHTML='Skicka länken till mig &rarr;';
  });
  document.getElementById('gate-again').addEventListener('click',e=>{e.preventDefault();document.getElementById('gate-done').hidden=true;document.getElementById('gate-form').hidden=false;em.value='';em.focus()});
  em.focus({preventScroll:true});
}
</script>
'''
out = (head + GATE_CSS + '</head>' + body_top.replace('<main>', '<main inert aria-hidden="true">', 1)
       + '</main>\n' + OVERLAY + '\n<script>' + script + '</script>\n</body>\n</html>\n')
out = out.replace('<div class="hdr">', '<div class="hdr" inert>', 1)
out = out.replace('href="../', 'href="/').replace('src="../', 'src="/')
(root / 'gate').mkdir(exist_ok=True)
(root / 'gate/GTM_Report_2026.html').write_text(out)
print('gate/GTM_Report_2026.html', len(out))
