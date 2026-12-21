(function(){
  var reel=document.getElementById('reel');
  if(!reel) return;
  var slides=[].slice.call(reel.querySelectorAll('.slide'));
  var segsBox=document.getElementById('segs');
  var num=document.getElementById('reelNum');
  var n=slides.length, cur=0, timer=null, DUR=5000;
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // build segments
  var segs=[];
  for(var i=0;i<n;i++){
    var s=document.createElement('button');
    s.className='seg'; s.type='button';
    s.setAttribute('aria-label','Go to slide '+(i+1));
    s.innerHTML='<i></i>';
    (function(k){ s.addEventListener('click',function(){ go(k); restart(); }); })(i);
    segsBox.appendChild(s); segs.push(s);
  }

  function paint(){
    for(var i=0;i<n;i++){
      var off=(i-cur+n)%n; // 0 cur, 1 next, n-1 prev
      var cls='';
      if(off===0) cls='cur'; else if(off===1) cls='next'; else if(off===n-1) cls='prev';
      slides[i].className='slide'+(cls?' '+cls:'');
      if(i<2) slides[i].setAttribute('aria-hidden', cls==='cur'?'false':'true');
    }
    num.textContent=('0'+(cur+1)).slice(-2);
    for(var j=0;j<segs.length;j++){
      segs[j].className='seg'+(j<cur?' done':'')+(j===cur?' on':'');
    }
  }
  function go(k){ cur=(k+n)%n; paint(); }
  function next(){ go(cur+1); }
  function restart(){
    if(timer){clearInterval(timer);timer=null;}
    var s=segs[cur];
    if(s){ s.classList.remove('on'); void s.offsetWidth; s.classList.add('on'); }
    if(!reduce) timer=setInterval(next,DUR);
  }

  // progressive image loading: first two now, the rest when idle
  function load(i){
    var img=slides[i] && slides[i].querySelector('img[data-src]');
    if(!img) return;
    img.src=img.getAttribute('data-src');
    img.removeAttribute('data-src');
  }
  load(1);
  var rest=function(){ load(2); load(3); load(4); };
  if('requestIdleCallback' in window) requestIdleCallback(rest,{timeout:1800});
  else setTimeout(rest,1200);

  paint(); restart();

  reel.addEventListener('mouseenter',function(){ if(timer){clearInterval(timer);timer=null;} });
  reel.addEventListener('mouseleave',restart);
  document.addEventListener('visibilitychange',function(){
    if(document.hidden){ if(timer){clearInterval(timer);timer=null;} }
    else restart();
  });
  document.addEventListener('keydown',function(e){
    if(e.key==='ArrowRight'){ next(); restart(); }
    if(e.key==='ArrowLeft'){ go(cur-1); restart(); }
  });

  // header state
  var head=document.querySelector('header.site');
  var onScroll=function(){ head.classList.toggle('on', window.scrollY>24); };
  onScroll();
  window.addEventListener('scroll',onScroll,{passive:true});

  // scroll reveals
  var els=[].slice.call(document.querySelectorAll('.reveal'));
  if(!('IntersectionObserver' in window)){ els.forEach(function(el){el.classList.add('in');}); return; }
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); } });
  },{rootMargin:'0px 0px -12% 0px',threshold:0.12});
  els.forEach(function(el){ io.observe(el); });

  // pointer parallax on the reel (desktop only)
  if(!reduce && window.matchMedia('(pointer:fine)').matches){
    var raf=null,px=0,py=0;
    reel.addEventListener('mousemove',function(e){
      var r=reel.getBoundingClientRect();
      px=((e.clientX-r.left)/r.width-0.5)*14;
      py=((e.clientY-r.top)/r.height-0.5)*8;
      if(raf) return;
      raf=requestAnimationFrame(function(){
        raf=null;
        var s=reel.querySelector('.slide.cur');
        if(s) s.style.transform='translate3d('+px.toFixed(1)+'px,'+py.toFixed(1)+'px,0) scale(1)';
      });
    });
    reel.addEventListener('mouseleave',function(){
      var s=reel.querySelector('.slide.cur');
      if(s) s.style.transform='';
    });
  }
})();

/* process films: muted autoplay while in view, tap for sound */
(function(){
  var clips=[].slice.call(document.querySelectorAll('.film video'));
  if(!clips.length) return;
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function sound(v,on){
    v.muted=!on;
    var b=v.parentNode.querySelector('.sound');
    if(b){ b.classList.toggle('on',on); b.setAttribute('aria-pressed',on?'true':'false'); }
  }
  function play(v){ var p=v.play(); if(p&&p.catch) p.catch(function(){}); }
  function solo(v){ clips.forEach(function(o){ if(o!==v) sound(o,false); }); }
  clips.forEach(function(v){
    v.addEventListener('click',function(){
      if(v.paused){ play(v); sound(v,true); solo(v); return; }
      if(v.muted){ sound(v,true); solo(v); } else { sound(v,false); }
    });
    var b=v.parentNode.querySelector('.sound');
    if(b) b.addEventListener('click',function(e){ e.preventDefault(); e.stopPropagation(); v.click(); });
  });
  if(reduce || !('IntersectionObserver' in window)) return;
  var io=new IntersectionObserver(function(es){
    es.forEach(function(en){
      if(en.isIntersecting) play(en.target); else en.target.pause();
    });
  },{threshold:0.4});
  clips.forEach(function(v){ io.observe(v); });
})();

/* client reviews: swipe on touch, arrows + keyboard on desktop, RTL aware */
(function(){
  var box=document.getElementById('revs');
  if(!box) return;
  var track=document.getElementById('revTrack');
  var items=[].slice.call(track.children);
  if(!items.length) return;
  var prev=box.querySelector('[data-rev="prev"]');
  var next=box.querySelector('[data-rev="next"]');
  var num=document.getElementById('revNum');
  var total=document.getElementById('revTotal');
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var i=0;
  if(total) total.textContent=('0'+items.length).slice(-2);
  function rtl(){ return document.documentElement.getAttribute('dir')==='rtl'; }
  function paint(){
    if(num) num.textContent=('0'+(i+1)).slice(-2);
    if(prev) prev.disabled = i<=0;
    if(next) next.disabled = i>=items.length-1;
  }
  function pitch(){
    if(items.length>1){
      var a=items[0].getBoundingClientRect(), b=items[1].getBoundingClientRect();
      var d=Math.abs(b.left-a.left);
      if(d>1) return d;
    }
    return track.clientWidth;
  }
  function maxScroll(){ return Math.max(0, track.scrollWidth-track.clientWidth); }
  function nearest(){
    var max=maxScroll(), pos=Math.abs(track.scrollLeft);
    if(max>2 && pos>=max-6) return items.length-1;
    if(max>2 && pos<=2) return 0;
    var t=track.getBoundingClientRect(), start=rtl()?t.right:t.left, best=0, bd=1e9;
    items.forEach(function(el,k){
      var r=el.getBoundingClientRect();
      var d=Math.abs((rtl()?r.right:r.left)-start);
      if(d<bd){ bd=d; best=k; }
    });
    return best;
  }
  function toIndex(k){
    var want=Math.max(0,Math.min(maxScroll(), k*pitch()));
    track.scrollTo({left: rtl()? -want : want, behavior: reduce?'auto':'smooth'});
  }
  function step(dir){
    var cur=nearest();
    var target=Math.max(0, Math.min(items.length-1, cur+dir));
    if(target===cur) return;
    toIndex(target);
  }
  function fades(){
    if(box.classList.contains('rev-static')){ return; }
    var max=maxScroll(), pos=Math.abs(track.scrollLeft);
    var atStart=pos<=4, atEnd=max<=2||pos>=max-4;
    box.classList.toggle('rev-fade-end', atStart&&!atEnd);
    box.classList.toggle('rev-fade-start', atEnd&&!atStart);
    box.classList.toggle('rev-fade-both', !atStart&&!atEnd);
  }
  /* reserve trailing space so every card can sit exactly at the start edge:
     one arrow press then always advances exactly one card, at every width */
  function layout(){
    track.style.setProperty('--revpad','0px');
    var p=pitch(), m=maxScroll(), fits=m<=2;
    box.classList.toggle('rev-static', fits);
    if(!fits){
      track.style.setProperty('--revpad', Math.max(0,(items.length-1)*p-m)+'px');
    }
    i = fits ? 0 : nearest();
    paint();
    fades();
  }
  var tick=null;
  track.addEventListener('scroll',function(){
    if(tick) return;
    tick=setTimeout(function(){ tick=null; i=nearest(); paint(); fades(); },120);
  },{passive:true});
  if(prev) prev.addEventListener('click',function(){ step(-1); });
  if(next) next.addEventListener('click',function(){ step(1); });
  track.addEventListener('keydown',function(e){
    var fwd = rtl()?'ArrowLeft':'ArrowRight';
    var back= rtl()?'ArrowRight':'ArrowLeft';
    if(e.key===fwd){ e.preventDefault(); e.stopPropagation(); step(1); }
    else if(e.key===back){ e.preventDefault(); e.stopPropagation(); step(-1); }
  });
  var rt=null;
  window.addEventListener('resize',function(){ clearTimeout(rt); rt=setTimeout(layout,150); },{passive:true});
  if(document.fonts && document.fonts.ready && document.fonts.ready.then){ document.fonts.ready.then(layout); }
  window.addEventListener('load',layout);
  layout();
})();
