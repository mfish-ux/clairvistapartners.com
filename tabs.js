// The five tabs (I have space, I have stuff, How it works, About, Partnerships), 24 November 2026.
// Two small jobs: the first screen's button starts the checklist; and the early list at the foot of the page saves an address with the site's own Send (capture.js).
// The phone menu moved to menu.js on 11 December (mockup), so every page with the menu runs it.
(function(){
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
