// The path: one flow to follow through the site, alternating a short act of
// film 1 and the simulation it leads to (watch, then try, then watch the next).
// A test for the first three steps of life (acts 0 to 3) before it covers
// every chapter. Read by the home page, the Films page (?step=N) and, through
// lib/nav.js, by the simulation pages on the path.
//
//   kind   'watch' (an act of film 1) or 'try' (a simulation page)
//   act    the act of film 1 (lib/story.js)
//   page   a simulation's page, from the repository root (try steps)
//   img    a picture of the simulation (try steps)
//   shows  what the simulation is, in one or two sentences: the act that leads
//          to it says this at its end, so you arrive knowing what to look for
//   look   what to look for, two or three short lines
//   lab    the page's guided lab (lib/lab-catalogue.js), offered on the page
//
// Progress (which steps you have done) stays in this browser (localStorage).
// Words are English; lib/i18n/es/path.js has the Spanish.
(function (root) {
  'use strict';

  const STEPS = [
    { kind: 'watch', act: 0 },
    { kind: 'watch', act: 1 },
    { kind: 'try', act: 1, name: 'Early Earth', page: 'environments/early-earth/index.html', img: 'img/path/early-earth.jpg', lab: 'tide-pools',
      shows: 'The young coast from the film, running for real: sun, tides, hot vents and a made-up chemistry. Nothing is alive yet.',
      look: ['Building blocks joining into chains where tide pools dry out.', 'Copiers: rare chains that make more of themselves.', 'Oily bubbles that trap them, grow and split.'] },
    { kind: 'watch', act: 2 },
    { kind: 'try', act: 2, name: 'First genes', page: 'environments/first-genes/index.html', img: 'img/path/first-genes.jpg', lab: 'break-the-skin',
      shows: 'The bubbles from the film, now holding genes with jobs: skin-makers build the skin, block-makers build the parts, and plain copiers only copy, like parasites.',
      look: ['Protocells with working genes grow and split; others fill up with parasites (see the colour key).', 'A thick gold rim: a protocell that makes its own skin.', 'Add the Leaky skin world: what genes make spills out to everyone, and parasites win.'] },
    { kind: 'watch', act: 3 },
    { kind: 'try', act: 3, name: 'First cells', page: 'environments/first-cells/index.html', img: 'img/path/first-cells.jpg', lab: 'learning-to-move',
      shows: 'Cells on the same coast, copying their genes with small mistakes. They start with no motor, so the currents carry them.',
      look: ['Motors (the tail’s length) growing over generations, then settling at a best strength.', 'Cells that run and tumble toward food, like the bacteria at the end of the film.', 'A world that starts with strong motors ends up at the same strength.'] },
  ];
  // Where the path goes after its last step, until it covers every chapter.
  const AFTER = { act: 4, path: 'films/index.html#act-4' };
  const STORE = 'learning-systems.path';

  function load() { try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch (e) { return {}; } }
  function save(p) { try { localStorage.setItem(STORE, JSON.stringify(p)); } catch (e) { /* private mode */ } }
  function isDone(k) { return !!(load().done || {})[k]; }
  function markDone(k) { const p = load(); p.done = p.done || {}; p.done[k] = true; save(p); }
  function reset() { save({}); }
  // The step to continue with: the first one not done.
  function next() { const d = load().done || {}; const k = STEPS.findIndex((s, i) => !d[i]); return k; }
  function started() { return Object.keys(load().done || {}).length > 0; }

  // Links, from the repository root.
  function href(k) {
    const s = STEPS[k];
    return s.kind === 'watch' ? `films/index.html?step=${k}#act-${s.act}` : s.page;
  }
  // The step a simulation page is, if it is on the path.
  function stepOfPage(path) { return STEPS.findIndex((s) => s.kind === 'try' && s.page === path); }
  // The try step an act leads to (or the next watch step for act 0).
  function after(k) { return k + 1 < STEPS.length ? k + 1 : -1; }

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // The label of a step, as buttons and the strip say it.
  function label(k) {
    const s = STEPS[k], a = root.Story.ACTS[s.act];
    return s.kind === 'watch' ? `Watch act ${a.n}` : `Try ${s.name}`;
  }
  function title(k) {
    const s = STEPS[k];
    return s.kind === 'watch' ? root.Story.ACTS[s.act].title : s.name;
  }

  // The strip of steps: numbered, done ones ticked, the current one marked.
  //   url(path) turns a root path into a link from the page.
  function strip(cur, url) {
    const items = STEPS.map((s, k) => {
      const done = isDone(k);
      return `<li${k === cur ? ' aria-current="step"' : ''} class="${s.kind}${done ? ' done' : ''}">` +
        `<a href="${esc(url(href(k)))}"><span class="pn">${done ? '✓' : k + 1}</span>` +
        `<span><small>${s.kind === 'watch' ? '▶ Watch' : '◆ Try'}</small><b>${esc(s.kind === 'watch' ? 'Act ' + s.act : s.name)}</b></span></a></li>`;
    }).join('');
    return `<ol class="ls-path" aria-label="The path">${items}</ol>`;
  }

  // "Next" for a step: what comes after it, as a button and a short line.
  function nextLink(k, url) {
    const n = after(k);
    if (n < 0) {
      const a = root.Story.ACTS[AFTER.act];
      return { href: url(AFTER.path), text: `Act ${a.n}: ${a.title} →`, end: true };
    }
    return { href: url(href(n)), text: `${STEPS[n].kind === 'watch' ? '▶ ' : ''}${label(n)} →`, end: false };
  }

  // What the next simulation shows, for the end of an act and the side of the player.
  function lead(t) {
    const s = STEPS[t];
    return `<p class="pl-shows">${esc(s.shows)}</p><p class="pl-look-h">Look for</p><ul class="pl-look">${s.look.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>`;
  }

  root.Path = { STEPS, AFTER, href, label, title, strip, nextLink, lead, after, stepOfPage, isDone, markDone, reset, next, started };
})(typeof self !== 'undefined' ? self : this);
