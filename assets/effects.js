
(function(){try{
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
var fine=matchMedia('(pointer:fine)').matches,card=null,mag=null;
function rel(el){el.classList.remove('z3on');el.style.transition='transform .5s cubic-bezier(.2,.8,.2,1)';el.style.transform=''}
function relMag(el){el.style.transition='transform .4s cubic-bezier(.2,.8,.2,1)';el.style.transform=''}
var w=document.createElement("div");
document.addEventListener('pointermove',function(e){try{
 if(!fine)return;
 var x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;
 var coin=document.querySelector('.coin');
 if(coin&&coin.parentElement){var pe=coin.parentElement;pe.style.transition='transform .2s ease-out';pe.style.transform='rotateY('+(x*18)+'deg) rotateX('+(-y*14)+'deg)'}
 w.style.setProperty('--px',x*2);w.style.setProperty('--py',y*2);
 var t=e.target.closest?e.target.closest('.lift'):null;
 if(card&&card!==t){rel(card);card=null}
 if(t){var r=t.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height,m=Math.min(9,Math.max(4,900/r.width));
  if(getComputedStyle(t).position==='static')t.style.position='relative';
  t.classList.add('z3on');t.style.setProperty('--gx',px*100+'%');t.style.setProperty('--gy',py*100+'%');
  t.style.transition='transform .12s ease-out';
  t.style.transform='perspective(900px) rotateX('+((.5-py)*m)+'deg) rotateY('+((px-.5)*m*1.2)+'deg) translateZ(10px)';card=t}
 var b=e.target.closest?e.target.closest('.btn'):null;
 if(mag&&mag!==b){relMag(mag);mag=null}
 if(b){var s=b.getBoundingClientRect();b.style.transition='transform .15s ease-out';
  b.style.transform='translate('+((e.clientX-s.left-s.width/2)*.22)+'px,'+((e.clientY-s.top-s.height/2)*.35)+'px)';mag=b}
}catch(_){}},{passive:true});
document.addEventListener('mouseleave',function(){if(card){rel(card);card=null}if(mag){relMag(mag);mag=null}});
}catch(_){}})();
