(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var WA='97333682810';
// real screenshots
(function(){var S=window.SHOTS||{};$$('img[data-shot]').forEach(function(im){var k=im.getAttribute('data-shot');if(S[k])im.src=S[k]})})();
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
grid($('#cv1'),'rgba(233,228,212,.10)','rgba(217,155,69,.10)');grid($('#cv2'),'rgba(233,228,212,.07)','rgba(217,155,69,.06)');
// showreel scroll grow (eased toward target for smooth motion)
var reel=$('#reel'),rs=$('.rs'),caps=['بوابة المواطن – السادات','طلبك – توصيل كفر داود','My Clinic – حجز العيادات','Bayoumi Store','معرض وليد بيومي'],sl=$$('.slide'),cur=0,pc=0,pt=0,run=false;
function cl(x){return x<0?0:x>1?1:x}
function target(){var r=reel.getBoundingClientRect(),vh=innerHeight,tot=reel.offsetHeight-vh;pt=cl(-r.top/(tot*.7));
var k=Math.min(sl.length-1,Math.floor(cl(-r.top/tot)*sl.length));if(k!==cur){sl[cur].classList.remove('on');sl[k].classList.add('on');cur=k;$('#rcap').textContent=caps[k]}
if(!run){run=true;requestAnimationFrame(step)}}
function step(){pc+=(pt-pc)*.12;if(Math.abs(pt-pc)<.0005)pc=pt;var mob=innerWidth<=900,vh=innerHeight,h0=mob?innerWidth*.7:innerWidth*.40,h1=vh-100,px0=mob?16:innerWidth*.11;
rs.style.setProperty('--h',(h0+(h1-h0)*pc)+'px');rs.style.setProperty('--px',(px0*(1-pc))+'px');
if(pc!==pt)requestAnimationFrame(step);else run=false}
addEventListener('scroll',target,{passive:true});addEventListener('resize',target);target();pc=pt;step();
// phone carousel: finger swipe + tilt
var cs=$('#cs'),cph=$$('.cph');
function tilt(){var W=cs.clientWidth,l=cs.scrollLeft;cph.forEach(function(e){var d=(e.offsetLeft+115-l-W/2)/W;d=Math.max(-1,Math.min(1,d));e.style.setProperty('--ry',(-d*28)+'deg');e.style.setProperty('--rz',(d*4)+'deg');e.style.setProperty('--ty',(Math.abs(d)*34)+'px')})}
cs.addEventListener('scroll',function(){requestAnimationFrame(tilt)},{passive:true});addEventListener('resize',tilt);
cs.scrollLeft=cph[2].offsetLeft+115-cs.clientWidth/2;tilt();
var dn=false,sx=0,s0=0;cs.addEventListener('pointerdown',function(e){if(e.pointerType==='touch')return;dn=true;sx=e.clientX;s0=cs.scrollLeft;cs.classList.add('drag')});
addEventListener('pointermove',function(e){if(dn)cs.scrollLeft=s0-(e.clientX-sx)});addEventListener('pointerup',function(){dn=false;cs.classList.remove('drag')});
// count up + steps in
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io.unobserve(e.target);var t=e.target;
if(t.classList.contains('sn2')){var to=+t.dataset.to,s=performance.now();(function f(n){var p=Math.min(1,(n-s)/1600),v=Math.round(to*(1-Math.pow(1-p,3)));t.firstChild.textContent=v;if(p<1)requestAnimationFrame(f)})(s)}else t.classList.add('show')})},{threshold:.3});
$$('.sn2,.step,.rv').forEach(function(e){io.observe(e)});
// form -> whatsapp
$('#f').onsubmit=function(e){e.preventDefault();var f=e.target,msg='السلام عليكم، أنا '+f.n.value+(f.n2.value?' ('+f.n2.value+')':'')+'\nمحتاج: '+f.t.value+(f.d.value?'\n'+f.d.value:'');window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(msg),'_blank')};
})();
