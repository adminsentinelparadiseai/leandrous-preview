(() => {
  const nav = document.querySelector('.nav');
  const onScroll = () => nav && nav.classList.toggle('scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));
  }

  const targets = document.querySelectorAll('.section .wrap > *, .bar');
  targets.forEach(el => { if (!el.classList.contains('bar') && !el.classList.contains('no-reveal')) el.classList.add('reveal'); });
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.15 });
  targets.forEach(el => io.observe(el));
})();

// Draft preview: reload automatically when a new version is published.
(() => {
  let current = null;
  const check = async () => {
    try {
      const r = await fetch('version.json?t=' + Date.now(), { cache: 'no-store' });
      if (!r.ok) return;
      const { v } = await r.json();
      if (current === null) current = v;
      else if (v !== current) location.reload();
    } catch {}
  };
  check();
  setInterval(check, 10000);
})();

// Programs tracker: statuses come from programs.json.
(() => {
  const grid = document.querySelector('.prog-grid');
  if (!grid) return;
  fetch('programs.json?t=' + Date.now(), { cache: 'no-store' })
    .then(r => r.ok ? r.json() : null)
    .then(data => {
      if (!data) return;
      (data.programs || []).forEach(p => {
        const card = grid.querySelector('[data-id="' + p.id + '"]');
        if (!card) return;
        const st = card.querySelector('.prog-status');
        st.textContent = p.status || 'Update coming';
        st.className = 'prog-status' + (/complete|done/i.test(p.status) ? ' done' : (p.status && !/update coming/i.test(p.status) ? ' on' : ''));
        const note = card.querySelector('.prog-note');
        if (p.note) { note.textContent = p.note; note.hidden = false; } else { note.hidden = true; }
      });
      if (data.updated) {
        const d = new Date(data.updated + 'T12:00:00');
        const el = document.getElementById('prog-updated');
        if (el && !isNaN(d)) el.textContent = d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
      }
    }).catch(() => {});
})();
