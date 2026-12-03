/* ═══════════════════════════════════════════════════
   SCENE ENGINE
═══════════════════════════════════════════════════ */
(function(){
'use strict';

function $id(id){ return document.getElementById(id) }
var RM = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ─────────────────────────────────────────────────
   APPLY CONFIG
───────────────────────────────────────────────── */

// Couple photo
if(CFG.couplePhoto){
  var cp = $id('couple') || document.querySelector('.couple');
  if(cp){
    cp.classList.add('has-photo');
    cp.style.backgroundImage = 'url('+CFG.couplePhoto+')';
  }
}

// Date helpers
function ordinal(n){
  var s = ['th','st','nd','rd'];
  var v = n % 100;
  return n + (s[(v-20)%10]||s[v]||s[0]);
}
function niceDate(str){
  if(!str) return 'February 2027';
  var d = new Date(str+'T00:00:00');
  return d.toLocaleDateString('en-NG',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
}
function niceDateSup(str){
  if(!str) return 'February 2027';
  var d  = new Date(str+'T00:00:00');
  var dy = d.getDate();
  var sf = ['th','st','nd','rd'][(dy%10<=3&&(dy<11||dy>13))?dy%10:0]||'th';
  var mo = d.toLocaleDateString('en-NG',{month:'long'});
  var yr = d.getFullYear();
  var wd = d.toLocaleDateString('en-NG',{weekday:'long'});
  return wd+', '+dy+'<sup>'+sf+'</sup> '+mo+' '+yr;
}

var dateShort = CFG.weddingDate ? niceDate(CFG.weddingDate) : 'February 2027';

// Couple label
var clDate = $id('cl-date');
if(clDate) clDate.textContent = dateShort;

// Small card on stool
var sicDate  = $id('sic-date');
var sicVenue = $id('sic-venue');
if(sicDate)  sicDate.textContent  = dateShort;
if(sicVenue) sicVenue.textContent = (CFG.ceremonyVenue||'Assemblies of God Church')+', Aba';

// Invite viewer card
var ivcDate  = $id('ivc-date');
var ivcTime  = $id('ivc-time');
var ivcVenue = $id('ivc-venue');
var ivcAddr  = $id('ivc-addr');
var ivcRec   = $id('ivc-rec');
if(ivcDate)  ivcDate.innerHTML   = niceDateSup(CFG.weddingDate);
if(ivcTime)  ivcTime.textContent  = CFG.ceremonyTime ? 'at '+CFG.ceremonyTime : '';
if(ivcVenue) ivcVenue.textContent = CFG.ceremonyVenue  || 'Assemblies of God Church';
if(ivcAddr)  ivcAddr.textContent  = CFG.ceremonyAddress|| '16/20 Obohia Road, Aba';
if(ivcRec)   ivcRec.textContent   = CFG.receptionVenue
  ? 'Reception: '+CFG.receptionVenue+(CFG.receptionTime?' · '+CFG.receptionTime:'')
  : 'Reception to follow';

// Story frame titles + captions
CFG.story.forEach(function(s,i){
  var ft = $id('ft'+i), fx = $id('fx'+i), fp = $id('fp'+i);
  if(ft) ft.textContent = s.title;
  if(fx) fx.textContent = s.body.slice(0,70)+'…';
  if(fp && s.photo){
    fp.style.backgroundImage = 'url('+s.photo+')';
    fp.style.backgroundSize  = 'cover';
    var ph = fp.querySelector('.fph');
    if(ph) ph.style.display='none';
  }
});

/* ─────────────────────────────────────────────────
   STORY VIEWER
───────────────────────────────────────────────── */
var sv       = $id('sv');
var svGold   = $id('sv-gold');
var svPic    = $id('sv-pic');
var svPh     = $id('sv-ph');
var svTitle  = $id('sv-title');
var svBody   = $id('sv-body');
var svDots   = $id('sv-dots');
var svPrev   = $id('sv-prev');
var svNext   = $id('sv-next');
var svIdx    = 0;

// Build dots
CFG.story.forEach(function(_,i){
  var d = document.createElement('button');
  d.className = 'sv-dot'+(i===0?' on':'');
  d.setAttribute('aria-label','Story '+(i+1));
  d.onclick = function(){ showStory(i) };
  svDots.appendChild(d);
});

function showStory(idx){
  svIdx = Math.max(0, Math.min(CFG.story.length-1, idx));
  var s = CFG.story[svIdx];

  // Restart zoom-in animation
  svGold.style.animation = 'none';
  void svGold.offsetWidth; // reflow
  svGold.style.animation = '';

  // Photo
  if(s.photo){
    svPic.style.backgroundImage = 'url('+s.photo+')';
    svPh.style.display = 'none';
  } else {
    svPic.style.backgroundImage = '';
    svPh.style.display = '';
    var icons = ['📱','📷','✈️','💍'];
    svPh.textContent = icons[svIdx]||'📷';
  }

  svTitle.textContent = s.title;
  svBody.textContent  = s.body;

  // Dots
  svDots.querySelectorAll('.sv-dot').forEach(function(d,i){
    d.classList.toggle('on', i===svIdx);
  });

  // Arrows
  svPrev.style.visibility = svIdx > 0 ? 'visible' : 'hidden';
  svNext.style.visibility = svIdx < CFG.story.length-1 ? 'visible' : 'hidden';
}

function openStory(idx){
  sv.classList.add('open');
  document.body.style.overflow = 'hidden';
  showStory(idx||0);
}
function closeStory(){
  sv.classList.remove('open');
  document.body.style.overflow = '';
}

$id('btn-story').onclick  = function(){ openStory(0) };
$id('sv-close').onclick   = closeStory;
svPrev.onclick = function(){ showStory(svIdx-1) };
svNext.onclick = function(){ showStory(svIdx+1) };

// Click on a wall frame also opens that story
document.querySelectorAll('.wframe').forEach(function(el){
  el.addEventListener('click', function(){
    openStory(parseInt(el.dataset.idx,10)||0);
  });
});

// Swipe in story viewer
var stTX = null;
sv.addEventListener('touchstart', function(e){ stTX = e.touches[0].clientX }, {passive:true});
sv.addEventListener('touchend', function(e){
  if(stTX===null) return;
  var dx = e.changedTouches[0].clientX - stTX;
  if(Math.abs(dx)>40) showStory(dx<0 ? svIdx+1 : svIdx-1);
  stTX = null;
});

// Keyboard
document.addEventListener('keydown', function(e){
  if(sv.classList.contains('open')){
    if(e.key==='ArrowRight'||e.key==='ArrowDown') showStory(svIdx+1);
    if(e.key==='ArrowLeft' ||e.key==='ArrowUp')   showStory(svIdx-1);
    if(e.key==='Escape') closeStory();
  }
  if($id('iv').classList.contains('open') && e.key==='Escape') closeInvite();
});

/* ─────────────────────────────────────────────────
   INVITATION VIEWER
───────────────────────────────────────────────── */
var iv      = $id('iv');
var ivStack = $id('iv-stack');

function openInvite(){
  iv.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeInvite(){
  iv.classList.remove('open');
  ivStack.classList.remove('zoomed');
  document.body.style.overflow = '';
}

$id('btn-invite').onclick  = openInvite;
$id('iv-close').onclick    = closeInvite;

// Stool click also opens invite
$id('stool-area').addEventListener('click', openInvite);

// Hold-to-zoom on the card
var holdT = null;
ivStack.addEventListener('pointerdown', function(){
  holdT = setTimeout(function(){ ivStack.classList.add('zoomed') }, 280);
});
['pointerup','pointerleave','pointercancel'].forEach(function(t){
  ivStack.addEventListener(t, function(){
    clearTimeout(holdT);
    ivStack.classList.remove('zoomed');
  });
});

/* ─────────────────────────────────────────────────
   SLIDE PANEL (gift / gallery)
───────────────────────────────────────────────── */
var sp      = $id('sp');
var spTitle = $id('sp-title');
var spBody  = $id('sp-body');

function openPanel(type){
  spBody.innerHTML = '';
  if(type==='gift'){
    spTitle.textContent = 'Gift Registry';
    var p = document.createElement('p');
    p.textContent = CFG.registry; spBody.appendChild(p);
  } else {
    spTitle.textContent = 'Gallery';
    var photos = CFG.story.map(function(s){ return s.photo }).filter(Boolean);
    if(CFG.galleryPhotos && CFG.galleryPhotos.length) photos = CFG.galleryPhotos;
    if(photos.length){
      var g = document.createElement('div'); g.className='sp-gal';
      photos.forEach(function(u){
        var d=document.createElement('div'); d.style.backgroundImage='url('+u+')'; g.appendChild(d);
      });
      spBody.appendChild(g);
    } else {
      var p2=document.createElement('p');
      p2.textContent='Photos from the couple will appear here.'; spBody.appendChild(p2);
    }
  }
  sp.classList.add('open');
}

$id('sp-close').onclick = function(){ sp.classList.remove('open') };
document.querySelectorAll('[data-panel]').forEach(function(b){
  b.onclick = function(){ openPanel(b.dataset.panel) };
});

/* ─────────────────────────────────────────────────
   PETALS
───────────────────────────────────────────────── */
var pc  = $id('petals');
var ctx = pc.getContext('2d');
function rp(){ pc.width=innerWidth; pc.height=innerHeight }
rp(); window.addEventListener('resize',rp);

var COLS=['#e8c4c4','#d4917a','#f0ddd8','#c9a24a','#f8e8e0','#e0b8b0'];
var pts=[];
function mkP(){
  return{x:Math.random()*innerWidth,y:-20,
    vx:(Math.random()-.5)*1.1,vy:.6+Math.random()*1.1,
    rot:Math.random()*360,rv:(Math.random()-.5)*2.8,
    s:4+Math.random()*9,col:COLS[0|Math.random()*COLS.length],
    op:.5+Math.random()*.4,life:0}
}
for(var i=0;i<28;i++){ var p=mkP(); p.y=Math.random()*innerHeight; pts.push(p) }

function drawPetals(){
  ctx.clearRect(0,0,pc.width,pc.height);
  if(RM) return;
  pts.forEach(function(p){
    p.x+=p.vx+Math.sin(p.life*.03)*.5; p.y+=p.vy; p.rot+=p.rv; p.life++;
    if(p.y>innerHeight+30) Object.assign(p,mkP());
    ctx.save(); ctx.globalAlpha=p.op;
    ctx.translate(p.x,p.y); ctx.rotate(p.rot*Math.PI/180);
    ctx.fillStyle=p.col; ctx.beginPath();
    ctx.ellipse(0,0,p.s,p.s*.56,0,0,Math.PI*2);
    ctx.fill(); ctx.restore();
  });
  requestAnimationFrame(drawPetals);
}
requestAnimationFrame(drawPetals);

/* ─────────────────────────────────────────────────
   FIX COUPLE LABEL POSITION
   The .couple-label uses CSS bottom calc which needs
   the actual rendered height of the couple element.
───────────────────────────────────────────────── */
function positionLabel(){
  var couple = document.querySelector('.couple');
  var label  = document.querySelector('.couple-label');
  if(!couple||!label) return;
  var coupleH = couple.getBoundingClientRect().height;
  var floorH  = innerHeight * 0.20; // 20% floor
  label.style.bottom = (floorH + coupleH + 10) + 'px';
  label.style.position = 'fixed';
}
window.addEventListener('resize', positionLabel);
// Also position after images load
window.addEventListener('load', positionLabel);

/* ─────────────────────────────────────────────────
   LOADER
───────────────────────────────────────────────── */
setTimeout(function(){
  $id('loader').classList.add('done');
  positionLabel();
}, 2200);

})();
