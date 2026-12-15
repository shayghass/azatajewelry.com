/* AZATA — The Motif Collection: product data for collection.html and product.html.
   Images: m_<code>_<stone>_<metal>.webp  (plating: r rose gold, y yellow gold, w rhodium). */
window.AZ = {
  lead: 'Made to order · ready in 35–40 days',
  countries: ['Spain','Austria','Belgium','Bulgaria','Croatia','Cyprus','Czechia','Denmark','Estonia','Finland','France','Germany','Greece','Hungary','Ireland','Italy','Latvia','Lithuania','Luxembourg','Malta','Netherlands','Poland','Portugal','Romania','Slovakia','Slovenia','Sweden','United Kingdom','Switzerland','Norway','Other'],
  metals: [
    {id: 'y', name: 'Yellow gold plated', sw: 'linear-gradient(135deg,#f6e3a8,#d4ad5c 55%,#a8813a)'},
    {id: 'r', name: 'Rose gold plated', sw: 'linear-gradient(135deg,#f6d2c4,#d99b84 55%,#a86a55)'},
    {id: 'w', name: 'Rhodium plated', sw: 'linear-gradient(135deg,#ffffff,#d6d8dc 55%,#a3a7ad)'}
  ],
  stones: {
    mix:   {name: 'Signature mix',   sw: 'conic-gradient(#111 0 20%,#5fb7c4 0 40%,#ece6dd 0 60%,#2747a8 0 80%,#1f7a55 0)'},
    onyx:  {name: 'Onyx',            sw: 'url(sw_onyx.jpg)'},
    turq:  {name: 'Turquoise',       sw: 'url(sw_turq.jpg)'},
    mop:   {name: 'Mother-of-pearl', sw: 'url(sw_mop.jpg)'},
    lapis: {name: 'Lapis lazuli',    sw: 'url(sw_lapis.jpg)'},
    mala:  {name: 'Malachite',       sw: 'url(sw_mala.jpg)'},
    plain: {name: 'No stone',        sw: 'none'}
  },
  orders: {
    five:  'Onyx · Turquoise · Mother-of-pearl · Lapis lazuli · Malachite',
    seven: 'Mother-of-pearl · Malachite · Lapis lazuli · Mother-of-pearl · Turquoise · Onyx · Mother-of-pearl'
  },
  collections: {
    all:    {name: 'All Jewelry', kick: 'Made to order', intro: 'Every AZATA piece, in your choice of plating and stones. Each one is made for you.', tabs: true},
    motif:  {name: 'The Motif Collection', kick: 'Made to order', intro: 'Built on the lines of the AZATA mark. Choose the plating and the stones that tell your story. Every piece is made for you.', tabs: true},
    orchid: {name: 'The Orchid Collection', hideInAll: true, kick: 'Made by hand', note: 'Photos of our hand-finished sample. Plating colours other than yellow gold are shown digitally.', intro: 'An orchid shaped and textured by hand in silver, finished in the plating you choose. Pearls and stones to wear with it are on their way.',
             soon: ['Orchid studs with a hanging pearl or a stone of your choice', 'Orchid pendant on a fine chain, with a hidden bail', 'Orchid bookmark', 'Orchid hair clip']}
  },
  groups: [
    {id: 'pendants',  name: 'Pendants'},
    {id: 'necklaces', name: 'Necklaces'},
    {id: 'bracelets', name: 'Bracelets'},
    {id: 'earrings',  name: 'Earrings'}
  ],
  products: [
    {id: 'pendant-medium-vertical', code: 'pmv', group: 'pendants', family: 'pendant', name: 'Motif Pendant', variant: 'Medium · Vertical',
     size: 'Medium', orient: 'Vertical', stones: ['onyx','turq','mop','lapis','mala'], def: 'onyx',
     details: [['Motif', 'Medium, 16.7 × 8.9 mm'], ['Pieces', 'One motif'], ['Chain', 'Adjustable length']],
     text: 'A single motif, worn upright. One stone, framed by the lines of the AZATA mark.'},
    {id: 'pendant-medium-horizontal', code: 'pmh', group: 'pendants', family: 'pendant', name: 'Motif Pendant', variant: 'Medium · Horizontal',
     size: 'Medium', orient: 'Horizontal', stones: ['onyx','turq','mop','lapis','mala'], def: 'lapis',
     details: [['Motif', 'Medium, 16.7 × 8.9 mm'], ['Pieces', 'One motif'], ['Chain', 'Adjustable length']],
     text: 'A single motif, worn across the collarbone. One stone, framed by the lines of the AZATA mark.'},
    {id: 'pendant-large-vertical', code: 'plv', group: 'pendants', family: 'pendant', name: 'Motif Pendant', variant: 'Large · Vertical',
     size: 'Large', orient: 'Vertical', stones: ['onyx','turq','mop','lapis','mala'], def: 'mala',
     details: [['Motif', 'Large, 22.9 × 12.2 mm'], ['Pieces', 'One motif'], ['Chain', 'Adjustable length']],
     text: 'The motif at its boldest, worn upright. Made to be layered or worn alone.'},
    {id: 'pendant-large-horizontal', code: 'plh', group: 'pendants', family: 'pendant', name: 'Motif Pendant', variant: 'Large · Horizontal',
     size: 'Large', orient: 'Horizontal', stones: ['onyx','turq','mop','lapis','mala'], def: 'mop',
     details: [['Motif', 'Large, 22.9 × 12.2 mm'], ['Pieces', 'One motif'], ['Chain', 'Adjustable length']],
     text: 'The motif at its boldest, worn across. Made to be layered or worn alone.'},
    {id: 'necklace-five-medium', code: 'n5m', slots: [[17.6,34.0],[25.2,63.9],[49.9,87.7],[74.6,63.9],[82.2,34.0]],  group: 'necklaces', family: 'necklace', name: 'Five Motif Necklace', variant: 'Medium',
     size: 'Medium', stones: ['mix','onyx','turq','mop','lapis','mala'], def: 'mix', order: 'five',
     details: [['Motifs', 'Five, medium 16.7 × 8.9 mm'], ['Length', 'Adjustable, 40 · 42 · 44 cm'], ['Finish', 'AZATA logo charm']],
     text: 'Five motifs on a fine chain. Wear the signature mix of five stones, or one stone throughout.'},
    {id: 'necklace-seven-small', code: 'n7s', slots: [[16.0,24.9],[20.6,47.2],[28.0,69.5],[49.9,85.6],[71.8,69.5],[79.2,47.0],[83.8,24.9]],  group: 'necklaces', family: 'necklace', name: 'Seven Motif Necklace', variant: 'Small',
     size: 'Small', stones: ['mix','onyx','turq','mop','lapis','mala'], def: 'mix', order: 'seven',
     details: [['Motifs', 'Seven, small 12.2 × 6.5 mm'], ['Length', 'Adjustable'], ['Finish', 'AZATA logo charm']],
     text: 'Seven small motifs, worn close to the neck. Mother-of-pearl opens, centres and closes the line.'},
    {id: 'bracelet-five-small', code: 'b5s', slots: [[18.9,56.5],[16.2,25.7],[50.1,10.2],[83.4,25.8],[80.7,56.5]],  group: 'bracelets', family: 'bracelet', name: 'Five Motif Bracelet', variant: 'Small',
     size: 'Small', stones: ['mix','onyx','turq','mop','lapis','mala'], def: 'mix', order: 'five',
     details: [['Motifs', 'Five, small 12.2 × 6.5 mm'], ['Length', 'Adjustable'], ['Finish', 'Lobster clasp with AZATA logo charm']],
     text: 'Five small motifs around the wrist, closed with the AZATA logo charm.'},
    {id: 'bracelet-five-medium', code: 'b5m', slots: [[18.8,56.3],[16.6,26.0],[50.0,10.6],[83.2,26.0],[80.9,56.4]],  group: 'bracelets', family: 'bracelet', name: 'Five Motif Bracelet', variant: 'Medium',
     size: 'Medium', stones: ['mix','onyx','turq','mop','lapis','mala'], def: 'mix', order: 'five',
     details: [['Motifs', 'Five, medium 16.7 × 8.9 mm'], ['Length', 'Adjustable'], ['Finish', 'Lobster clasp with AZATA logo charm']],
     text: 'Five medium motifs around the wrist, closed with the AZATA logo charm.'},
    {id: 'studs-small', code: 'ess', dslots: [[31,74],[69,74]], dnames: ['Left earring','Right earring'], group: 'earrings', family: 'studs', name: 'Motif Studs', variant: 'Small',
     size: 'Small', stones: ['onyx','turq','mop','lapis','mala'], def: 'turq', split: {axis: 'x', at: 0.5, labels: ['Left earring', 'Right earring']},
     details: [['Motif', 'Small, 12.2 × 6.5 mm, vertical'], ['Sold as', 'Pair'], ['Fastening', 'Post and butterfly back']],
     text: 'A small upright motif for every day. Wear the same stone in both ears, or a different one in each.'},
    {id: 'studs-medium', code: 'esm', dslots: [[31,75],[69,75]], dnames: ['Left earring','Right earring'], group: 'earrings', family: 'studs', name: 'Motif Studs', variant: 'Medium',
     size: 'Medium', stones: ['onyx','turq','mop','lapis','mala'], def: 'onyx', split: {axis: 'x', at: 0.5, labels: ['Left earring', 'Right earring']},
     details: [['Motif', 'Medium, 16.7 × 8.9 mm, vertical'], ['Sold as', 'Pair'], ['Fastening', 'Post and large butterfly back']],
     text: 'The upright motif, one size up. Wear the same stone in both ears, or a different one in each.'},
    {id: 'drop-earrings', code: 'edr', dslots: [[17,37],[17,62]], dnames: ['Top stone','Bottom stone'], group: 'earrings', family: 'drop', name: 'Motif Drop Earrings', variant: 'Small and medium',
     size: 'Small + Medium', stones: ['onyx','turq','mop','lapis','mala'], def: 'mop', split: {axis: 'y', at: 0.466, labels: ['Top stone', 'Bottom stone'], mirror: true},
     details: [['Motifs', 'Small 12.2 mm above, medium 16.7 mm below'], ['Length', 'About 3.3 cm'], ['Sold as', 'Pair'], ['Fastening', 'Post and butterfly back']],
     text: 'A small motif at the ear, a medium motif moving freely below it. Choose the stone for each, and wear the pair matching or mirrored.'}

  ]
};
AZ.eur = n => '€' + n.toLocaleString('en-GB');
/* number badges sit outside the piece, pushed out from its centre, so the stones stay visible */
AZ.pin = (p, i) => { const n = p.slots.length, cx = p.slots.reduce((a, c) => a + c[0], 0) / n, cy = p.slots.reduce((a, c) => a + c[1], 0) / n;
  const [x, y] = p.slots[i]; let dx = x - cx, dy = (y - cy) * 1.25; const L = Math.hypot(dx, dy) || 1; const d = 10.5;
  return [Math.min(96, Math.max(4, x + dx / L * d)), Math.min(96, Math.max(4, y + dy / L * d / 1.25 * 1.0))]; };
AZ.mask = (p, i) => `k_${p.code}_${i}.png`;
AZ.img = (p, s, m) => `m_${p.code}_${s}_${m}.webp`;
AZ.byId = id => AZ.products.find(p => p.id === id);
AZ.col = p => p.col || 'motif';
/* sibling switches on the product page (size / orientation) */
AZ.siblings = p => {
  const fam = AZ.products.filter(q => q.family === p.family || (p.group === 'earrings' && q.group === 'earrings' && p.family === 'studs' && q.family === 'studs'));
  const out = [];
  if (p.family === 'pendant') {
    out.push({label: 'Size', opts: ['Medium', 'Large'].map(v => ({v, p: fam.find(q => q.size === v && q.orient === p.orient)}))});
    out.push({label: 'Orientation', opts: ['Vertical', 'Horizontal'].map(v => ({v, p: fam.find(q => q.orient === v && q.size === p.size)}))});
  } else if (p.family === 'bracelet' || p.family === 'studs') {
    out.push({label: 'Size', opts: ['Small', 'Medium'].map(v => ({v, p: fam.find(q => q.size === v)}))});
  }
  return out;
};
