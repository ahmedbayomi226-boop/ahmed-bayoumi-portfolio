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
