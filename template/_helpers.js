// Diagramm-Funktionen für die Faktencheck-Seiten. SVG ohne Bibliothek.
var C={blue:'#338ced',orange:'#e76624',aqua:'#00a888',grid:'#2a313a',ink:'#e9edf2',muted:'#9ba5b2',surface:'#171b21'};
var NS='http://www.w3.org/2000/svg';
function fmt(n){return n.toLocaleString('de-DE');}
function el(n,a,p){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e;}
function txt(p,x,y,s,a){var t=el('text',Object.assign({x:x,y:y},a||{}),p);t.textContent=s;return t;}
function nice(max){var p=Math.pow(10,Math.floor(Math.log10(max))),m=max/p,s=m<=1?1:m<=2?2:m<=2.5?2.5:m<=5?5:10;var top=s*p,step=top/(s===2.5?5:s===1?5:s===2?4:5);while(top-step>=max)top-=step;return{top:top,step:step};}
function axisFmt(v,top){if(top>=10000)return (v/1000).toLocaleString('de-DE')+' Tsd.';return fmt(v);}
function tipFor(host){var t=host.querySelector('.tip');if(!t){t=document.createElement('div');t.className='tip';host.appendChild(t);}return t;}
function showTip(host,t,px,py,build){t.textContent='';build(t);t.style.opacity=1;var w=t.offsetWidth,h=t.offsetHeight,W=host.clientWidth;var x=px+12;if(x+w>W)x=px-w-12;if(x<0)x=0;var yy=py-h-10;if(yy<0)yy=py+14;t.style.left=x+'px';t.style.top=yy+'px';}
function tipRow(t,color,name,val){var r=document.createElement('div');if(color){var i=document.createElement('i');i.style.background=color;r.appendChild(i);}r.appendChild(document.createTextNode(name+' '));var b=document.createElement('b');b.textContent=val;r.appendChild(b);t.appendChild(r);}
function tipHead(t,s){var h=document.createElement('div');h.style.color=C.muted;h.textContent=s;t.appendChild(h);}

function lineChart(id,cfg){
 var host=document.getElementById(id);var old=host.querySelector('svg');if(old)old.remove();
 var W=Math.max(280,host.clientWidth),H=W<520?250:310,m={l:W<520?44:52,r:W<520?50:62,t:22,b:26};
 var years=cfg.years,n=years.length,iw=W-m.l-m.r,ih=H-m.t-m.b;
 var max=0;cfg.series.forEach(function(s){s.v.forEach(function(v){if(v>max)max=v;});});
 var nc=nice(max),top=nc.top;
 var X=function(i){return m.l+iw*i/(n-1);},Yv=function(v){return m.t+ih*(1-v/top);};
 var svg=el('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':cfg.aria||''},null);host.insertBefore(svg,host.firstChild);
 if(cfg.band){var a=years.indexOf(2020),b=years.indexOf(2022);if(a>=0){var x0=X(a-.5),x1=X(b+.5);el('rect',{x:x0,y:m.t,width:x1-x0,height:ih,fill:'#ffffff',opacity:.045},svg);txt(svg,(x0+x1)/2,m.t-7,'Pandemie',{'text-anchor':'middle','font-size':11});}}
 for(var v=0;v<=top+1e-9;v+=nc.step){var yy=Yv(v);el('line',{x1:m.l,x2:W-m.r,y1:yy,y2:yy,stroke:C.grid,'stroke-width':1},svg);txt(svg,m.l-8,yy+4,axisFmt(v,top),{'text-anchor':'end'});}
 var stepX=W<520?8:4;years.forEach(function(y,i){if(n<15?(W>=520||i%2===0||i===n-1):(y-2001)%stepX===0){txt(svg,X(i),H-7,String(y),{'text-anchor':'middle'});}});
 if(cfg.breaks)cfg.breaks.forEach(function(by){var i=years.indexOf(by);if(i<0)return;var x=X(i-.5);el('line',{x1:x,x2:x,y1:m.t,y2:m.t+ih,stroke:C.muted,'stroke-width':1,opacity:.55},svg);txt(svg,x+4,m.t+12,'Zensus',{'font-size':11});});
 cfg.series.forEach(function(s){
  var d='';s.v.forEach(function(v,i){d+=(i?'L':'M')+X(i).toFixed(1)+' '+Yv(v).toFixed(1);});
  if(cfg.series.length===1){el('path',{d:d+'L'+X(n-1)+' '+Yv(0)+'L'+X(0)+' '+Yv(0)+'Z',fill:s.color,opacity:.1},svg);}
  el('path',{d:d,fill:'none',stroke:s.color,'stroke-width':2,'stroke-linejoin':'round','stroke-linecap':'round'},svg);
  el('circle',{cx:X(n-1),cy:Yv(s.v[n-1]),r:4.5,fill:s.color,stroke:C.surface,'stroke-width':2},svg);
  txt(svg,X(n-1)+9,Yv(s.v[n-1])+4,fmt(s.v[n-1]),{'class':'val'});
  if(cfg.series.length===1){txt(svg,X(0)+6,Yv(s.v[0])-8,fmt(s.v[0]),{'class':'val'});
   (cfg.marks||[]).forEach(function(my){var i=years.indexOf(my);el('circle',{cx:X(i),cy:Yv(s.v[i]),r:3.5,fill:s.color,stroke:C.surface,'stroke-width':2},svg);txt(svg,X(i),Yv(s.v[i])+(cfg.marksBelow&&cfg.marksBelow.indexOf(my)>=0?18:-9),fmt(s.v[i]),{'class':'val','text-anchor':'middle'});});}
 });
 var cross=el('line',{y1:m.t,y2:m.t+ih,stroke:C.muted,'stroke-width':1,opacity:0},svg);
 var dots=cfg.series.map(function(s){return el('circle',{r:4.5,fill:s.color,stroke:C.surface,'stroke-width':2,opacity:0},svg);});
 var hit=el('rect',{x:m.l-10,y:m.t,width:iw+20,height:ih+m.b,fill:'transparent'},svg);hit.style.cursor='crosshair';
 var tip=tipFor(host);
 function move(ev){var r=svg.getBoundingClientRect(),sx=W/r.width,px=(ev.clientX-r.left)*sx;var i=Math.round((px-m.l)/iw*(n-1));i=Math.max(0,Math.min(n-1,i));
  cross.setAttribute('x1',X(i));cross.setAttribute('x2',X(i));cross.setAttribute('opacity',.7);
  cfg.series.forEach(function(s,k){dots[k].setAttribute('cx',X(i));dots[k].setAttribute('cy',Yv(s.v[i]));dots[k].setAttribute('opacity',1);});
  showTip(host,tip,X(i)/sx,Yv(Math.max.apply(null,cfg.series.map(function(s){return s.v[i];})))/sx,function(t){tipHead(t,String(years[i]));cfg.series.forEach(function(s){tipRow(t,cfg.series.length>1?s.color:null,s.name,fmt(s.v[i]));});});}
 function leave(){cross.setAttribute('opacity',0);dots.forEach(function(d){d.setAttribute('opacity',0);});tip.style.opacity=0;}
 hit.addEventListener('pointermove',move);hit.addEventListener('pointerdown',move);hit.addEventListener('pointerleave',leave);
}

function stackChart(id,cfg){
 var host=document.getElementById(id);var old=host.querySelector('svg');if(old)old.remove();
 var W=Math.max(280,host.clientWidth),H=W<520?250:310,m={l:W<520?40:48,r:12,t:24,b:26};
 var n=cfg.cats.length,iw=W-m.l-m.r,ih=H-m.t-m.b,band=iw/n,bw=Math.min(24,Math.max(5,band*.62));
 var tot=cfg.cats.map(function(_,i){return cfg.series.reduce(function(a,s){return a+s.v[i];},0);});
 var nc=nice(Math.max.apply(null,tot)),top=nc.top,Yv=function(v){return m.t+ih*(1-v/top);};
 var svg=el('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':cfg.aria||''},null);host.insertBefore(svg,host.firstChild);
 for(var v=0;v<=top+1e-9;v+=nc.step){var yy=Yv(v);el('line',{x1:m.l,x2:W-m.r,y1:yy,y2:yy,stroke:C.grid,'stroke-width':1},svg);txt(svg,m.l-8,yy+4,axisFmt(v,top),{'text-anchor':'end'});}
 var tip=tipFor(host),groups=[];
 cfg.cats.forEach(function(c,i){
  var cx=m.l+band*(i+.5),x=cx-bw/2,base=0,g=el('g',{},svg);groups.push(g);
  cfg.series.forEach(function(s,k){var y1=Yv(base),y0=Yv(base+s.v[i]),last=k===cfg.series.length-1,h=y1-y0-(last?0:2);if(h<1)h=1;var yTop=y1-h,r=last?Math.min(4,bw/2,h):0;
   var d='M'+x+' '+y1+'V'+(yTop+r)+(r?'Q'+x+' '+yTop+' '+(x+r)+' '+yTop:'')+'H'+(x+bw-r)+(r?'Q'+(x+bw)+' '+yTop+' '+(x+bw)+' '+(yTop+r):'')+'V'+y1+'Z';
   el('path',{d:d,fill:s.color},g);base+=s.v[i];});
  var lab=cfg.label==='all'||(cfg.label||[]).indexOf(c)>=0;
  if(lab&&(cfg.label!=='all'||band>=42||i===0||i===n-1||i%2===0))txt(svg,cx,Yv(tot[i])-6,fmt(tot[i]),{'class':'val','text-anchor':'middle'});
  var every=n>12?(W<520?8:4):(band<34?2:1);
  if(n>12?((c-2001)%every===0):(i%every===0||i===n-1))txt(svg,cx,H-7,String(c),{'text-anchor':'middle'});
  var hit=el('rect',{x:m.l+band*i,y:m.t,width:band,height:ih+m.b,fill:'transparent'},svg);
  function on(){groups.forEach(function(o,j){o.setAttribute('opacity',j===i?1:.45);});var r=svg.getBoundingClientRect(),sx=W/r.width;
   showTip(host,tip,cx/sx,Yv(tot[i])/sx,function(t){tipHead(t,String(c));cfg.series.slice().reverse().forEach(function(s){tipRow(t,s.color,s.name,fmt(s.v[i]));});tipRow(t,null,'Zusammen',fmt(tot[i]));});}
  hit.addEventListener('pointerenter',on);hit.addEventListener('pointerdown',on);
  hit.addEventListener('pointerleave',function(){groups.forEach(function(o){o.setAttribute('opacity',1);});tip.style.opacity=0;});
 });
}
function legend(id,series){var h=document.getElementById(id);h.textContent='';series.forEach(function(s){var sp=document.createElement('span'),i=document.createElement('i');i.style.background=s.color;sp.appendChild(i);sp.appendChild(document.createTextNode(s.name));h.appendChild(sp);});}
function table(id,head,rows){var t=document.getElementById(id);t.textContent='';var tr=document.createElement('tr');head.forEach(function(hh){var th=document.createElement('th');th.textContent=hh;tr.appendChild(th);});var th0=document.createElement('thead');th0.appendChild(tr);t.appendChild(th0);var tb=document.createElement('tbody');rows.forEach(function(r){var row=document.createElement('tr');r.forEach(function(c){var td=document.createElement('td');td.textContent=typeof c==='number'?c.toLocaleString('de-DE'):c;row.appendChild(td);});tb.appendChild(row);});t.appendChild(tb);}

// Formatierer, Achsen-Ticks und waagerechte Balken
var GREY='#7f8b99',COL={b:C.blue,o:C.orange,g:GREY,a:C.aqua};
function f1(v){return v.toLocaleString('de-DE',{minimumFractionDigits:1,maximumFractionDigits:1});}
function f2(v){return v.toLocaleString('de-DE',{minimumFractionDigits:2,maximumFractionDigits:2});}
function yTick(st0,stW,stN){return function(y,i,W){var s=W<520?stN:stW;return (y-st0)%s===0?String(y):null;};}
function hbars(id,rows,lab,share){var h=document.getElementById(id),mx=0;rows.forEach(function(r){mx=Math.max(mx,r[1]);});
 rows.forEach(function(r){var row=document.createElement('div');row.className='row';var nm=document.createElement('div');nm.textContent=r[0];row.appendChild(nm);var tr=document.createElement('div');tr.className='tr';var b=document.createElement('b'),w=r[1]/mx*(share||74);b.style.width=w+'%';b.style.background=COL[r[2]];tr.appendChild(b);var s=document.createElement('span');s.style.left=w+'%';s.textContent=lab(r[1]);tr.appendChild(s);row.appendChild(tr);h.appendChild(row);});}

// Allgemeines Zeitreihen-Diagramm
function tsChart(id,cfg){
 var host=document.getElementById(id);var old=host.querySelector('svg');if(old)old.remove();
 var W=Math.max(280,host.clientWidth),H=W<520?250:310,m={l:W<520?36:44,r:W<520?46:58,t:22,b:26};
 var xs=cfg.x,n=xs.length,iw=W-m.l-m.r,ih=H-m.t-m.b,fv=cfg.fmt||fmt;
 var lo=cfg.scale.min,top=cfg.scale.top,stp=cfg.scale.step;
 var X=function(i){return m.l+iw*i/(n-1);},Yv=function(v){return m.t+ih*(1-(v-lo)/(top-lo));};
 var svg=el('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':cfg.aria||''},null);host.insertBefore(svg,host.firstChild);
 for(var v=lo;v<=top+1e-9;v+=stp){var yy=Yv(v);el('line',{x1:m.l,x2:W-m.r,y1:yy,y2:yy,stroke:Math.abs(v)<1e-9&&lo<0?C.muted:C.grid,'stroke-width':1,opacity:Math.abs(v)<1e-9&&lo<0?.6:1},svg);txt(svg,m.l-8,yy+4,fmt(v),{'text-anchor':'end'});}
 xs.forEach(function(x,i){var t=cfg.tick(x,i,W);if(t)txt(svg,X(i),H-7,t,{'text-anchor':'middle'});});
 if(cfg.vline){var vi=xs.indexOf(cfg.vline.x);if(vi>=0){var vx=X(vi-.5);el('line',{x1:vx,x2:vx,y1:m.t,y2:m.t+ih,stroke:C.muted,'stroke-width':1,opacity:.6},svg);txt(svg,vx+5,m.t+12,cfg.vline.label,{'font-size':11});txt(svg,vx-5,m.t+12,cfg.vline.before,{'font-size':11,'text-anchor':'end'});}}
 cfg.series.forEach(function(s){
  var dd='';s.v.forEach(function(v,i){dd+=(i?'L':'M')+X(i).toFixed(1)+' '+Yv(v).toFixed(1);});
  el('path',{d:dd,fill:'none',stroke:s.color,'stroke-width':2,'stroke-linejoin':'round','stroke-linecap':'round'},svg);
  el('circle',{cx:X(n-1),cy:Yv(s.v[n-1]),r:4.5,fill:s.color,stroke:C.surface,'stroke-width':2},svg);
  txt(svg,X(n-1)+9,Yv(s.v[n-1])+4+(s.dy||0),fv(s.v[n-1]),{'class':'val'});
 });
 var cross=el('line',{y1:m.t,y2:m.t+ih,stroke:C.muted,'stroke-width':1,opacity:0},svg);
 var dots=cfg.series.map(function(s){return el('circle',{r:4.5,fill:s.color,stroke:C.surface,'stroke-width':2,opacity:0},svg);});
 var hit=el('rect',{x:m.l-10,y:m.t,width:iw+20,height:ih+m.b,fill:'transparent'},svg);hit.style.cursor='crosshair';
 var tip=tipFor(host);
 function move(ev){var r=svg.getBoundingClientRect(),sx=W/r.width,px=(ev.clientX-r.left)*sx;var i=Math.round((px-m.l)/iw*(n-1));i=Math.max(0,Math.min(n-1,i));
  cross.setAttribute('x1',X(i));cross.setAttribute('x2',X(i));cross.setAttribute('opacity',.7);
  cfg.series.forEach(function(s,k){dots[k].setAttribute('cx',X(i));dots[k].setAttribute('cy',Yv(s.v[i]));dots[k].setAttribute('opacity',1);});
  showTip(host,tip,X(i)/sx,Yv(Math.max.apply(null,cfg.series.map(function(s){return s.v[i];})))/sx,function(t){tipHead(t,cfg.head?cfg.head(xs[i]):String(xs[i]));cfg.series.forEach(function(s){tipRow(t,cfg.series.length>1?s.color:null,s.name,fv(s.v[i])+(cfg.unit||''));});});}
 function leave(){cross.setAttribute('opacity',0);dots.forEach(function(d){d.setAttribute('opacity',0);});tip.style.opacity=0;}
 hit.addEventListener('pointermove',move);hit.addEventListener('pointerdown',move);hit.addEventListener('pointerleave',leave);
}
