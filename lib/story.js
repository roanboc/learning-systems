// The story of systems and life: the nine acts of film 1, which are also the
// site's chapters. The site bar (lib/nav.js), the home page and the Films page
// read this list, so a chapter's number, title and simulations live in one place.
//
//   n       act number, the same in the film, the notebook and on the site
//   level   0 chemistry, 1 cells, 2 bodies, 3 nerves, 4 ecosystems (null: all)
//   clock   where the act stands if all of Earth's history were one day
//   when    plain words for when it happened (lib/i18n/es/common.js has the Spanish)
//   key     the still that stands for the act (films/story/img/<key>.jpg)
//   shots   the act's shots in the clip: [still, [start in seconds in English, in Spanish], label].
//           The first is the picture the act opens on (act 0: Earth today, wound back; the others: the clock)
//   sims    the simulations of the chapter: path from the repository root
//   dur     the act's clip in seconds, [English, Spanish]: the narrator sets the pace, and the Spanish one reads
//           faster to keep the English length, so the two differ by a few seconds
// The clips and their pictures come from the film's own tools (tools/site.py there checks these numbers).
// Titles and lines are film 1's (notebook content.py), in English; Spanish
// is in lib/i18n/es/common.js like every other text.
(function (root) {
  'use strict';

  const LEVELS = [
    { key: 'chemistry', name: 'Chemistry', colour: '#f3ae3d' },
    { key: 'cells', name: 'Cells', colour: '#3597a2' },
    { key: 'bodies', name: 'Bodies', colour: '#e9634f' },
    { key: 'nerves', name: 'Nerves', colour: '#8b72d6' },
    { key: 'ecosystems', name: 'Ecosystems', colour: '#4fae63' },
  ];

  const ACTS = [
    { n: 0, title: 'How did rock come alive?', when: 'about 4.4 billion years ago', clock: '00:44', level: null, dur: [65.8, 66.1],
      line: 'Life is not a kind of stuff. It is what the parts do together.', key: 'act-0-1-one-day',
      shots: [['act-0-0-day', [0, 0], 'Back in time'], ['act-0-1-one-day', [25.6, 26.8], 'One day'], ['act-0-2-parts-flow-loops', [41.8, 43.2], 'Parts, flows, loops']],
      sims: [{ name: 'Film 1', path: 'films/index.html#act-0' }] },
    { n: 1, title: 'Energy makes order', when: 'about 4.2 billion years ago', clock: '01:48', level: 0, dur: [77.1, 74.3],
      line: 'Where energy keeps flowing, order can build.', key: 'act-1-1-energy-flows',
      shots: [['act-1-0-day', [0, 0], '200 million years later'], ['act-1-1-energy-flows', [8, 8.9], 'Energy flows'], ['act-1-2-spark-flask', [22.9, 24], 'Lightning in a flask'], ['act-1-3-drying-pool', [42, 40.5], 'A drying pool'], ['act-1-4-lost-city', [58.4, 56.2], 'Warm vents']],
      sims: [{ name: 'Early Earth', path: 'environments/early-earth/index.html' }] },
    { n: 2, title: 'A skin makes a self', when: 'about 4 billion years ago', clock: '02:51', level: 0, dur: [81.1, 82.1],
      line: 'A skin separates an inside from an outside, and that makes a self.', key: 'act-2-2-the-loop',
      shots: [['act-2-0-day', [0, 0], '200 million years later'], ['act-2-1-a-skin-closes', [9.8, 9.9], 'A skin closes'], ['act-2-2-the-loop', [31.4, 31.5], 'The loop'], ['act-2-3-thread-and-split', [48.6, 49.2], 'Thread and split'], ['act-2-4-full-takes-from-empty', [60.2, 61.1], 'Full takes from empty']],
      sims: [{ name: 'First genes', path: 'environments/first-genes/index.html' }] },
    { n: 3, title: 'Copying with mistakes', when: 'about 3.5 billion years ago', clock: '05:30', level: 1, dur: [80.2, 80],
      line: 'No copy is perfect, and the mistakes that help get kept.', key: 'act-3-4-run-and-tumble',
      shots: [['act-3-0-day', [0, 0], '500 million years later'], ['act-3-1-a-family-of-cells', [8.7, 8.5], 'A family of cells'], ['act-3-2-mounds', [33.7, 32.5], 'Mounds'], ['act-3-3-twelve-flasks', [47.8, 47.2], 'Twelve flasks'], ['act-3-4-run-and-tumble', [61.9, 61.3], 'Run and tumble']],
      sims: [{ name: 'First cells', path: 'environments/first-cells/index.html' }] },
    { n: 4, title: 'Together, and the cheat problem', when: 'about 2 billion years ago', clock: '13:26', level: 1, dur: [85, 86.1],
      line: 'Cells are safer together, but every group must deal with its cheats.', key: 'act-4-2-clumps-of-eight',
      shots: [['act-4-0-day', [0, 0], '1.5 billion years later'], ['act-4-1-too-big-to-swallow', [13.4, 14.7], 'Too big to swallow'], ['act-4-2-clumps-of-eight', [39.1, 39.9], 'Clumps of eight'], ['act-4-3-a-helper-for-all', [54.4, 54.3], 'A helper for all'], ['act-4-4-relatives-and-strangers', [66.1, 65.4], 'Relatives and strangers']],
      sims: [{ name: 'Colonies', path: 'environments/colonies/index.html' }] },
    { n: 5, title: 'Bodies: many cells, one animal', when: 'about 575 million years ago', clock: '20:58', level: 2, dur: [78.4, 78.1],
      line: 'In a body, cells split the work, and only a few make new bodies.', key: 'act-5-1-cells-split-the-work',
      shots: [['act-5-0-day', [0, 0], '1.4 billion years later'], ['act-5-1-cells-split-the-work', [16, 15.8], 'Cells split the work'], ['act-5-2-volvox', [34.3, 35.4], 'Volvox'], ['act-5-3-animal-fat', [48.8, 49.2], 'Animal fat'], ['act-5-4-fibres-like-muscle', [61.3, 60.9], 'Fibres like muscle']],
      sims: [{ name: 'Bodies', path: 'environments/first-bodies/index.html' }] },
    { n: 6, title: 'Nerves and brains', when: 'about 540 million years ago', clock: '21:09', level: 3, dur: [72.1, 70.7],
      line: 'A brain makes too much, then keeps what is used.', key: 'act-6-1-a-net-of-nerves',
      shots: [['act-6-0-day', [0, 0], '35 million years later'], ['act-6-1-a-net-of-nerves', [12.7, 12.3], 'A net of nerves'], ['act-6-2-most-connections-at-two', [27.5, 26.4], 'Most connections at two'], ['act-6-3-a-quiet-connection-is-eaten', [45.9, 43.8], 'A quiet connection is eaten'], ['act-6-4-winning-support', [55.6, 53.3], 'Winning support']],
      sims: [{ name: 'Nerve nets', path: 'world/index.html#nerves' }, { name: 'Tissue Lab', path: 'nervous-systems/tissue-lab/index.html' }, { name: 'Brains', path: 'environments/forager-worlds/index.html' }] },
    { n: 7, title: 'Hunters, prey and land', when: 'about 508 million years ago', clock: '21:19', level: 4, dur: [80.9, 82],
      line: 'Eaters and eaten keep each other in check, or crash. And legs began as fins.', key: 'act-7-1-a-hunter-and-its-prey',
      shots: [['act-7-0-day', [0, 0], '32 million years later'], ['act-7-1-a-hunter-and-its-prey', [11, 10.7], 'A hunter and its prey'], ['act-7-2-hunters-and-prey-rise-and-fall', [25.6, 25.7], 'Rise and fall'], ['act-7-3-a-neck-and-a-wrist', [46.8, 47.2], 'A neck and a wrist'], ['act-7-4-a-fish-that-walks', [62.1, 62.9], 'A fish that walks']],
      sims: [{ name: 'Ecosystems', path: 'environments/forager-worlds/index.html' }, { name: 'Onto land', path: 'environments/onto-land/index.html' }] },
    { n: 8, title: 'One world, many levels', when: 'today', clock: '24:00', level: 4, dur: [70.1, 72.1],
      line: 'It is one world, seen at many levels. Each level is made of the one below.', key: 'act-8-1-one-world',
      shots: [['act-8-0-day', [0, 0], '375 million years later'], ['act-8-1-one-world', [9.1, 9.7], 'One world'], ['act-8-2-six-patterns', [34.3, 35.4], 'Six patterns'], ['act-8-3-the-whole-day', [60.5, 62], 'The whole day']],
      sims: [{ name: 'World Viewer', path: 'world/index.html' }] },
  ];

  root.Story = { LEVELS, ACTS, IMG: 'films/story/img/', CLIPS: 'films/story/clips/' };
})(typeof self !== 'undefined' ? self : this);
