// The phone menu (mockup, 11 December 2026). This is the menu part of tabs.js, moved here so the home page, Privacy and
// the page-not-found page run it too. The menu scrolls sideways. It starts far enough along to show the current tab
// whole; an edge fades only while more tabs lie past it; and while more lie past the right edge a small arrow says so.
(function(){
  var nav = document.querySelector('.bar .nav'); if(!nav) return;
  var cur = nav.querySelector('[aria-current="page"]'), bar = nav.parentNode;
  var room = function(){ return nav.clientWidth - 44 };   // the right end of the menu fades out, so keep clear of it
  if(cur && nav.scrollWidth > nav.clientWidth){
    var right = cur.getBoundingClientRect().right - nav.getBoundingClientRect().left;
    if(right > room()) nav.scrollLeft += right - room();
  }
  var edge = function(){
    var over = nav.scrollWidth > nav.clientWidth + 1, end = !over || nav.scrollLeft + nav.clientWidth >= nav.scrollWidth - 2;
    nav.classList.toggle('more-left', over && nav.scrollLeft > 2);
    nav.classList.toggle('end', end);
    bar.classList.toggle('more', !end);
  };
  nav.addEventListener('scroll', edge, {passive:true}); addEventListener('resize', edge); edge();
})();
