// Reads a visitor's own words into the checklist: simple rules on the page, no server, nothing sent.
// These are the rules from buddy.js (the character's speech bubble), on their own, for the tabs that no longer
// have a character at the top (24 November 2026). intake.js uses cvpRead and cvpCopy.
(function(){
  var side = document.body.dataset.side || 'stuff';
  var COPY = side === 'space' ? {
      hi: "Showing off your building shouldn't be hard.", ask: "Pick whichever is easiest.",
      ways: ["Fill in the six facts", "Describe it", "Paste a listing", "Upload a spec sheet"],
      close: "We&rsquo;ll take it from there.",
      fine: 'The finding and the introductions are on us. The walkthrough is your stage.',
      upload: true,
      ph: "Space · Doors · Height · Where · When&#10;e.g. 120k sq ft, 12 doors, 32 ft, near the interstate, January", phPaste: "Paste the listing or email here...",
      starts: ["120,000 square feet, 32 foot clear, near I-78", "Half the building is free from January", "Cold storage, 12 dock doors, gated"],
      who: "him"
    } : {
      hi: "Getting your stuff into a warehouse shouldn't be hard.", ask: "Pick whichever is easiest.",
      ways: ["Fill in the checklist", "Say it in your own words", "Paste an email", "Upload a file"],
      close: "We&rsquo;ll take it from there.",
      fine: 'The finding, the introductions and the walkthrough are on us. Signing the lease is still all you.',
      upload: true,
      ph: "What · How much · Where · When&#10;e.g. 900 pallets of hot sauce, Chicago, by March", phPaste: "Paste the email here...",
      starts: ["Cold storage near Chicago by spring", "Space for 900 pallets for the holidays", "We just landed a big retailer"],
      who: "her"
    };

  // ---- what she can pick out of plain words ----
  var MONTHS = 'january|february|march|april|may|june|july|august|september|october|november|december|jan|feb|mar|apr|jun|jul|aug|sep|sept|oct|nov|dec';
  function cap(s){ return s.replace(/\s+/g,' ').trim().replace(/^./, function(c){ return c.toUpperCase() }) }
  function grab(t, re, f){ var m = t.match(re); return m ? (f ? f(m) : m[0]) : '' }
  function readStuff(t){
    var l = t.toLowerCase(), out = {};
    // what it is: "pallets of hot sauce", "cases of olive oil"; temperature only if they say it
    var what = grab(t, /\b(?:pallets?|cases?|boxes|cartons|skids|containers?|units?)\s+of\s+((?:[a-z][\w'-]*)(?:\s+(?!near\b|in\b|by\b|from\b|for\b|at\b|around\b|and\b)[a-z][\w'-]*){0,2})/i, function(m){ return cap(m[1]) });
    var temp = /frozen|freezer/.test(l) ? 'Frozen' : /cold|refrigerat|chill/.test(l) ? 'Cold' : '';
    out.store = [what, temp && what ? temp.toLowerCase() : temp].filter(Boolean).join(', ');
    // how much: the number and its unit, nothing after it
    out.much = grab(t, /(\d[\d,.]*\s*(k\b)?\s*(pallets?|pallet positions|square feet|sq\.? ?ft|sf|cases|boxes|cartons|skids|containers)\b)/i, function(m){ return m[1].replace(/\s+/g,' ').trim() });
    out.when = grab(l, new RegExp('\\b(by|from|starting|before|in|for)\\s+(the\\s+)?((' + MONTHS + ')(\\s+\\d{1,2})?|spring|summer|fall|autumn|winter|the holidays|holidays|next month|next quarter|q[1-4]|\\d+\\s+(weeks?|months?))', 'i'), function(m){ return cap(m[0]).replace(new RegExp('\\b(' + MONTHS + ')\\b', 'g'), function(x){ return x.charAt(0).toUpperCase() + x.slice(1) }) })
             || (/holiday/.test(l) ? 'For the holidays' : /\bnext (month|week|quarter)\b/.test(l) ? cap(l.match(/\bnext (month|week|quarter)\b/)[0]) : /asap|right away|urgent/.test(l) ? 'As soon as possible' : '');
    out.where = grab(t, /\b(?:near|in|around|outside|close to)\s+((?:[A-Z][\w.'-]*\s?){1,3}(?:,\s?[A-Z]{2})?)/, function(m){ return m[1].trim() });
    if(out.where && new RegExp('^(' + MONTHS + '|spring|summer|fall|winter)', 'i').test(out.where)) out.where = '';
    out.moves = grab(t, /(\d[\d,]*\s*(orders?|trucks?|shipments?|containers?)[^,.;]*)/i, function(m){ return cap(m[1]) });
    var extra = (l.match(/labell?ing|returns|pick and pack|packing|kitting|cross.?dock/g) || []);
    out.else = extra.length ? cap(Array.from(new Set(extra)).join(', ')) : '';
    return out;
  }
  function readSpace(t){
    var l = t.toLowerCase(), out = {};
    out.doors = grab(l, /(\d+)\s*(dock\s*)?doors?/, function(m){ return m[1] + ' dock doors' });
    out.height = grab(l, /(\d{2})\s*(foot|feet|ft|')\s*(clear|ceilings?|high)?/, function(m){ return m[1] + ' feet clear' });
    out.highway = grab(t, /\b(?:near|off|by|close to|minutes? (?:to|from))\s+((?:I|Interstate|Route|US|Hwy)[\s-]?\d+|the (?:highway|interstate))/i, function(m){ return 'Near ' + m[1] })
                  || grab(t, /\b(I-\d+)\b/, function(m){ return 'Near ' + m[1] });
    out.court = /truck court|trailer|yard/.test(l) ? cap(grab(t, /[^,.;]*(truck court|trailer|yard)[^,.;]*/i)) : '';
    out.lights = /led|esfr|sprinkler/.test(l) ? cap(grab(t, /[^,.;]*(led|esfr|sprinkler)[^,.;]*/i)) : '';
    out.security = /gated|fenced|guard|camera|secure/.test(l) ? cap((l.match(/gated|fenced|guarded|guard|cameras?|secure/g) || []).join(', ')) : '';
    return out;
  }
  var LABELS = {store:'What you store', much:'How much', when:'When', where:'Where', moves:'How it moves', else:'What else',
                doors:'Dock doors', court:'Truck court', height:'Clear height', lights:'Lights and sprinklers', highway:'Highway access', security:'Security'};
  // the same reading, for the panel at the end of the page (intake.js)
  window.cvpRead = function(t){ return side === 'space' ? readSpace(t) : readStuff(t) };
  window.cvpCopy = COPY;
})();
