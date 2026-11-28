(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var WA='97333682810';
// burger
var b=$('.burger'),m=$('.pm-menu');b.onclick=function(){var o=m.hidden;m.hidden=!o;b.setAttribute('aria-expanded',o)};
$$('.pm-menu a').forEach(function(a){a.onclick=function(){m.hidden=true}});
// tabs
$$('.sc-tab').forEach(function(t){t.onclick=function(){var i=t.dataset.i;$$('.sc-tab').forEach(function(x){x.classList.toggle('on',x===t)});$$('.panel').forEach(function(p){p.hidden=p.dataset.i!==i})}});
$$('.acc-h').forEach(function(h){h.onclick=function(){var a=h.parentNode,o=a.classList.toggle('open');$('.acc-b',a).hidden=!o;$('.pm',h).textContent=o?'−':'+'}});
// canvas grid
function grid(cv,col,bg){var c=cv.getContext('2d'),w,h,t=0;function rs(){var r=cv.getBoundingClientRect(),d=window.devicePixelRatio||1;w=cv.width=r.width*d;h=cv.height=r.height*d;c.setTransform(d,0,0,d,0,0);w/=d;h/=d}rs();window.addEventListener('resize',rs);
function f(){t+=.4;c.clearRect(0,0,w,h);var s=46,ox=t%s,oy=t%s;c.strokeStyle=col;c.lineWidth=1;c.beginPath();for(var x=-s+ox;x<w;x+=s){c.moveTo(x,0);c.lineTo(x,h)}for(var y=-s+oy;y<h;y+=s){c.moveTo(0,y);c.lineTo(w,y)}c.stroke();
for(var i=0;i<6;i++){var px=((i*197+t*2.2)%(w+s))-s/2,py=Math.round(((i*131)%h)/s)*s+oy;c.fillStyle=bg;c.fillRect(Math.round(px/s)*s+ox-s,py-s,s,s)}requestAnimationFrame(f)}
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)f();else{t=0;f=null}}
grid($('#cv1'),'rgba(0,0,0,.09)','rgba(218,55,80,.12)');grid($('#cv2'),'rgba(255,255,255,.16)','rgba(255,255,255,.08)');
// showreel scroll grow
var reel=$('#reel'),rs=$('.rs'),caps=['بوابة المواطن – السادات','طلبك – توصيل كفر داود','My Clinic – حجز العيادات','Bayoumi Store','معرض وليد بيومي'],sl=$$('.slide'),cur=0;
function ease(x){return x<0?0:x>1?1:x}
function scroll(){var r=reel.getBoundingClientRect(),vh=innerHeight,tot=reel.offsetHeight-vh,p=ease(-r.top/(tot*.7)),mob=innerWidth<=900;
var h0=mob?innerWidth*.7:innerWidth*.40,h1=vh-72,px0=mob?16:innerWidth*.11;
rs.style.setProperty('--h',(h0+(h1-h0)*p)+'px');rs.style.setProperty('--px',(px0*(1-p))+'px');
var k=Math.min(sl.length-1,Math.floor(ease(-r.top/tot)*sl.length));if(k!==cur){sl[cur].classList.remove('on');sl[k].classList.add('on');cur=k;$('#rcap').textContent=caps[k]}
// carousel
var car=$('#car'),cr=car.getBoundingClientRect(),q=(vh-cr.top)/(vh+cr.height),tr=$('.ctrack'),ph=$$('.cph'),W=car.clientWidth,tw=ph.length*270;
var x=(W-tw)/2+(q-.5)*320;tr.style.transform='translateX('+x+'px)';
ph.forEach(function(e,i){var cx=x+i*270+115,d=(cx-W/2)/W;e.style.setProperty('--ry',(-d*26)+'deg');e.style.setProperty('--rz',(d*4)+'deg');e.style.marginTop=(Math.abs(d)*30)+'px'})}
var tk=false;addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(function(){tk=false;scroll()})}},{passive:true});addEventListener('resize',scroll);scroll();
// count up + steps in
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io.unobserve(e.target);var t=e.target;
if(t.classList.contains('sn2')){var to=+t.dataset.to,s=performance.now();(function f(n){var p=Math.min(1,(n-s)/1600),v=Math.round(to*(1-Math.pow(1-p,3)));t.firstChild.textContent=v;if(p<1)requestAnimationFrame(f)})(s)}else t.classList.add('show')})},{threshold:.3});
$$('.sn2,.step').forEach(function(e){io.observe(e)});
// form -> whatsapp
$('#f').onsubmit=function(e){e.preventDefault();var f=e.target,msg='السلام عليكم، أنا '+f.n.value+(f.n2.value?' ('+f.n2.value+')':'')+'\nمحتاج: '+f.t.value+(f.d.value?'\n'+f.d.value:'');window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(msg),'_blank')};
})();
