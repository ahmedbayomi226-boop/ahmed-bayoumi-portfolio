(function(){
  var KEY='ab-lang', html=document.documentElement;
  function stored(){try{return localStorage.getItem(KEY)}catch(e){return null}}
  function apply(l){
    html.setAttribute('data-lang',l);
    html.setAttribute('lang',l);
    html.setAttribute('dir',l==='ar'?'rtl':'ltr');
    var i,el;
    var plain=document.querySelectorAll('[data-en]');
    for(i=0;i<plain.length;i++){el=plain[i];
      if(!el.hasAttribute('data-ar')) el.setAttribute('data-ar',el.textContent);
      el.textContent = (l==='en') ? el.getAttribute('data-en') : el.getAttribute('data-ar');
    }
    var rich=document.querySelectorAll('[data-en-html]');
    for(i=0;i<rich.length;i++){el=rich[i];
      if(!el.hasAttribute('data-ar-html')) el.setAttribute('data-ar-html',el.innerHTML);
      el.innerHTML = (l==='en') ? el.getAttribute('data-en-html') : el.getAttribute('data-ar-html');
    }
    var metas=document.querySelectorAll('[data-en-content]');
    for(i=0;i<metas.length;i++){el=metas[i];
      if(!el.hasAttribute('data-ar-content')) el.setAttribute('data-ar-content',el.getAttribute('content'));
      el.setAttribute('content', (l==='en') ? el.getAttribute('data-en-content') : el.getAttribute('data-ar-content'));
    }
    var btns=document.querySelectorAll('[data-lang-btn]');
    for(i=0;i<btns.length;i++){
      var on=btns[i].getAttribute('data-lang-btn')===l;
      btns[i].classList.toggle('on',on);
      btns[i].setAttribute('aria-pressed',on?'true':'false');
    }
    try{localStorage.setItem(KEY,l)}catch(e){}
  }
  var q=/[?&]lang=(en|ar)(?:&|$)/.exec(location.search);
  apply(q&&!stored()?q[1]:(stored()==='en'?'en':'ar'));
  document.addEventListener('click',function(e){
    var b=e.target.closest && e.target.closest('[data-lang-btn]');
    if(!b) return;
    e.preventDefault();
    apply(b.getAttribute('data-lang-btn'));
  });
})();
