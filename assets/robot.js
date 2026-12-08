
(function(){try{
var R=document.documentElement;
setInterval(function(){var g=document.querySelector('.gz');if(!g)return;var cs=getComputedStyle(g);['--c1','--c3','--c4','--c6'].forEach(function(k){var v=cs.getPropertyValue(k);if(v)R.style.setProperty(k,v.trim())})},700);
function box(w,h,d,c){var e=document.createElement('div');e.className='rb '+(c||'');e.style.cssText='--w:'+w+'px;--h:'+h+'px;--d:'+d+'px';e.innerHTML='<i></i><i></i><i></i><i></i><i></i><i></i>';return e}
function part(t,cls){var p=document.createElement('div');p.className='zp '+(cls||'');p.style.transform=t||'';return p}
var r=document.createElement('div');r.className='zr';r.setAttribute('aria-label','Gen-Z bot');r.setAttribute('role','img');
var s=document.createElement('div');s.className='zs';var i=document.createElement('div');i.className='zi';
var tor=part('translate3d(0,22px,0)');tor.appendChild(box(54,60,36));
var chest=part('translate3d(0,18px,19px)');chest.appendChild(box(18,18,3,'g'));
var hd=part('', 'zh');hd.appendChild(box(64,52,50));
[-15,15].forEach(function(x){var e=part('translate3d('+x+'px,-4px,26px)');var d=document.createElement('div');d.className='ze';e.appendChild(d);hd.appendChild(e)});
var mo=part('translate3d(0,14px,26px)');var m=document.createElement('div');m.className='zm';mo.appendChild(m);hd.appendChild(mo);
var an=part('translate3d(0,-36px,0)');an.appendChild(box(4,18,4));
var bl=part('translate3d(0,-50px,0)');bl.appendChild(box(10,10,10,'g'));
var ea=part('translate3d(-35px,0,0)');ea.appendChild(box(7,20,20));var eb=part('translate3d(35px,0,0)');eb.appendChild(box(7,20,20));
[an,bl,ea,eb].forEach(function(x){hd.appendChild(x)});
function arm(x,c){var a=part('translate3d('+x+'px,-4px,0)','za '+c);if(c==='zal')a.style.animationDelay='-1.5s';var inner=part('translate3d(0,24px,0)');inner.appendChild(box(13,48,16));a.appendChild(inner);return a}
var jet=document.createElement('div');jet.className='zj';
[tor,chest,arm(-38,'zal'),arm(38,'zar'),hd].forEach(function(x){i.appendChild(x)});
s.appendChild(i);s.appendChild(jet);r.appendChild(s);
var b=document.createElement('div');b.className='zb';r.appendChild(b);document.body.appendChild(r);
var L=['Hi! I\u2019m Gen-Z Bot \uD83D\uDC4B','Got an idea? Let\u2019s build it.','Beep boop. Websites, apps, AI.','Hover the cards, they tilt!','Tap me again, I dare you.'],n=0,tm;
function say(t,w){if(r.classList.contains('zd')||bblk())return;clearTimeout(tm);b.textContent=t;r.classList.add('sp');if(w)r.classList.add('hi');tm=setTimeout(function(){r.classList.remove('sp','hi')},2600)}
r.addEventListener('click',function(){say(L[n++%L.length],1)});
setTimeout(function(){say(L[0],1)},1400);
setInterval(function(){if(!r.classList.contains('sp'))say(L[1+Math.floor(Math.random()*4)],1)},14000);
function look(x,y){var cx=r.getBoundingClientRect(),dx=(x-(cx.left+cx.width/2))/innerWidth,dy=(y-(cx.top+60))/innerHeight;
 r.style.setProperty('--hy',Math.max(-42,Math.min(42,dx*70))+'deg');r.style.setProperty('--hx',Math.max(-22,Math.min(22,-dy*40))+'deg');
 r.style.setProperty('--ry',Math.max(-20,Math.min(20,dx*30))+'deg');r.style.setProperty('--rx',Math.max(-8,Math.min(8,-dy*14))+'deg')}
document.addEventListener('pointermove',function(e){look(e.clientX,e.clientY)},{passive:true});
var cur={x:0,y:0,w:170};
function rects(y0){var out=[],tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null),n,rg=document.createRange(),sx=scrollX,sy=scrollY;
 while(n=tw.nextNode()){if(!n.nodeValue.trim())continue;var p=n.parentElement;if(!p||r.contains(p)||/^(SCRIPT|STYLE|NOSCRIPT|TITLE)$/.test(p.tagName))continue;
  rg.selectNodeContents(n);var rs=rg.getClientRects();for(var i=0;i<rs.length;i++){var q=rs[i];if(q.width>1&&q.height>1&&q.bottom+sy>y0)out.push({left:q.left+sx,right:q.right+sx,top:q.top+sy,bottom:q.bottom+sy})}}
 document.querySelectorAll('img,input,textarea,select,button').forEach(function(e){if(r.contains(e))return;var q=e.getBoundingClientRect();if(q.width>1&&q.height>1&&q.bottom+sy>y0&&getComputedStyle(e).pointerEvents!=='none')out.push({left:q.left+sx,right:q.right+sx,top:q.top+sy,bottom:q.bottom+sy})});
 return out}
function hit(rs,x,y,w,h){for(var i=0;i<rs.length;i++){var q=rs[i];if(q.left<x+w-18&&q.right>x+18&&q.top<y+h&&q.bottom>y+8)return true}return false}
function docH(){return Math.max(document.documentElement.scrollHeight,document.body.scrollHeight)}
function bblk(){var x=r.classList.contains('zlb')?cur.x:cur.x+cur.w-240;return hit(rects(cur.y-60),x,cur.y-50,240,44)}
function place(){var S=innerWidth<700?.7:1,w=170*S,W=document.documentElement.clientWidth,top=docH()-260,y=top+250-250*S,rs=rects(y-10),best=14;
 for(var dx=14;dx<W-w-10;dx+=46){if(!hit(rs,W-dx-w,y,w,250*S)){best=dx;break}}
 r.style.setProperty('--zt',top+'px');r.style.setProperty('--zx',best+'px');r.classList.toggle('zlb',(W-best-w)<80);cur={x:W-best-w,y:y,w:w}}
setInterval(place,1500);addEventListener('resize',place);setTimeout(place,300);setTimeout(place,1500);
}catch(_){}})();
