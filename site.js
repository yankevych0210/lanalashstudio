/* Lana Lash Studio: shared page script for index.html and the service pages.
   Every block checks that its markup exists, so a page only needs the parts it uses. */
(function(){
  function $(id){return document.getElementById(id)}
  function all(sel,root){return [].slice.call((root||document).querySelectorAll(sel))}
  var hasIO='IntersectionObserver' in window;

  /* header: solid background after scrolling */
  var top=$('top');
  if(top){
    var onScroll=function(){top.classList.toggle('solid',window.scrollY>30)};
    window.addEventListener('scroll',onScroll,{passive:true});onScroll();
  }

  /* mobile dock: only after the hero buttons scroll out of view, hidden while the booking section is on screen */
  var dock=$('dock'),heroCta=document.querySelector('.hero .cta'),bookSec=$('book');
  if(dock&&heroCta&&hasIO){
    var heroOut=false,bookIn=false;
    var dockUpd=function(){dock.classList.toggle('show',heroOut&&!bookIn)};
    new IntersectionObserver(function(es){es.forEach(function(e){heroOut=!e.isIntersecting&&e.boundingClientRect.top<0;dockUpd()})}).observe(heroCta);
    if(bookSec)new IntersectionObserver(function(es){es.forEach(function(e){bookIn=e.isIntersecting;dockUpd()})},{threshold:.15}).observe(bookSec);
  }

  function trap(box){box.addEventListener('keydown',function(e){if(e.key!=='Tab')return;var f=all('a[href],button,input',box).filter(function(x){return x.offsetParent!==null});if(!f.length)return;var a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}})}

  /* "Where would you like to book?" popup */
  var bm=$('bm'),lastB=null;
  function closeBm(){bm.classList.remove('on');bm.setAttribute('aria-hidden','true');document.body.style.overflow='';if(lastB)lastB.focus()}
  if(bm){
    var openBm=function(e){e.preventDefault();lastB=e.currentTarget;bm.classList.add('on');bm.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';setTimeout(function(){$('bmX').focus()},60)};
    trap(bm);
    all('[data-book]').forEach(function(a){a.addEventListener('click',openBm)});
    $('bmX').addEventListener('click',closeBm);
    bm.addEventListener('click',function(e){if(e.target===bm)closeBm()});
    $('bmMsg').addEventListener('click',function(){closeBm()});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&bm.classList.contains('on'))closeBm()});
  }

  /* studio switch for prices (Walnut Creek / San Francisco) */
  var URLS={wc:'https://squareup.com/appointments/book/LARVSCFZRRH7C',sf:'https://book.squareup.com/appointments/qwq980o9ct9uzz/location/L31MBMGTP0F4V/services/PGZ2VXGY53RVL722AHDLR3G5'};
  function setStudio(k){
    all('#studioSwitch .sbtn').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.s===k)});
    all('[data-studio]').forEach(function(p){p.hidden=p.dataset.studio!==k});
  }
  all('#studioSwitch .sbtn').forEach(function(b){b.addEventListener('click',function(){setStudio(b.dataset.s)})});

  /* full-screen menu */
  var mb=$('menuBtn'),ov=$('overlay');
  function setMenu(o){document.body.classList.toggle('menu-open',o);mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'Close menu':'Open menu');ov.setAttribute('aria-hidden',!o);document.body.style.overflow=o?'hidden':''}
  if(mb&&ov){
    mb.addEventListener('click',function(){setMenu(!document.body.classList.contains('menu-open'))});
    all('a',ov).forEach(function(a){a.addEventListener('click',function(){setMenu(false)})});
  }

  /* reveal on scroll */
  var els=all('[data-reveal]');
  if(hasIO){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
    els.forEach(function(el){el.style.transitionDelay=(([].indexOf.call(el.parentElement.children,el))%4*.08)+'s';io.observe(el)});
  } else els.forEach(function(el){el.classList.add('in')});

  /* accordions (services, FAQ) */
  all('[data-acc]').forEach(function(list){
    all('.svc>button',list).forEach(function(b){
      b.addEventListener('click',function(){
        var item=b.parentElement, open=item.hasAttribute('data-open');
        all('.svc',list).forEach(function(s){s.removeAttribute('data-open');s.firstElementChild.setAttribute('aria-expanded','false')});
        if(!open){item.setAttribute('data-open','');b.setAttribute('aria-expanded','true')}
      });
    });
  });

  function chips(group,cb){if(!group)return;var bs=all('.fchip',group);bs.forEach(function(b){b.addEventListener('click',function(){bs.forEach(function(x){x.setAttribute('aria-pressed',x===b)});cb(b)})})}

  /* gallery filter + lightbox */
  var tiles=all('.tile'),lb=$('lb');
  chips(document.querySelector('.filters'),function(b){var f=b.dataset.f;tiles.forEach(function(t){t.classList.toggle('hide',f!=='all'&&t.dataset.cat.split(' ').indexOf(f)<0)})});
  var lbOn=function(){return lb&&lb.classList.contains('on')};
  if(lb&&tiles.length){
    var li=$('lbImg'),lc=$('lbCap'),cur=0,last=null;
    var vis=function(){return tiles.filter(function(t){return !t.classList.contains('hide')})};
    var show=function(i){var v=vis();cur=(i+v.length)%v.length;var im=v[cur].querySelector('img');li.src=im.src;li.alt=im.alt;lc.textContent=v[cur].dataset.cap};
    var openLb=function(t){last=t;show(vis().indexOf(t));lb.classList.add('on');lb.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';setTimeout(function(){$('lbX').focus()},60)};
    var closeLb=function(){lb.classList.remove('on');lb.setAttribute('aria-hidden','true');document.body.style.overflow='';if(last)last.focus()};
    trap(lb);
    tiles.forEach(function(t){t.addEventListener('click',function(){openLb(t)})});
    $('lbX').addEventListener('click',closeLb);
    $('lbPrev').addEventListener('click',function(){show(cur-1)});
    $('lbNext').addEventListener('click',function(){show(cur+1)});
    lb.addEventListener('click',function(e){if(e.target===lb)closeLb()});
    document.addEventListener('keydown',function(e){
      if(!lbOn())return;
      if(e.key==='Escape')closeLb();
      if(e.key==='ArrowRight')show(cur+1);
      if(e.key==='ArrowLeft')show(cur-1);
    });
    var sx=null;
    lb.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});
    lb.addEventListener('touchend',function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>40)show(cur+(dx<0?1:-1));sx=null});
  }
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!lbOn()&&document.body.classList.contains('menu-open'))setMenu(false)});

  /* before / after slider: pairs come from the data-ba attribute (JSON) on #ba */
  var ba=$('ba');
  if(ba){
    var BA=JSON.parse(ba.getAttribute('data-ba'));
    var r=$('baRange'),bB=$('baB'),bA=$('baA'),bc=$('baCap');
    var setBA=function(i){bB.src=BA[i].b;bA.src=BA[i].a;bB.alt='Before: '+BA[i].c;bA.alt='After: '+BA[i].c;bc.textContent=BA[i].c;r.value=50;ba.style.setProperty('--pos','50%')};
    r.addEventListener('input',function(){ba.style.setProperty('--pos',r.value+'%')});
    chips($('baTabs'),function(b){setBA(+b.dataset.i)});setBA(0);
  }

  /* price tabs */
  var tabs=all('.tab');
  function select(t){tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;$(x.getAttribute('aria-controls')).classList.toggle('on',on)})}
  tabs.forEach(function(t,i){t.addEventListener('click',function(){select(t)});t.addEventListener('keydown',function(e){if(e.key==='ArrowRight'||e.key==='ArrowLeft'){var n=tabs[(i+(e.key==='ArrowRight'?1:tabs.length-1))%tabs.length];select(n);n.focus()}})});
  chips($('refillTabs'),function(b){all('.refill').forEach(function(p){p.hidden=p.dataset.d!==b.dataset.d})});

  /* reviews: "Show all" keeps the label written in the HTML */
  var qr=$('qrail'),sa=$('showAll');
  if(qr&&sa){
    var saLabel=sa.textContent;
    sa.addEventListener('click',function(){var on=qr.classList.toggle('all');sa.setAttribute('aria-expanded',on);sa.textContent=on?'Show fewer reviews':saLabel;if(!on)$('reviews').scrollIntoView({behavior:'smooth'})});
  }

  /* booking message (SMS / WhatsApp) */
  var t=$('sendText'),w=$('sendWa');
  if(t&&w){
    var phone='16289460049',sel={service:'Lash extensions',location:'Walnut Creek'},hint=$('daysHint');
    var update=function(){var n=$('name').value.trim(),d=$('when').value.trim();var m="Hi Lana! I'd like to book "+sel.service.toLowerCase()+' in '+sel.location+'.';if(d)m+=' Preferred time: '+d+'.';if(n)m+=' My name is '+n+'.';m=encodeURIComponent(m);t.href='sms:+'+phone+'?&body='+m;w.href='https://wa.me/'+phone+'?text='+m};
    all('.opts').forEach(function(g){g.addEventListener('click',function(e){var b=e.target.closest('.opt');if(!b)return;all('.opt',g).forEach(function(o){o.setAttribute('aria-pressed',o===b)});sel[g.dataset.group]=b.textContent;if(b.dataset.days)hint.textContent=b.dataset.days;if(g.dataset.group==='location'){var k=b.textContent.indexOf('San')===0?'sf':'wc';var bo=$('bookOnline');bo.href=URLS[k];bo.textContent='Book online in '+b.textContent;var t0=b.getBoundingClientRect().top;setStudio(k);var dt=b.getBoundingClientRect().top-t0;if(dt)window.scrollBy({top:dt,left:0,behavior:'instant'})}update()})});
    $('name').addEventListener('input',update);$('when').addEventListener('input',update);update();
  }
  /* videos (service pages). The URL is in data-src, so nothing downloads until needed.
     Hero video: desktop only (the hero media is hidden on phones). Clips (.clips): any screen, loaded and played
     when scrolled into view, paused when out of view. With "reduce motion": no autoplay, clips get play controls. */
  (function(){
    var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
    var play=function(v){if(!v.getAttribute('src'))v.src=v.dataset.src;var p=v.play();if(p&&p.catch)p.catch(function(){})};
    var clips=all('.clips video[data-src]');
    if(reduce){clips.forEach(function(v){v.controls=true;v.src=v.dataset.src});return}
    if(matchMedia('(min-width:900px)').matches)all('.page-hero-img video[data-src]').forEach(play);
    if(!clips.length)return;
    if(!('IntersectionObserver' in window)){clips.forEach(play);return}
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)play(e.target);else if(e.target.getAttribute('src'))e.target.pause()})},{rootMargin:'150px 0px'});
    clips.forEach(function(v){io.observe(v)});
  })();
})();
