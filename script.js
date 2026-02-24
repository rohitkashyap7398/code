// Scroll effects
window.addEventListener('scroll', () => {
  const s = window.scrollY;
  const total = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const tb = document.getElementById('topbar');
  if (tb) tb.classList.toggle('gone', s > 80);
  const sp = document.getElementById('spbar');
  if (sp) sp.style.width = (s / total * 100) + '%';
  const btt = document.getElementById('btt');
  if (btt) btt.classList.toggle('show', s > 400);

  ['hero','about','why','tech','programs','gallery','livestream','faq','contact'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    const r = el.getBoundingClientRect();
    if (r.top <= 100 && r.bottom > 100) {
      document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
      const lk = document.querySelector('.nav-links a[href="#' + id + '"]');
      if (lk) lk.classList.add('active');
    }
  });
});

// Reveal on scroll
const obs = new IntersectionObserver(entries => {
  entries.forEach(x => { if (x.isIntersecting) x.target.classList.add('vis'); });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal,.from-left,.from-right,.pop').forEach(el => obs.observe(el));

// Counter animation
const co = new IntersectionObserver(entries => {
  entries.forEach(x => {
    if (x.isIntersecting) {
      x.target.querySelectorAll('.stat-n[data-t]').forEach(n => {
        const t = +n.dataset.t, s = t / 60; let c = 0;
        const tm = setInterval(() => { c += s; if (c >= t) { c = t; clearInterval(tm); } n.textContent = Math.floor(c); }, 18);
      });
      co.unobserve(x.target);
    }
  });
}, { threshold: 0.3 });
const st = document.getElementById('stats');
if (st) co.observe(st);

// CEO file input
const ceoFileInput = document.getElementById('ceo-file-input');
if (ceoFileInput) {
  ceoFileInput.addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(ev) {
      const img = document.getElementById('ceo-photo');
      if (img) img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  });
}

// FAQ
function tFaq(btn) {
  const it = btn.closest('.fi2'), b = it.querySelector('.fb'), op = it.classList.contains('open');
  document.querySelectorAll('.fi2').forEach(i => { i.classList.remove('open'); i.querySelector('.fb').style.maxHeight = '0'; });
  if (!op) { it.classList.add('open'); b.style.maxHeight = b.scrollHeight + 'px'; }
}

// Mobile nav
const mob = document.getElementById('mob');
function toggleM() { mob.style.display = mob.style.display === 'flex' ? 'none' : 'flex'; }
function closeM() { mob.style.display = 'none'; }

function hForm(e) { e.preventDefault(); showT("✅ Message sent! We'll contact you soon."); e.target.reset(); }

function showT(m) {
  const t = document.getElementById('toast');
  t.textContent = m; t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3200);
}
function gotoS(id) { document.getElementById(id) && document.getElementById(id).scrollIntoView({ behavior: 'smooth' }); }

/* VIDEO PLAYER */
function playVideo(el) {
  document.querySelectorAll('.vp-item').forEach(i => i.classList.remove('vp-active'));
  el.classList.add('vp-active');
  const vid = document.getElementById('vpVideo');
  if (vid) { vid.pause(); vid.src = el.dataset.src; vid.load(); vid.play().catch(() => {}); }
  const t = document.getElementById('vpTitle'); if (t) t.textContent = el.dataset.title;
  const tg = document.getElementById('vpTag'); if (tg) tg.textContent = el.dataset.tag;
  const d = document.getElementById('vpDesc'); if (d) d.textContent = el.dataset.desc;
  const du = document.getElementById('vpDuration'); if (du) du.textContent = el.dataset.duration;
}

/* ═══════════════ GALLERY WITH AUTO-SLIDE ═══════════════ */
const glData = [
  { src: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=900&q=80", name: "Modern Computer Lab", desc: "State-of-the-art lab with latest hardware & software" },
  { src: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=900&q=80", name: "Live Classroom Session", desc: "Interactive learning with expert instructors" },
  { src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900&q=80", name: "Students Collaborating", desc: "Team projects and group learning activities" },
  { src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=900&q=80", name: "Live Coding Session", desc: "Hands-on coding with real-world projects" },
  { src: "https://images.unsplash.com/photo-1560439514-4e9645039924?w=900&q=80", name: "Seminar & Workshop", desc: "Industry expert workshops and seminars" },
  { src: "https://images.unsplash.com/photo-1606761568499-6d2451b23c66?w=900&q=80", name: "Certificate Distribution", desc: "Celebrating student achievements and success" },
  { src: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=900&q=80", name: "1-on-1 Mentorship", desc: "Personal guidance from industry experts" },
  { src: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=900&q=80", name: "The Code Spark Office", desc: "Our modern office in Gomti Nagar, Lucknow" },
  { src: "https://images.unsplash.com/photo-1543269865-cbf427effbad?w=900&q=80", name: "Successful Batch 2024", desc: "Our proud students ready to conquer the industry" }
];

let glCurrent = 0;
let glAutoTimer = null;

function glSelect(idx, pauseAuto) {
  glCurrent = idx;
  const d = glData[idx];
  const img = document.getElementById('glMainImg');
  const name = document.getElementById('glMainName');
  const desc = document.getElementById('glMainDesc');
  const counter = document.getElementById('glCounter');

  if (img) {
    img.style.transition = 'opacity 0.3s ease';
    img.style.opacity = '0';
    setTimeout(function() {
      img.src = d.src;
      img.onload = function() { img.style.opacity = '1'; };
      setTimeout(function() { img.style.opacity = '1'; }, 120);
    }, 310);
  }
  if (name) name.textContent = d.name;
  if (desc) desc.textContent = d.desc;
  if (counter) counter.textContent = (idx + 1) + ' / ' + glData.length;

  document.querySelectorAll('.gl-item').forEach(function(el, i) {
    el.classList.toggle('gl-active', i === idx);
    if (i === idx) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  });
  document.querySelectorAll('.gl-dot').forEach(function(dot, i) {
    dot.classList.toggle('gl-dot-active', i === idx);
  });

  // Update progress bar
  const prog = document.getElementById('glProgress');
  if (prog) {
    prog.style.transition = 'none';
    prog.style.width = '0%';
    setTimeout(function() {
      prog.style.transition = 'width ' + (3.5) + 's linear';
      prog.style.width = '100%';
    }, 50);
  }

  if (pauseAuto) { glStopAuto(); setTimeout(glStartAuto, 6000); }
}

function glNext(pauseAuto) { glSelect((glCurrent + 1) % glData.length, pauseAuto !== false); }
function glPrev(pauseAuto) { glSelect((glCurrent - 1 + glData.length) % glData.length, pauseAuto !== false); }

function glStartAuto() {
  glStopAuto();
  glAutoTimer = setInterval(function() { glNext(false); }, 3500);
}
function glStopAuto() {
  if (glAutoTimer) { clearInterval(glAutoTimer); glAutoTimer = null; }
}

// Auto-slide starts when gallery is visible
var glSection = document.getElementById('gallery');
if (glSection) {
  var glObs = new IntersectionObserver(function(entries) {
    entries.forEach(function(e) {
      if (e.isIntersecting) glStartAuto();
      else glStopAuto();
    });
  }, { threshold: 0.2 });
  glObs.observe(glSection);
}

document.addEventListener('keydown', function(e) {
  if (glSection && isInView('gallery')) {
    if (e.key === 'ArrowRight') glNext(true);
    if (e.key === 'ArrowLeft') glPrev(true);
  }
});

function isInView(id) {
  var el = document.getElementById(id);
  if (!el) return false;
  var r = el.getBoundingClientRect();
  return r.top < window.innerHeight && r.bottom > 0;
}

// Build dots on load
window.addEventListener('DOMContentLoaded', function() {
  var dotsWrap = document.getElementById('glDots');
  if (dotsWrap) {
    glData.forEach(function(_, i) {
      var dot = document.createElement('button');
      dot.className = 'gl-dot' + (i === 0 ? ' gl-dot-active' : '');
      dot.addEventListener('click', function() { glSelect(i, true); });
      dotsWrap.appendChild(dot);
    });
  }
  // Start progress bar for first image
  var prog = document.getElementById('glProgress');
  if (prog) {
    setTimeout(function() {
      prog.style.transition = 'width 3.5s linear';
      prog.style.width = '100%';
    }, 300);
  }
});

/* ═══════════════════════════════════════
   PLACEMENT VIDEO TOGGLE
═══════════════════════════════════════ */
function togglePlVideo(btn) {
  var card = btn.closest('.pl-video-card');
  var vid = card ? card.querySelector('video') : null;
  if (!vid) return;
  if (vid.paused) {
    vid.play();
    btn.textContent = '⏸';
    btn.style.background = 'rgba(255,92,26,0.9)';
    btn.style.color = '#fff';
  } else {
    vid.pause();
    btn.textContent = '▶';
    btn.style.background = 'rgba(255,255,255,0.9)';
    btn.style.color = '#111';
  }
}

/* ═══════════════════════════════════════
   SMOOTH SCROLL FOR ALL ANCHOR LINKS
═══════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        var navH = document.getElementById('navbar') ? document.getElementById('navbar').offsetHeight : 80;
        var top = target.getBoundingClientRect().top + window.pageYOffset - navH - 10;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });
});
