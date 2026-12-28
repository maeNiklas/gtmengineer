/* @ds-bundle: {"format":4,"namespace":"GTMReport","components":[]} */
(function(){
  var mq=window.matchMedia('(prefers-reduced-motion: reduce)');
  function dot(el){var v=getComputedStyle(el).getPropertyValue('--dot').trim();return v||'#d8f000'}
  /* Animerar diagram (.gtm-chart får .in) när de syns. Med reducerad rörelse visas de direkt. */
  function observeCharts(root){
    root=root||document;
    var charts=[].slice.call(root.querySelectorAll('.gtm-chart'));
    root.querySelectorAll('.gtm-donut .fg').forEach(function(c){var L=2*Math.PI*45;c.style.strokeDasharray=L;c.style.strokeDashoffset=L;c.dataset.off=L*(1-c.dataset.p/100)});
    function show(el){el.classList.add('in');el.querySelectorAll('.gtm-donut .fg').forEach(function(c){c.style.strokeDashoffset=c.dataset.off})}
    if(mq.matches||!('IntersectionObserver' in window)){charts.forEach(show);return}
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){show(e.target);io.unobserve(e.target)}})},{threshold:.25});
    charts.forEach(function(c){io.observe(c)});
  }
  /* Bygger ett prickdiagram (.gtm-waf .d) med n prickar. */
  function waffle(el,n){el.innerHTML=new Array(Math.max(1,n)+1).join('<i></i>')}
  /* Interaktiv prickfigur. draw(ctx,W,H) ritar formen i vitt/grått på svart; ljusstyrkan blir prickstorlek. */
  function dotFigure(cv,draw){
    var ctx=cv.getContext('2d'),pts=[],W=0,H=0,st=9,mx=-1e4,my=-1e4,col='#000',vis=true,raf=0;
    function seed(n){return function(){return(n=n*16807%2147483647)/2147483647}}
    function build(){W=cv.clientWidth;H=cv.clientHeight;if(!W||!H)return;var dpr=Math.min(window.devicePixelRatio||1,2);cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);st=W<420?7:9;
      var o=document.createElement('canvas');o.width=W;o.height=H;var c=o.getContext('2d');c.fillStyle='#000';c.fillRect(0,0,W,H);draw(c,W,H);
      var d=c.getImageData(0,0,W,H).data,r=seed(9),still=mq.matches;pts=[];
      for(var y=st/2;y<H;y+=st)for(var x=st/2;x<W;x+=st){var v=d[((y|0)*W+(x|0))*4];if(v>40)pts.push({tx:x,ty:y,x:still?x:W/2+(r()-.5)*W*1.4,y:still?y:H/2+(r()-.5)*H*1.4,vx:0,vy:0,s:v/255,ph:r()*6.28})}
      col=dot(cv);paint()}
    function paint(){var b=st*.44;ctx.clearRect(0,0,W,H);ctx.fillStyle=col;ctx.beginPath();pts.forEach(function(p){var r=b*(.4+.6*p.s);ctx.moveTo(p.x+r,p.y);ctx.arc(p.x,p.y,r,0,6.283)});ctx.fill()}
    function settle(){pts.forEach(function(p){p.x=p.tx;p.y=p.ty;p.vx=p.vy=0});paint()}
    function step(t){var R=Math.max(70,W*.12),R2=R*R;pts.forEach(function(p){var wx=p.tx+Math.sin(t*.0012+p.ph)*.8,wy=p.ty+Math.cos(t*.001+p.ph)*.8;p.vx+=(wx-p.x)*.06;p.vy+=(wy-p.y)*.06;var dx=p.x-mx,dy=p.y-my,d2=dx*dx+dy*dy;if(d2<R2&&d2>.01){var d=Math.sqrt(d2),k=(1-d/R)*5.5;p.vx+=dx/d*k;p.vy+=dy/d*k}p.vx*=.82;p.vy*=.82;p.x+=p.vx;p.y+=p.vy});paint()}
    function loop(t){raf=0;if(mq.matches)return;if(vis&&pts.length)step(t);raf=requestAnimationFrame(loop)}
    function start(){if(!raf&&!mq.matches)raf=requestAnimationFrame(loop)}
    function stop(){if(raf)cancelAnimationFrame(raf);raf=0;settle()}
    new ResizeObserver(build).observe(cv);if(document.fonts)document.fonts.ready.then(build);
    cv.addEventListener('pointermove',function(e){var r=cv.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});
    cv.addEventListener('pointerleave',function(){mx=my=-1e4});
    if('IntersectionObserver' in window)new IntersectionObserver(function(es){vis=es[0].isIntersecting},{rootMargin:'100px'}).observe(cv);
    (mq.addEventListener?mq.addEventListener('change',function(){mq.matches?stop():start()}):0);
    start();
    return {rebuild:build,stop:stop};
  }
  /* Kapitelprickar i headern + headerfärg efter synlig sektion (sektioner med data-theme). */
  function chapterNav(nav,header){
    var secs=[].slice.call(document.querySelectorAll('.gtm-ch[id]'));
    nav.innerHTML=secs.map(function(s){return '<a href="#'+s.id+'" aria-label="'+(s.dataset.name||s.id)+'"></a>'}).join('');
    var links=[].slice.call(nav.children);
    function set(s){if(header&&s.dataset.theme)header.setAttribute('data-theme',s.dataset.theme);links.forEach(function(a,i){a.classList.toggle('on',secs[i]===s)})}
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)set(e.target)})},{rootMargin:'-30% 0px -65% 0px'});
    secs.forEach(function(s){io.observe(s)});if(secs[0])set(secs[0]);
  }
  window.GTMReport=Object.assign(window.GTMReport||{},{observeCharts:observeCharts,waffle:waffle,dotFigure:dotFigure,chapterNav:chapterNav});
})();
