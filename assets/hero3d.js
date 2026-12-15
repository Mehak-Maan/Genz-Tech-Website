(function(){try{
var T=window.THREE;if(!T||innerWidth<1180)return;
var host=document.createElement('div');host.setAttribute('aria-hidden','true');
host.style.cssText='position:absolute;left:0;right:0;top:112px;height:820px;pointer-events:none;z-index:6;transition:opacity .2s';
document.body.appendChild(host);
var ren=new T.WebGLRenderer({alpha:true,antialias:true});
ren.setPixelRatio(Math.min(devicePixelRatio,2));ren.outputEncoding=T.sRGBEncoding;ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=1.1;
var W=host.clientWidth,H=host.clientHeight;ren.setSize(W,H);host.appendChild(ren.domElement);
var sc=new T.Scene(),cam=new T.PerspectiveCamera(30,W/H,.1,60);cam.position.set(0,0,14);
var es=new T.Scene();es.add(new T.Mesh(new T.SphereGeometry(20,32,16),new T.MeshBasicMaterial({color:0x14142e,side:T.BackSide})));
function pn(x,y,z,c,k,sx,sy){var m=new T.Mesh(new T.PlaneGeometry(sx,sy),new T.MeshBasicMaterial({color:c,side:T.DoubleSide}));m.material.color.multiplyScalar(k);m.position.set(x,y,z);m.lookAt(0,0,0);es.add(m)}
pn(8,8,8,0xffffff,3,8,5);pn(-10,2,6,0xB44CFF,2.5,5,9);pn(6,-4,-9,0x12D8F2,2.5,9,4);pn(-4,-8,5,0xFF4D8D,2,8,3);
sc.environment=new T.PMREMGenerator(ren).fromScene(es,.04).texture;
var key=new T.DirectionalLight(0xffffff,1);key.position.set(3,5,8);sc.add(key);
var L1=new T.PointLight(0x12D8F2,30,30);L1.position.set(-6,3,4);sc.add(L1);
var L2=new T.PointLight(0xB44CFF,30,30);L2.position.set(6,-3,4);sc.add(L2);
function rr(w,h,r){var s=new T.Shape(),x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s}
function slab(w,h,d,r){var g=new T.ExtrudeGeometry(rr(w,h,r),{depth:d,bevelEnabled:true,bevelThickness:.03,bevelSize:.03,bevelSegments:4,curveSegments:10});g.translate(0,0,-d/2);return g}
function scr(w,h,r,tex){var g=new T.ShapeGeometry(rr(w,h,r),8),p=g.attributes.position,u=[];for(var i=0;i<p.count;i++)u.push((p.getX(i)+w/2)/w,(p.getY(i)+h/2)/h);g.setAttribute('uv',new T.Float32BufferAttribute(u,2));tex.encoding=T.sRGBEncoding;return new T.Mesh(g,new T.MeshBasicMaterial({map:tex,toneMapped:false}))}
function cv(w,h,f){var c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return new T.CanvasTexture(c)}
function grad(x,a,b,w,h){var g=x.createLinearGradient(0,0,w,h);['#FFC93C','#FF4D8D','#B44CFF','#4C7CFF','#12D8F2'].forEach(function(c,i){g.addColorStop(i/4,c)});return g}
function rect(x,a,b,w,h,r){x.beginPath();x.roundRect?x.roundRect(a,b,w,h,r):x.rect(a,b,w,h);x.fill()}
var neon=new T.Color(0xB44CFF),neon2=new T.Color(0x12D8F2),acc=[];
var body=new T.MeshPhysicalMaterial({color:0x0c0c1c,metalness:.85,roughness:.22,clearcoat:1,clearcoatRoughness:.1});
function rim(g,w,h,d,r){var m=new T.Mesh(slab(w,h,d,r),new T.MeshBasicMaterial({color:0xB44CFF}));acc.push(m.material);return m}
function grp(){var g=new T.Group();sc.add(g);return g}
// PHONE (mobile apps)
var ph=grp(),pb=new T.Mesh(slab(1.15,2.3,.14,.22),body);ph.add(pb);
var pr=rim(0,1.2,2.35,.1,.25);pr.position.z=-.03;ph.add(pr);
var ps=scr(1.0,2.12,.16,cv(256,540,function(x,w,h){x.fillStyle='#0b0b1e';x.fillRect(0,0,w,h);x.fillStyle=grad(x,0,0,w,h);rect(x,18,40,w-36,120,22);x.fillStyle='#fff';x.font='bold 34px system-ui';x.fillText('GZ',34,110);
 for(var i=0;i<3;i++){x.fillStyle='#17172f';rect(x,18,160+i*84,w-36,70,16);x.fillStyle=grad(x,0,0,w,h);rect(x,32,178+i*84,60,34,10);x.fillStyle='#2b2b50';rect(x,104,180+i*84,100,10,5);rect(x,104,200+i*84,70,10,5)}
 x.fillStyle='#17172f';rect(x,18,h-70,w-36,46,23);x.fillStyle=grad(x,0,0,w,h);[60,128,196].forEach(function(c){x.beginPath();x.arc(c,h-47,9,0,7);x.fill()})}));
ps.position.z=.1;ph.add(ps);
// BROWSER (web)
var br=grp(),bb=new T.Mesh(slab(3.1,1.95,.12,.16),body);br.add(bb);
var brr=rim(0,3.16,2.01,.08,.18);brr.position.z=-.03;br.add(brr);
var bs=scr(2.94,1.78,.12,cv(588,356,function(x,w,h){x.fillStyle='#0b0b1e';x.fillRect(0,0,w,h);x.fillStyle='#14142c';x.fillRect(0,0,w,34);['#FF5F57','#FEBC2E','#28C840'].forEach(function(c,i){x.fillStyle=c;x.beginPath();x.arc(18+i*18,17,5,0,7);x.fill()});x.fillStyle='#22224a';rect(x,90,8,w-180,18,9);
 x.fillStyle=grad(x,0,0,w,h);rect(x,24,56,250,96,14);x.fillStyle='#fff';x.font='bold 26px system-ui';x.fillText('Turning Ideas',40,92);x.fillText('into Technology',40,124);
 ['#FFC93C','#FF4D8D','#B44CFF','#12D8F2'].forEach(function(c,i){x.fillStyle=c;rect(x,300,60+i*24,60+((i*53)%120),10,5);x.fillStyle='#2b2b50';rect(x,300+70+((i*53)%120),60+i*24,150-((i*53)%120),10,5)});
 for(var i=0;i<3;i++){x.fillStyle='#17172f';rect(x,24+i*186,180,170,150,14);x.fillStyle=grad(x,0,0,w,h);rect(x,40+i*186,196,40,40,10);x.fillStyle='#2b2b50';rect(x,40+i*186,252,120,10,5);rect(x,40+i*186,274,90,10,5)}}));
bs.position.z=.09;br.add(bs);
// AI CHIP
var ch=grp(),cb=new T.Mesh(slab(1.7,1.7,.18,.14),body);ch.add(cb);
var pm=new T.MeshStandardMaterial({color:0xc9cde6,metalness:1,roughness:.3});
for(var s=0;s<4;s++)for(var i=0;i<7;i++){var pin=new T.Mesh(new T.BoxGeometry(.07,.26,.05),pm),o=-.66+i*.22,q=s*Math.PI/2;pin.position.set(Math.cos(q)*0+(s%2?0:o),0,0);
 if(s===0)pin.position.set(o,.95,0);if(s===1){pin.rotation.z=Math.PI/2;pin.position.set(.95,o,0)}if(s===2)pin.position.set(o,-.95,0);if(s===3){pin.rotation.z=Math.PI/2;pin.position.set(-.95,o,0)}ch.add(pin)}
var cs=scr(1.15,1.15,.12,cv(256,256,function(x,w,h){x.fillStyle='#0b0b1e';x.fillRect(0,0,w,h);x.strokeStyle=grad(x,0,0,w,h);x.lineWidth=5;x.lineCap='round';
 [[20,60,80,60,110,90],[236,60,176,60,146,90],[20,196,80,196,110,166],[236,196,176,196,146,166],[128,12,128,60,128,80],[128,244,128,196,128,176]].forEach(function(p){x.beginPath();x.moveTo(p[0],p[1]);x.lineTo(p[2],p[3]);x.lineTo(p[4],p[5]);x.stroke()});
 x.fillStyle=grad(x,0,0,w,h);x.font='bold 96px system-ui';x.textAlign='center';x.textBaseline='middle';x.fillText('AI',128,132)}));
cs.position.z=.13;ch.add(cs);
var cr=rim(0,1.76,1.76,.12,.17);cr.position.z=-.03;ch.add(cr);
// LENS (computer vision)
var ln=grp(),lm=new T.MeshStandardMaterial({color:0x1b1b30,metalness:1,roughness:.25});
var o1=new T.Mesh(new T.TorusGeometry(.85,.2,24,64),lm);ln.add(o1);
var rg=new T.Mesh(new T.TorusGeometry(.62,.05,16,64),new T.MeshBasicMaterial({color:0x12D8F2}));rg.position.z=.08;ln.add(rg);acc.push(rg.material);
var gl=new T.Mesh(new T.SphereGeometry(.58,48,32),new T.MeshPhysicalMaterial({color:0x05050f,metalness:1,roughness:.04,clearcoat:1}));gl.scale.z=.55;ln.add(gl);
var ir=new T.Mesh(new T.TorusGeometry(.3,.035,12,48),new T.MeshBasicMaterial({color:0xB44CFF}));ir.position.z=.3;ln.add(ir);acc.push(ir.material);
var ct=new T.Mesh(new T.SphereGeometry(.09,16,12),new T.MeshBasicMaterial({color:0xFFC93C}));ct.position.z=.32;ln.add(ct);
var items=[[br,-.79,.42,.62,.5],[ph,.82,.4,.82,2],[ln,-.7,-.5,.85,4],[ch,.68,-.5,.78,5.5]];
// dust
var N=90,pa=new Float32Array(N*3);for(var i=0;i<N;i++){pa[i*3]=(Math.random()-.5)*16;pa[i*3+1]=(Math.random()-.5)*8;pa[i*3+2]=(Math.random()-.5)*6-1}
var pg=new T.BufferGeometry();pg.setAttribute('position',new T.BufferAttribute(pa,3));
var pts=new T.Points(pg,new T.PointsMaterial({color:0xffffff,size:.06,transparent:true,opacity:.55,depthWrite:false,blending:T.AdditiveBlending}));sc.add(pts);
var hw=Math.tan(15*Math.PI/180)*14*(W/H),hh=3.9;
items.forEach(function(it){it[0].scale.setScalar(it[3]);it[0].userData.bx=it[1]*hw;it[0].userData.by=it[2]*hh;it[0].userData.ph=it[4]});
var mx=0,my=0;addEventListener('pointermove',function(e){mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1},{passive:true});
var t0=performance.now(),n=0;
function fr(){requestAnimationFrame(fr);
 var sy=scrollY,op=Math.max(0,1-sy/560);host.style.opacity=op;if(document.hidden||op<=0)return;
 var t=(performance.now()-t0)/1000;
 items.forEach(function(it){var g=it[0],u=g.userData,p=u.ph;
  g.position.set(u.bx+mx*.35*Math.sign(u.bx)*-1,u.by+Math.sin(t*1.1+p)*.2+sy*.004,0);
  g.rotation.y=-mx*.45+Math.sin(t*.6+p)*.18+(u.bx<0?.35:-.35)+sy*.003;
  g.rotation.x=my*.25+Math.sin(t*.8+p)*.07;g.rotation.z=Math.sin(t*.5+p)*.04});
 ir.rotation.z=t*.8;rg.rotation.z=-t*.4;ct.scale.setScalar(1+Math.sin(t*3)*.25);
 pts.rotation.y=t*.02;pts.position.y=sy*.002;
 if(++n%40===0){try{var cs2=getComputedStyle(document.documentElement),a=cs2.getPropertyValue('--c4').trim(),b=cs2.getPropertyValue('--c6').trim(),c=cs2.getPropertyValue('--c1').trim();
  if(a){neon.set(a);L2.color.set(a)}if(b){neon2.set(b);L1.color.set(b)}if(c)ct.material.color.set(c);
  acc.forEach(function(m,i){m.color.copy(i%2?neon2:neon)});pts.material.color.set(b||'#ffffff')}catch(_){}}
 ren.render(sc,cam)}
fr();

addEventListener('resize',function(){host.style.display=innerWidth<1180?'none':''});
}catch(_){}})();
