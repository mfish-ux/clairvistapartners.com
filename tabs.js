// The five tabs (I have space, I have stuff, How it works, About, Partnerships), 24 November 2026.
// Three small jobs: the phone menu starts on the current tab; the first screen's button starts the checklist;
// and the early list at the foot of the page saves an address with the site's own Send (capture.js).
(function(){
  // The phone menu scrolls sideways. It moves only as far as it must to show the current tab whole, so the tabs
  // before it are not cut where there is room for them. An edge fades only while more tabs lie past it.
  var cur = document.querySelector('.nav [aria-current="page"]'), nav = cur && cur.parentNode;
  if(nav){
    var room = function(){ return nav.clientWidth - 44 };   // the right end of the menu fades out, so keep clear of it
    if(nav.scrollWidth > nav.clientWidth){
      var right = cur.getBoundingClientRect().right - nav.getBoundingClientRect().left;
      if(right > room()) nav.scrollLeft += right - room();
    }
    var edge = function(){
      var over = nav.scrollWidth > nav.clientWidth + 1;
      nav.classList.toggle('more-left', over && nav.scrollLeft > 2);
      nav.classList.toggle('end', !over || nav.scrollLeft + nav.clientWidth >= nav.scrollWidth - 2);
    };
    nav.addEventListener('scroll', edge, {passive:true}); addEventListener('resize', edge); edge();
  }

  var calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

  // The checklist is open on a laptop, where there is room for it, and folded on a phone, where the page is long.
  var list = document.querySelector('.in-list');
  if(list && matchMedia('(min-width:1001px)').matches) list.open = true;

  // The first screen's button starts the checklist. With a mouse it does what the first of the four ways does
  // (opens the checklist and puts the cursor in its first line). On a touch screen it opens the checklist and
  // brings it into view, and the keyboard waits until a line is tapped (Mel, 31 Oct).
  var start = document.querySelector('[data-start]'), way = document.querySelector('.intake .b-way[data-way="list"]');
  if(start && list) start.addEventListener('click', function(){
    if(way && !matchMedia('(pointer:coarse)').matches){ way.click(); return }
    list.open = true;
    list.scrollIntoView({behavior: calm ? 'auto' : 'smooth', block: 'start'});
  });

  // the early list
  var f = document.querySelector('.pr-form'); if(!f) return;
  var em = f.querySelector('input'), go = f.querySelector('button'), msg = f.querySelector('.pr-msg');
  var MAIL = 'prism@clairvistapartners.com';
  var key = document.body.dataset.page || document.body.dataset.side;
  var where = {space:'I have space', stuff:'I have stuff', how:'How it works page', about:'About page', partners:'Partnerships page'}[key] || 'Site';
  f.addEventListener('submit', function(e){
    e.preventDefault();
    var v = em.value.trim();
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)){ msg.textContent = 'Add an email address so we can tell you the day it opens.'; em.focus(); return }
    var body = 'Hello,\n\nPut me on the early list for Prism.\n\n' + v + '\n' + where + '\n';
    var url = 'mailto:' + MAIL + '?subject=' + encodeURIComponent('Early list: ' + where) + '&body=' + encodeURIComponent(body);
    go.disabled = true;
    (window.cvpSend ? cvpSend(url) : Promise.resolve(false)).then(function(ok){
      if(!ok){ go.disabled = false; msg.innerHTML = 'That did not go through. Try again, or <a href="' + url + '">send it from your email</a>.'; return }
      f.classList.add('done'); em.disabled = true;
      msg.innerHTML = '<b>You’re on the list.</b> We’ll tell you the day Prism opens.';
    });
  });
})();
