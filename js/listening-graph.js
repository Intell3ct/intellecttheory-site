var DATA = {"Post Malone": {"2018": 2184}, "J. Cole": {"2018": 1528, "2022": 28, "2023": 441, "2024": 454, "2025": 405, "2026": 190}, "Kendrick Lamar": {"2018": 1184, "2022": 134, "2024": 3407, "2025": 1986, "2026": 539}, "Frank Sinatra": {"2018": 843}, "6LACK": {"2018": 653, "2026": 108}, "Eminem": {"2018": 294, "2024": 254}, "Eagles": {"2018": 271}, "The Black Keys": {"2018": 260}, "Childish Gambino": {"2018": 244}, "Logic": {"2018": 239}, "El de La Guitarra": {"2018": 234}, "Banda Pelillos": {"2018": 212}, "LP": {"2018": 200}, "The Weeknd": {"2018": 198}, "Tom Waits": {"2018": 197}, "Cartel de Santa": {"2018": 183}, "Lighter Shade of Brown": {"2018": 179}, "Drake": {"2018": 143}, "Migos": {"2018": 129}, "Cage the Elephant": {"2018": 129}, "Banda MS": {"2022": 247, "2023": 120, "2024": 298, "2026": 148}, "FKJ": {"2022": 160, "2023": 296, "2024": 342, "2026": 142}, "Midnight Syndicate": {"2022": 158, "2023": 61}, "Grupo Firme": {"2022": 121, "2023": 158, "2024": 353, "2026": 120}, "Nina Simone": {"2022": 70}, "Car\u00edn Le\u00f3n": {"2022": 64, "2023": 106, "2024": 247}, "El Fantasma": {"2022": 60, "2023": 72}, "Christian Nodal": {"2022": 57, "2023": 120, "2024": 349, "2025": 209, "2026": 167}, "Billie Eilish": {"2022": 54}, "Fuerza Regida": {"2022": 45, "2023": 226, "2024": 269, "2026": 145}, "Lenin Ram\u00edrez": {"2022": 45, "2023": 60}, "Chuy Liz\u00e1rraga": {"2022": 42}, "Los Dos Carnales": {"2022": 42}, "Banda El Recodo": {"2022": 38}, "Luis R Conriquez": {"2022": 35}, "((( O )))": {"2022": 34}, "Juli\u00f3n \u00c1lvarez": {"2022": 33}, "Gerardo Ortiz": {"2022": 28}, "Santa Fe Klan": {"2023": 319, "2024": 268}, "Peso Pluma": {"2023": 128, "2026": 101}, "Grupo Frontera": {"2023": 113}, "Nujabes": {"2023": 106}, "Ed\u00e9n Mu\u00f1oz": {"2023": 85}, "Gerardo Coronel": {"2023": 80}, "xander.": {"2023": 74}, "Soren Sostrom": {"2023": 73}, "Eslabon Armado": {"2023": 71}, "Natanael Cano": {"2023": 66}, "ScHoolboy Q": {"2024": 403, "2025": 144}, "LINKIN PARK": {"2024": 364}, "SZA": {"2024": 325, "2025": 155}, "Isaiah Rashad": {"2024": 324, "2025": 156}, "Catalyst Bars": {"2024": 320}, "J. Stalin": {"2024": 274}, "ODESZA": {"2024": 259}, "Living Legends": {"2024": 257, "2025": 303, "2026": 137}, "Daniel Caesar": {"2024": 245, "2025": 127}, "Zoe Osama": {"2024": 234, "2025": 141}, "Sleep Token": {"2025": 681}, "Little Village": {"2025": 276, "2026": 194}, "Daryl Hall & John Oates": {"2025": 234, "2026": 118}, "JID": {"2025": 226}, "Trivium": {"2025": 172}, "Maluma": {"2025": 164, "2026": 232}, "YUNGBLUD": {"2025": 141}, "Los Bunkers": {"2025": 128}, "Ab-Soul": {"2025": 127}, "Jay Worthy": {"2025": 119}, "Larry June": {"2025": 116}, "Tha Mexakinz": {"2026": 267}, "Thee Sinseers": {"2026": 133}, "Masego": {"2026": 121}, "Sick Jacken": {"2026": 119}, "311": {"2026": 108}, "Joey Quinones": {"2026": 103}, "Neton Vega": {"2026": 99}}, YEARS = [2018, 2022, 2023, 2024, 2025, 2026], COLORS = {"Kendrick Lamar": "#ff4d4d", "J. Cole": "#f5a65b", "Post Malone": "#a06bff", "6LACK": "#5b8cff", "Frank Sinatra": "#9aa7b8", "FKJ": "#2fd4c4", "Banda MS": "#ffd23e", "Grupo Firme": "#e07b39", "Midnight Syndicate": "#8a9a5b", "Santa Fe Klan": "#f0b35e", "Fuerza Regida": "#7fb069", "ScHoolboy Q": "#38c6e8", "LINKIN PARK": "#e04fd0", "Sleep Token": "#5fd4ff", "Living Legends": "#ff5f9e", "Little Village": "#8dff9e", "Tha Mexakinz": "#ff8a3d", "Maluma": "#ffe14d", "Eminem": "#d5dbe3", "Christian Nodal": "#ff3860", "Nina Simone": "#b388ff", "Car\u00edn Le\u00f3n": "#fb8500", "El Fantasma": "#74c69d", "Billie Eilish": "#80ffdb", "Peso Pluma": "#c9184a", "Grupo Frontera": "#588157", "SZA": "#ff9770", "Isaiah Rashad": "#4ea8de", "Catalyst Bars": "#ced4da", "Daryl Hall & John Oates": "#90e0ef", "JID": "#f3722c", "Trivium": "#9d4edd", "Eagles": "#d9c5a0", "The Black Keys": "#6c757d", "Childish Gambino": "#e5989b", "Logic": "#84a98c", "Nujabes": "#95d5b2", "El de La Guitarra": "#f4a261", "Banda Pelillos": "#2a9d8f", "LP": "#e9c46a", "The Weeknd": "#457b9d", "Tom Waits": "#bc6c25", "Cartel de Santa": "#606c38", "Lighter Shade of Brown": "#dda15e", "Drake": "#577590", "Migos": "#f94144", "Cage the Elephant": "#43aa8b", "Lenin Ram\u00edrez": "#90be6d", "Chuy Liz\u00e1rraga": "#f8961e", "Los Dos Carnales": "#7209b7", "Banda El Recodo": "#3a0ca3", "Luis R Conriquez": "#4361ee", "((( O )))": "#4cc9f0", "Juli\u00f3n \u00c1lvarez": "#ef476f", "Gerardo Ortiz": "#06d6a0", "Ed\u00e9n Mu\u00f1oz": "#118ab2", "Gerardo Coronel": "#073b4c", "xander.": "#ffd166", "Soren Sostrom": "#8ecae6", "Eslabon Armado": "#219ebc", "Natanael Cano": "#023047", "J. Stalin": "#ffb703", "ODESZA": "#fb8500", "Daniel Caesar": "#606c38", "Zoe Osama": "#bc4749", "YUNGBLUD": "#386641", "Los Bunkers": "#6a994e", "Ab-Soul": "#a7c957", "Jay Worthy": "#f2cc8f", "Larry June": "#81b29a", "Thee Sinseers": "#3d405b", "Masego": "#e07a5f", "Sick Jacken": "#f4a261", "311": "#2a9d8f", "Joey Quinones": "#e9c46a", "Neton Vega": "#457b9d"};
var NS = 'http://www.w3.org/2000/svg';
var DEFAULTS = ['Kendrick Lamar','J. Cole','Christian Nodal','FKJ'];
var sel = {};
function el(n, attrs){ var e = document.createElementNS(NS, n); for (var k in attrs) e.setAttribute(k, attrs[k]); return e; }
function toggle(btn){ var a = btn.getAttribute('data-a'); sel[a] = !sel[a]; btn.classList.toggle('on', !!sel[a]); draw(); }
function draw(){
  var svg = document.getElementById('mine'); svg.innerHTML = '';
  var W=1180,H=430,L=70,R=30,T=30,B=46,MAX=3600;
  function X(y){ return L + (W-L-R) * YEARS.indexOf(y)/(YEARS.length-1); }
  function Y(v){ return (H-B) - (v/MAX)*(H-T-B); }
  var defs = el('defs', {}); svg.appendChild(defs);
  Object.keys(COLORS).forEach(function(a){
    var gr = el('linearGradient', {id:'g-'+a.replace(/[^a-z0-9]/gi,''), x1:0, y1:0, x2:0, y2:1});
    var s1 = el('stop', {offset:'0%', 'stop-color':COLORS[a], 'stop-opacity':.34});
    var s2 = el('stop', {offset:'100%', 'stop-color':COLORS[a], 'stop-opacity':.02});
    gr.appendChild(s1); gr.appendChild(s2); defs.appendChild(gr);
  });
  for (var g=0; g<=3600; g+=600){
    svg.appendChild(el('line', {x1:L, y1:Y(g), x2:W-R, y2:Y(g), stroke:'#232329'}));
    var t = el('text', {x:L-8, y:Y(g)+4, fill:'#77777f', 'font-size':13, 'text-anchor':'end'}); t.textContent = g.toLocaleString(); svg.appendChild(t);
  }
  YEARS.forEach(function(y){ var t = el('text', {x:X(y), y:H-16, fill:'#e8e8ea', 'font-size':17, 'font-weight':700, 'text-anchor':'middle'}); t.textContent = y; svg.appendChild(t); });
  Object.keys(sel).forEach(function(a){
    if (!sel[a]) return;
    var c = COLORS[a] || '#adb5bd';
    var pts = Object.keys(DATA[a]).map(function(y){ return [X(+y), Y(DATA[a][y]), DATA[a][y]]; }).sort(function(p,q){return p[0]-q[0];});
    if (pts.length > 1){
      var d = 'M' + pts[0][0] + ',' + pts[0][1];
      for (var i=1;i<pts.length;i++) d += ' L' + pts[i][0] + ',' + pts[i][1];
      var area = d + ' L' + pts[pts.length-1][0] + ',' + Y(0) + ' L' + pts[0][0] + ',' + Y(0) + ' Z';
      svg.appendChild(el('path', {d:area, fill:'url(#g-' + a.replace(/[^a-z0-9]/gi,'') + ')', stroke:'none'}));
      svg.appendChild(el('path', {d:d, fill:'none', stroke:c, 'stroke-width':3.5, 'stroke-linecap':'round', 'stroke-linejoin':'round'}));
    }
    pts.forEach(function(p){ svg.appendChild(el('circle', {cx:p[0], cy:p[1], r:6.5, fill:c, stroke:'#08080b', 'stroke-width':2}));
      var t = el('text', {x:p[0], y:p[1]-14, fill:c, 'font-size':14.5, 'font-weight':700, 'text-anchor':'middle'}); t.textContent = p[2].toLocaleString(); svg.appendChild(t); });
    var last = pts[pts.length-1];
    var nm = el('text', {x:Math.min(last[0]+13, W-170), y:Math.max(last[1]-26, 18), fill:c, 'font-size':15.5, 'font-weight':700}); nm.textContent = a; svg.appendChild(nm);
  });
  if (!Object.keys(sel).some(function(k){return sel[k];})){
    var t = el('text', {x:590, y:215, fill:'#5c5c64', 'font-size':19, 'text-anchor':'middle'}); t.textContent = 'Tap an artist above to draw their line'; svg.appendChild(t);
  }
}
function setMode(m){
  document.querySelectorAll('[data-plat]').forEach(function(e){
    var p = e.getAttribute('data-plat');
    e.style.display = (m === 'both' || p === m) ? '' : 'none';
  });
  document.querySelectorAll('.segbtn').forEach(function(b){ b.classList.toggle('on', b.getAttribute('data-m') === m); });
}
// CSP-safe wiring: no inline handlers on this site, so clicks are delegated.
// The listener is attached BEFORE the first draw, so a draw error can never
// leave the pills dead: toggle() updates the pill state before it redraws.
document.querySelector('.lgraph').addEventListener('click', function(e){
  var p = e.target.closest('.pill'); if (p) { toggle(p); return; }
  var s = e.target.closest('.segbtn'); if (s) { setMode(s.getAttribute('data-m')); }
});
try {
  document.querySelectorAll('.pill').forEach(function(b){ if (DEFAULTS.indexOf(b.getAttribute('data-a')) >= 0){ sel[b.getAttribute('data-a')] = true; b.classList.add('on'); } });
  draw();
} catch (err) { if (window.console) console.warn('listening-graph init', err); }

