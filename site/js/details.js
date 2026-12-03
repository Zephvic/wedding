/* ═══════════════════════════════════════════════════════
   DETAILS PAGE SCRIPT
═══════════════════════════════════════════════════════ */
(function () {
  'use strict';

  function $id(id) { return document.getElementById(id); }
  function qs(sel) { return document.querySelector(sel); }

  /* ── FORMAT DATE ──────────────────────────────── */
  function formatDate(str) {
    if (!str) return 'February 2027';
    var d  = new Date(str + 'T00:00:00');
    var dy = d.getDate();
    var sf = ['th','st','nd','rd'][(dy % 10 <= 3 && (dy < 11 || dy > 13)) ? dy % 10 : 0] || 'th';
    return d.toLocaleDateString('en-NG', { weekday:'long', month:'long', year:'numeric' })
           .replace(/(\d+)/, dy + sf);
  }

  function fullLine() {
    return formatDate(CFG.weddingDate) + (CFG.ceremonyTime ? ' · ' + CFG.ceremonyTime : '');
  }

  /* ── POPULATE HERO ───────────────────────────── */
  if (CFG.couplePhoto) {
    var bg = $id('hero-bg');
    bg.style.backgroundImage = 'url(' + CFG.couplePhoto + ')';
    bg.style.backgroundSize  = 'cover';
    bg.style.backgroundPosition = 'center';
    // darken overlay
    bg.style.setProperty('--overlay','rgba(10,31,23,.55)');
  }
  $id('d-date-line').textContent  = fullLine();
  $id('d-venue-line').textContent = (CFG.ceremonyVenue || 'Assemblies of God Church') + ', Aba';

  // Colour dots in hero bar
  var bar = $id('d-colors-bar');
  if (CFG.colors && CFG.colors.length) {
    bar.innerHTML = '<span style="font:.82rem Jost,sans-serif;color:rgba(248,242,226,.65);letter-spacing:.1em">Colours of the day:</span>';
    CFG.colors.forEach(function (c) {
      var dot = document.createElement('div'); dot.className = 'color-dot';
      dot.style.background = c[1]; dot.title = c[0];
      var nm = document.createElement('span');
      nm.textContent = c[0];
      nm.style.cssText = 'font:.8rem Jost,sans-serif;color:rgba(248,242,226,.75);margin-right:8px';
      bar.appendChild(dot); bar.appendChild(nm);
    });
  } else {
    bar.style.display = 'none';
  }

  /* ── WEDDING DETAILS CARDS ───────────────────── */
  if (CFG.weddingDate) {
    var d = new Date(CFG.weddingDate + 'T00:00:00');
    var dy = d.getDate();
    var sf = ['th','st','nd','rd'][(dy % 10 <= 3 && (dy < 11 || dy > 13)) ? dy % 10 : 0] || 'th';
    var ds = d.toLocaleDateString('en-NG', { weekday:'long', day:'numeric', month:'long', year:'numeric' });
    $id('d-when-title').textContent = ds;
    $id('d-when-body').textContent  =
      'The ceremony begins at ' + (CFG.ceremonyTime || 'a time to be confirmed') +
      '. Please arrive 30 minutes early to be comfortably seated before the procession.';
  }
  $id('d-ceremony-name').textContent = CFG.ceremonyVenue    || 'Assemblies of God Church';
  $id('d-ceremony-addr').textContent = CFG.ceremonyAddress  || '16/20 Obohia Road, Aba, Abia State';
  $id('d-maps-link').href            = CFG.ceremonyMapsURL  || '#';

  // Reception
  if (CFG.receptionVenue) {
    $id('d-rec-name').textContent = CFG.receptionVenue;
    $id('d-rec-addr').textContent = CFG.receptionAddress || '';
    if (CFG.receptionTime) $id('d-rec-time').textContent = '🕑 ' + CFG.receptionTime;
  } else {
    $id('d-rec-name').textContent = 'Coming soon';
    $id('d-rec-addr').textContent = 'Venue details will be announced here once confirmed.';
  }

  // Colours
  if (CFG.colors && CFG.colors.length) {
    $id('d-col-title').textContent = 'Colours of the day';
    $id('d-col-body').textContent  = 'Guests are warmly encouraged to dress in these colours.';
    var sw = $id('d-swatches'), sl = $id('d-swatch-labels');
    var names = [];
    CFG.colors.forEach(function (c) {
      var d = document.createElement('div'); d.className = 'd-sw';
      d.style.background = c[1]; d.title = c[0]; sw.appendChild(d);
      names.push(c[0]);
    });
    sl.textContent = names.join(' · ');
  }

  /* ── HASHTAG ─────────────────────────────────── */
  if (CFG.hashtag) $id('footer-tag').textContent = CFG.hashtag;

  /* ── COUNTDOWN ───────────────────────────────── */
  function renderCountdown() {
    var cd = $id('cdown');
    if (!CFG.weddingDate) {
      cd.innerHTML = '<p style="font:italic 500 1rem \'Cormorant Garamond\',serif;color:var(--muted)">Date to be announced</p>';
      return;
    }
    var diff = new Date(CFG.weddingDate + 'T00:00:00') - new Date();
    if (diff <= 0) {
      cd.innerHTML = '<p style="font:600 1.4rem \'Cormorant Garamond\',serif;color:var(--gold)">Today is the day! 🎉</p>';
      $id('cdown-note').textContent = '';
      return;
    }
    var days = Math.floor(diff / 864e5);
    var hrs  = Math.floor((diff % 864e5) / 36e5);
    var mins = Math.floor((diff % 36e5)  / 6e4);
    var secs = Math.floor((diff % 6e4)   / 1e3);
    cd.innerHTML = cbox(days,'Days') + cbox(hrs,'Hours') + cbox(mins,'Minutes') + cbox(secs,'Seconds');
    $id('cdown-note').textContent = '';
  }
  function cbox(n, l) {
    return '<div class="c-box"><span class="cn">' + String(n).padStart(2,'0') +
           '</span><span class="cl">' + l + '</span></div>';
  }
  renderCountdown();
  if (CFG.weddingDate) setInterval(renderCountdown, 1000);

  /* ── LOVE STORY CARDS ────────────────────────── */
  var sc  = $id('story-scroll');
  var nav = $id('story-dots');
  CFG.story.forEach(function (s, i) {
    var card = document.createElement('div'); card.className = 'reveal s-card';
    card.style.transitionDelay = (i * 0.08) + 's';
    card.innerHTML =
      '<div class="s-num">0' + (i + 1) + '</div>' +
      '<h3>' + s.title + '</h3>' +
      '<p>' + s.body + '</p>';
    sc.appendChild(card);
    // dot
    var dot = document.createElement('button'); dot.className = 'sdot' + (i === 0 ? ' on' : '');
    dot.setAttribute('aria-label', 'Story ' + (i + 1));
    dot.onclick = function () { sc.scrollTo({ left: sc.offsetWidth * i, behavior: 'smooth' }); };
    nav.appendChild(dot);
  });
  sc.addEventListener('scroll', function () {
    var idx = Math.round(sc.scrollLeft / sc.offsetWidth);
    nav.querySelectorAll('.sdot').forEach(function (d, i) { d.classList.toggle('on', i === idx); });
  }, { passive: true });
  /* ── PHOTO GALLERY ──────────────────────────── */
  var grid    = $id('gallery-grid');
  var lb      = $id('lightbox');
  var lbImg   = $id('lb-img');
  var lbCap   = $id('lb-cap');
  var lbIdx   = 0;
  var galleryItems = [];
  CFG.story.forEach(function(s){ galleryItems.push({ photo: s.photo, title: s.title }); });
  if(CFG.galleryPhotos && CFG.galleryPhotos.length){
    CFG.galleryPhotos.forEach(function(u){ galleryItems.push({ photo: u, title: '' }); });
  }

  galleryItems.forEach(function(item, i){
    var tile = document.createElement('div');
    tile.className = 'g-tile reveal';
    tile.style.transitionDelay = (i * 0.07) + 's';
    if(item.photo){
      var img = document.createElement('img');
      img.src = item.photo;
      img.alt = item.title || ('Photo ' + (i+1));
      img.loading = 'lazy';
      tile.appendChild(img);
    } else {
      var ph = document.createElement('div');
      ph.className = 'g-tile-ph';
      ph.innerHTML = '📷<span>Photo coming soon</span>';
      tile.appendChild(ph);
    }
    if(item.title){
      var cap = document.createElement('div');
      cap.className = 'g-tile-cap';
      cap.textContent = item.title;
      tile.appendChild(cap);
    }
    tile.addEventListener('click', function(){ openLightbox(i); });
    grid.appendChild(tile);
  });

  function openLightbox(idx){
    lbIdx = Math.max(0, Math.min(galleryItems.length - 1, idx));
    var item = galleryItems[lbIdx];
    if(!item.photo) return;
    lbImg.src = item.photo;
    lbImg.alt = item.title || '';
    lbCap.textContent = item.title || '';
    $id('lb-prev').style.visibility = lbIdx > 0 ? 'visible' : 'hidden';
    $id('lb-next').style.visibility = lbIdx < galleryItems.length - 1 ? 'visible' : 'hidden';
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox(){
    lb.classList.remove('open');
    document.body.style.overflow = '';
  }
  $id('lb-close').onclick = closeLightbox;
  $id('lb-prev').onclick  = function(){ openLightbox(lbIdx - 1); };
  $id('lb-next').onclick  = function(){ openLightbox(lbIdx + 1); };
  lb.addEventListener('click', function(e){ if(e.target === lb) closeLightbox(); });
  document.addEventListener('keydown', function(e){
    if(!lb.classList.contains('open')) return;
    if(e.key === 'Escape')     closeLightbox();
    if(e.key === 'ArrowRight') openLightbox(lbIdx + 1);
    if(e.key === 'ArrowLeft')  openLightbox(lbIdx - 1);
  });
  var lbTX = null;
  lb.addEventListener('touchstart', function(e){ lbTX = e.touches[0].clientX; }, {passive:true});
  lb.addEventListener('touchend', function(e){
    if(lbTX === null) return;
    var dx = e.changedTouches[0].clientX - lbTX;
    if(Math.abs(dx) > 40) openLightbox(dx < 0 ? lbIdx + 1 : lbIdx - 1);
    lbTX = null;
  });

  function revealCheck() {
    document.querySelectorAll('.reveal:not(.vis)').forEach(function (el) {
      if (el.getBoundingClientRect().top < innerHeight * .93) el.classList.add('vis');
    });
  }
  document.addEventListener('scroll', revealCheck, { passive: true });
  setTimeout(function () {
    document.querySelectorAll('.d-hero .reveal, .d-count .reveal').forEach(function (el) { el.classList.add('vis'); });
    revealCheck();
  }, 100);

  /* ── RSVP FORM ───────────────────────────────── */
  var plusCount = 0;
  $id('plus-inc').onclick = function () { plusCount = Math.min(8, plusCount + 1); $id('plus-val').textContent = plusCount; };
  $id('plus-dec').onclick = function () { plusCount = Math.max(0, plusCount - 1); $id('plus-val').textContent = plusCount; };

  $id('rsvp-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var att   = document.querySelector('input[name="att"]:checked').value;
    var name  = $id('f-name').value.trim();
    var phone = $id('f-phone').value.trim();
    var msg   = $id('f-msg').value.trim();
    var text  =
      'Hello! 🎊 RSVP for Peculiar & Kenneth\'s wedding.\n\n' +
      'Name: '    + name  + '\n' +
      'Phone: '   + phone + '\n' +
      'Response: '+ att   +
      (att === 'Attending' ? '\nExtra guests: ' + plusCount : '') +
      (msg ? '\nMessage: ' + msg : '');

    var status = $id('rsvp-status');
    if (CFG.whatsapp && CFG.whatsapp !== '') {
      var url = 'https://wa.me/' + CFG.whatsapp + '?text=' + encodeURIComponent(text);
      window.open(url, '_blank', 'noopener');
      status.innerHTML = '✅ WhatsApp is opening — tap <strong>Send</strong> there to complete your RSVP. Thank you, ' + name + '! 💛';
    } else {
      status.innerHTML = '✅ Thank you, <strong>' + name + '</strong>! Your RSVP has been noted. The couple will be in touch. 💛';
    }
  });

  /* ── SCROLL TO RSVP IF HASH ──────────────────── */
  if (window.location.hash === '#rsvp') {
    setTimeout(function () {
      var el = $id('rsvp');
      if (el) window.scrollTo({ top: el.offsetTop - 70, behavior: 'smooth' });
    }, 400);
  }

})();
