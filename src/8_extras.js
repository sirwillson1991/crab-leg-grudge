// ===== EXTRAS: side quests, mini-games, new enemies, backstories =====
// ---- sprites ----
gridSprite('gull', [
  '................',
  '................',
  '3333........3333',
  '.300333..33300 3',
  '..3000033000003.',
  '...30000000003..',
  '....300000003...',
  '.....3303033....',
  '......30003.....',
  '......3003......',
  '.......33.......',
  '................',
  '................', '................', '................', '................'].map(r => r.replace(/ /g, '.')));
gridSprite('gull2', [
  '................',
  '................',
  '................',
  '................',
  '......3333......',
  '...33300003333..',
  '.330000000000033',
  '3000033030300003',
  '33...300033...33',
  '......3003......',
  '.......33.......',
  '................', '................', '................', '................', '................']);
gridSprite('lookout', [
  '................',
  '..33.......3333.',
  '.3113.....30003.',
  '.31133...3011103',
  '..3333..33000003',
  '....3.3.3.30003.',
  '...30333333333..',
  '..322222222223..',
  '.32211111112223.',
  '.32111111111123.',
  '.32222222222223.',
  '..322222222223..',
  '...3333333333...',
  '..3.3.3..3.3.3..',
  '.3..3......3..3.',
  '................']);
gridSprite('pirate', [
  '..333333333333..',
  '.32222222222223.',
  '3333333003333333',
  '....31111113....',
  '....33311313....',
  '....33311113....',
  '....31111113....',
  '....33333333....',
  '.....333333.....',
  '....33000033....',
  '...3130303013...',
  '...3103030313...',
  '....32222223....',
  '....33333333....',
  '....33...3......',
  '.........3......']);
gridSprite('pirate2', [
  '................',
  '....33333333....',
  '...3000000003...',
  '...3030303033...',
  '....31111113....',
  '....31311313....',
  '....31111113....',
  '....31333313....',
  '.....311113.....',
  '....33303033....',
  '...3130303013...',
  '...3103030313...',
  '....32222223....',
  '....33333333....',
  '....33....33....',
  '................']);
gridSprite('ranger', [
  '................',
  '..333333333333..',
  '....32222223....',
  '...3333333333...',
  '....31111113....',
  '....31311313....',
  '....31111113....',
  '....31133113....',
  '.....311113.....',
  '....33222233....',
  '...3122332213...',
  '...3122222213...',
  '....31111113....',
  '....33333333....',
  '....33....33....',
  '................']);
procSprite('boat', 32, 16, g => {
  const R = (x, y, w, h, c) => { g.fillStyle = PAL[c]; g.fillRect(x, y, w, h); };
  R(2, 6, 28, 2, 3); R(3, 8, 26, 6, 3); R(4, 8, 24, 4, 2); R(6, 13, 20, 2, 3);
  for (let x = 6; x < 28; x += 5) R(x, 9, 1, 3, 1);
  R(18, 0, 1, 6, 3); R(19, 0, 7, 4, 0); R(19, 0, 7, 1, 3); R(25, 0, 1, 4, 3); R(19, 3, 7, 1, 3);
  R(8, 10, 4, 1, 0);
});
gridSprite('i_whistle', ['........', '.33333..', '3000003.', '30330033', '3000003.', '.33333..', '..3.....', '...3....']);
gridSprite('i_sunscreen', ['..333...', '..303...', '.33333..', '.30003..', '.32223..', '.32023..', '.30003..', '.33333..']);
gridSprite('i_shovel', ['.....333', '.....303', '....333.', '...33...', '..33....', '.3223...', '32223...', '3333....']);
gridSprite('i_litter', ['..3333..', '.300003.', '.333333.', '.322223.', '.321123.', '.322223.', '.322223.', '..3333..']);
gridSprite('i_ring', ['...33...', '..3003..', '.333333.', '3......3', '3......3', '3......3', '.3....3.', '..3333..']);
gridSprite('i_doubloon', ['..3333..', '.300003.', '30333003', '30303003', '30333003', '30003303', '.300003.', '..3333..']);
gridSprite('i_map', ['33333333', '30000303', '30330003', '30003303', '30300033', '30033003', '30000003', '33333333']);
gridSprite('i_rod', ['.......3', '......3.', '.....3.3', '....3..3', '...3...3', '..3....0', '.33.....', '33......']);
gridSprite('i_wig', ['........', '.3.3.3..', '3.3.3.3.', '.3.3.3.3', '3.3.3.3.', '.3.3.3..', '..3.3...', '........']);
gridSprite('jar_happy', ['........', '..3333..', '.300003.', '.3.3.3.', '3022203.', '3032303.', '3003003.', '.33333..']);
gridSprite('xmark', ['3......3', '.3....3.', '..3..3..', '...33...', '...33...', '..3..3..', '.3....3.', '3......3']);
gridSprite('fish_s', ['..3333..', '.300003.', '3030000 3', '.300003.', '..3333..'].map(r => r.replace(/ /g, '')));
gridSprite('fish_b', ['...333333.33', '..30000003303', '.3030000000003', '.3000000003303', '..30000003.33', '...333333....']);
gridSprite('fish_r', ['....3333333...33', '..33000000033.303', '.3030000000000003', '.3000000000000003', '..33000000033.303', '....3333333...33']);
gridSprite('boot', ['...3333.', '...3003.', '...3003.', '...3003.', '33330003', '30000003', '33333333']);
gridSprite('bobber', ['.33.', '3003', '3223', '.33.']);

ITEM_SPR.whistle = 'i_whistle'; ITEM_SPR.litter = 'i_litter'; ITEM_SPR.ring = 'i_ring';

// ---- litter & extra spawns ----
const LITTER = [
  ['ow:0,0', 8, 6], ['ow:1,0', 1, 6], ['ow:0,1', 5, 2], ['ow:1,1', 4, 6], ['ow:2,1', 6, 1],
  ['ow:3,1', 8, 2], ['ow:1,2', 4, 6, true], ['ow:2,2', 4, 5, true],
];
LITTER.forEach(([k, x, y, low], i) => { (SPAWNS[k] = SPAWNS[k] || []).push({ t: 'item', item: 'litter', x, y, low, flag: 'litter' + i }); });
SPAWNS['ow:1,1'].push({ t: 'npc', id: 'ranger', sprite: 'ranger', x: 7, y: 5 });
SPAWNS['ow:2,2'].push({ t: 'npc', id: 'bess', sprite: 'pirate', x: 7, y: 1 }, { t: 'npc', id: 'pickles', sprite: 'pirate2', x: 8, y: 3 }, { t: 'deco', sprite: 'boat', x: 5, y: 2, w: 32, solid: true });
// Old Salt moves to the shore to fish
SPAWNS['ow:3,0'] = SPAWNS['ow:3,0'].filter(s => s.id !== 'oldsalt');
SPAWNS['ow:1,2'].push({ t: 'npc', id: 'oldsalt', sprite: 'oldsalt', x: 8, y: 3 });
const DIG_SPOT = { room: 'ow:1,2', x: 9, y: 1 };

// ---- talk counters & backstories ----
function rot(n, ...convos) { return convos[n % convos.length]; }
Object.assign(TALK, {
  baker: (s, n) => !s.flags.bakerMet ? ['GWEN: Well if it isn\'t Molly and Jonathan! The oven\'s all yours, sugar.',
    'GWEN: Cookies need FLOUR. Muffins need FLOUR and BERRIES. The Shell Shop next door sells both.',
    'GWEN: Folks keep talking about a LEGENDARY chicken pot pie. Never tasted it myself...',
    s.hero === 'molly' ? 'MOLLY: ...No idea what you\'re talking about.' : 'JONATHAN: I\'ve tasted it. I am legally not allowed to discuss it.']
    : rot(n,
      ['GWEN: I was the pastry chef on a cruise ship for twenty years. The SS Gentle Breeze.', 'GWEN: Got seasick every single day. Now I bake on dry land and I\'ve never been happier.'],
      ['GWEN: My croissants once made a sea captain cry. Happy tears. Mostly.'],
      ['GWEN: That crab king came by last week asking for "shiny pastries." I gave him a glazed donut.', 'GWEN: He tried to wear it as a crown.'],
      ['GWEN: Oven\'s warm! Want to bake something, hon?']),
  shop: (s, n) => rot(n,
    ['SHELLY: Welcome to the Shell Shop! What can I get ya?'],
    ['SHELLY: I\'ve collected shells since I was five. My favorite\'s on the counter. His name is Kevin.', 'SHELLY: Kevin is not for sale.'],
    ['SHELLY: I opened this shop with three shells and a dream. Now I have four hundred shells and a slightly different dream.'],
    ['SHELLY: Between you and me, the HAIRY CHEST WIG is my worst seller. Nobody needs one. Especially not your husband.']),
  lifeguard: (s, n) => {
    if (s.items.whistle && !s.items.sunscreen) return ['LOU: My WHISTLE! Where\'d you find it? The rocky shore? Those crabs, I swear.',
      'LOU: Here, take this. SPF 100 SUNSCREEN. Industrial strength. I don\'t need it, I\'m a professional.'];
    if (!s.flags.clapper) return ['LOU: Tide\'s way up. The sandbar out to the Old Lighthouse only shows at LOW TIDE.',
      'LOU: We ring the TIDE BELL to call the tide out... but somebody swiped the clapper!',
      'LOU: Saw a little blond kid with something shiny run UNDER THE BOARDWALK, just south of here.'];
    return rot(n,
      s.lowTide ? ['LOU: Low tide! The sandbar\'s out. Lighthouse is due west along the shore. Watch for snappers in the tide pools!']
        : ['LOU: Got the clapper? Ring the TIDE BELL on the boardwalk! Then the sandbar to the lighthouse opens up, far west along the shore.'],
      ['LOU: Thirty-one years as a lifeguard. Never once gone in the water.', 'LOU: Jellyfish. Can\'t stand \'em. I just yell real loud from up top.'],
      s.items.sunscreen ? ['LOU: Use that sunscreen wisely. Some folks out there are already redder than a crab.'] : ['LOU: Lost my good whistle to a crab on the ROCKY SHORE. If you find it, I\'ll make it worth your while.']);
  },
  arcade: (s, n) => rot(n,
    ['KID: Crab soldiers stole all the arcade tokens! But the SHELL TOSS machine takes sand dollars. 5 a game!', 'KID: Score 150 to win the GRAND PRIZE. Nobody\'s ever done it. Except me. In my dreams.'],
    ['KID: My high score is 140. I was SO close.', s.hero === 'jon' ? 'JONATHAN: It\'s all physics. Optimal launch power is about nine-tenths.' : 'MOLLY: Practice makes perfect, sweetie.']),
  oldsalt: (s, n) => rot(n,
    ['OLD SALT: That was LORD SNAPSWORTH. King of the crabs, and vain as a peacock.',
     'OLD SALT: Collects shiny things, he does. Sunglasses, watches, bottle caps... and people, now.',
     'OLD SALT: Say, want to borrow my rod? Nothing clears the head like a little FISHING.'],
    ['OLD SALT: Forty years I\'ve fished this shore. Forty years chasing the SUNNY SNAPPER.', 'OLD SALT: Biggest fish on the coast. Took my left boot in \'92. Never saw it again. The boot OR the fish.',
     'OLD SALT: Want to try your luck?'],
    ['OLD SALT: Tip: when the bobber dips, press A fast. Then press A again when the marker\'s in the box to reel.', 'OLD SALT: Want to fish?']),
  detector: (s, n) => {
    if (s.items.ring && !s.flags.ringBack) return ['BEEP: Is that... my RING? "BEEP + MARGE 1994"! Thirty years I\'ve searched!',
      'BEEP: Marge is going to cry. Then she\'s going to ask why it took so long. Here, take this. You earned it.'];
    return rot(n,
      ['BEEP: Beep... beep... that\'s me, not the detector. The detector broke in 1998.',
       'BEEP: Word on the sand: Snapsworth\'s sergeant, SNIP, guards the top of the lighthouse.',
       'BEEP: Inside, look for a FLYING DISC. Throw it with B to hit switches you can\'t reach.'],
      ['BEEP: I lost my wedding ring on this beach thirty years ago. Been looking ever since.', 'BEEP: My wife Marge says I should\'ve just bought a new one. Where\'s the romance in that?'],
      ['BEEP: Heard some PIRATES washed up on the sandbar. Real ones! Lost their ship to the crab king.'],
      ['BEEP: My detector went BEEP by the lone rock up in the DUNES. Right on its east side. Probably a bottle cap. Didn\'t have a shovel.']);
  },
  tourist: (s, n) => rot(n,
    s.hero === 'molly' ? ['TOURIST: A giant crab in a crown just marched past with two people under its claw!', 'TOURIST: One of them was taking a selfie. He seemed fine?']
      : ['TOURIST: Sir, that crab was SHOUTING about you. Something about his cousin Gary?', 'JONATHAN: Gary was delicious. I regret nothing.'],
    ['TOURIST: I\'m here from out of town. Is it always this... crabby?']),
  ranger: (s, n) => {
    const c = s.litter || 0;
    if (c >= LITTER.length && !s.flags.litterDone) return ['RANGER RAE: You picked up ALL ' + LITTER.length + ' pieces of litter?! The beach has never looked better.', 'RANGER RAE: Take this. I found it in a tide pool. Nature thanks you!'];
    if (s.flags.litterDone) return rot(n, ['RANGER RAE: Spotless! The sea turtles are throwing a party in your honor.'], ['RANGER RAE: I\'ve been a beach ranger for twelve years. Before that I was a mime. This job has more talking.']);
    return rot(n,
      ['RANGER RAE: Ugh, the crab army left LITTER all over Sunny Shore! Cans everywhere!', 'RANGER RAE: Could you pick some up? There are ' + LITTER.length + ' pieces out there. You\'ve got ' + c + '.', 'RANGER RAE: Some only show up at LOW TIDE.'],
      ['RANGER RAE: Litter found: ' + c + ' of ' + LITTER.length + '. Keep it up!']);
  },
  bess: (s, n) => {
    if (s.items.ring) return ['CAPTAIN BESS: Ye found our treasure! Keep it, lass and lad. It\'s more use stoppin\' that crab than sittin\' in the sand.'];
    if (!s.flags.pmap) return ['CAPTAIN BESS: AHOY! Captain Bess Barnacle, of the late, great SOGGY BISCUIT.',
      'CAPTAIN BESS: That overgrown shrimp Lord Snapsworth snapped me ship in two! Fer the SHINY brass on her bow!',
      'CAPTAIN BESS: We buried our treasure before he got it. Then Pickles lost the map. So I drew a new one from memory.',
      'CAPTAIN BESS: Here. Ye\'ll need a SHOVEL. The Shell Shop sells \'em, if ye\'ve got the doubloons. Er, sand dollars.'];
    return rot(n,
      ['CAPTAIN BESS: The map says: "SHORE BELOW THE BEACH. THE LONE PALM. TWO STEPS EAST." Dig there with yer SHOVEL!'],
      ['CAPTAIN BESS: I\'ve sailed the seven seas. Well, three. The other four were closed.'],
      ['CAPTAIN BESS: When ye find that crab, give him a whack from Captain Bess!']);
  },
  pickles: (s, n) => rot(n,
    ['PICKLES: I\'m Pickles! First mate! First mate!', 'PICKLES: I lost the map! Lost the map! It blew away. Blew away.'],
    ['PICKLES: The captain says I repeat myself. Repeat myself.', s.hero === 'jon' ? 'JONATHAN: Fascinating. Some kind of echo-based memory system.' : 'MOLLY: My youngest does that too, Pickles. It\'s fine.'],
    ['PICKLES: Arr! Arr! ...That\'s all the pirate I know. Know.']),
});
// wrap talk to count conversations
const _doInteract = doInteract;
doInteract = function (e) {
  if (e.kind === 'npc') { STATE.talks = STATE.talks || {}; e._n = STATE.talks[e.id] || 0; STATE.talks[e.id] = e._n + 1; }
  const id = e.id;
  if (e.kind === 'npc' && ['oldsalt', 'bess', 'ranger', 'detector', 'lifeguard', 'arcade'].includes(id)) {
    const pages = TALK[id](STATE, e._n);
    const p = G.player;
    const dx = p.x - e.x, dy = p.y - e.y; e.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up');
    say(pages, () => afterTalk(id));
    return true;
  }
  return _doInteract(e);
};
// make the base talker pass the counter
const _TALKcall = TALK;
function afterTalk(id) {
  const s = STATE;
  if (id === 'lifeguard' && s.items.whistle && !s.items.sunscreen) { s.items.sunscreen = true; s.items.whistle = false; giveKeyItem('i_sunscreen', ['You got SPF 100 SUNSCREEN!', s.hero === 'molly' ? 'MOLLY: Chris is going to need this. That man burns under a lamp.' : 'JONATHAN: We should save this for Chris. His sunburn has its own sunburn.']); }
  if (id === 'oldsalt') choose('GO FISHING?', ['YES', 'NO'], i => { if (i === 0) startFishing(); });
  if (id === 'bess' && !s.flags.pmap) { s.flags.pmap = true; giveKeyItem('i_map', ['You got the PIRATE MAP!', 'It says: "SHORE BELOW THE BEACH. THE LONE PALM. TWO STEPS EAST." Dig there with a SHOVEL.']); }
  if (id === 'ranger' && (s.litter || 0) >= LITTER.length && !s.flags.litterDone) { s.flags.litterDone = true; getItem('shell'); }
  if (id === 'detector' && s.items.ring && !s.flags.ringBack) { s.flags.ringBack = true; s.items.ring = false; getItem('shell'); }
  if (id === 'arcade') choose('PLAY SHELL TOSS? (5$)', ['PLAY', 'NO THANKS'], i => {
    if (i !== 0) return;
    if (s.dollars < 5) return say(['KID: You need 5 sand dollars. Cut some bushes or bop some crabs!']);
    s.dollars -= 5; startArcade();
  });
}
function giveKeyItem(spr, pages) { G.holdItem = { spr, t: 50 }; AUDIO.sfx('fanfare'); say(pages); }

// patch shop: add shovel
const _shopMenu = shopMenu;
shopMenu = function () {
  const opts = [['FLOUR 5$', 5, 'flour'], ['BERRIES 5$', 5, 'berries']];
  if (!STATE.items.shovel) opts.push(['SHOVEL 15$', 15, 'shovel']);
  if (!STATE.flags.wig) opts.push(['HAIRY CHEST WIG 20$', 20, 'wig']);
  opts.push(['BYE', 0, null]);
  choose('SAND DOLLARS: ' + STATE.dollars, opts.map(o => o[0]), i => {
    const o = opts[i]; if (!o[2]) return say(['SHELLY: Come back soon! Kevin says bye too.']);
    if (STATE.dollars < o[1]) return say(['SHELLY: Ooh, not enough sand dollars, hon. Crabs and bushes drop \'em!']);
    if ((o[2] === 'flour' && STATE.flour >= 9) || (o[2] === 'berries' && STATE.berries >= 9)) return say(['You can\'t carry any more of that.']);
    STATE.dollars -= o[1]; AUDIO.sfx('coin');
    if (o[2] === 'wig') {
      STATE.flags.wig = true; giveKeyItem('i_wig', ['You bought the HAIRY CHEST WIG!', 'It does absolutely nothing.', STATE.hero === 'jon' ? 'JONATHAN: Frankly, I don\'t need it.' : 'MOLLY: Jonathan is going to be so offended.']);
    } else if (o[2] === 'shovel') {
      STATE.items.shovel = true; if (!STATE.items.disc) STATE.bItem = 'shovel';
      giveKeyItem('i_shovel', ['You bought a SHOVEL!', 'Choose your B item in the MENU (START). Use it facing sand to dig.']);
    } else { STATE[o[2]]++; say(['SHELLY: Thanks! Anything else?'], shopMenu); }
  });
};
// litter, whistle and ring pickups
const _getItem = getItem;
getItem = function (item, src) {
  if (item === 'litter') {
    if (src && src.flag) STATE.flags[src.flag] = true;
    STATE.litter = (STATE.litter || 0) + 1; AUDIO.sfx('pickup');
    toast('LITTER PICKED UP: ' + STATE.litter + '/' + LITTER.length + (STATE.litter >= LITTER.length ? ' - TELL RANGER RAE!' : ''));
    return;
  }
  if (item === 'whistle') {
    if (src && src.flag) STATE.flags[src.flag] = true;
    STATE.items.whistle = true;
    return giveKeyItem('i_whistle', ['You found a LIFEGUARD WHISTLE! It says "PROPERTY OF LOU."']);
  }
  return _getItem(item, src);
};

// ---- B item: disc or shovel ----
const _useItem = useItem;
B_ITEMS.disc = () => _useItem();
B_ITEMS.shovel = () => dig();
const B_ICON = {}; // name -> fn() returning sprite (e.g. full/empty pail)
function ownedB() { return Object.keys(B_ITEMS).filter(k => STATE.items[k]); }
function currentB() { const o = ownedB(); return o.includes(STATE.bItem) ? STATE.bItem : (o[0] || null); }
useItem = function () { const b = currentB(); if (b) return B_ITEMS[b](); };
function dig() {
  const p = G.player, [vx, vy] = DIRV[p.dir];
  const px = p.x + 8 + vx * 13, py = p.y + 9 + vy * 14;
  const ch = localTile(px, py);
  const soft = ch === '.' || ch === ',' || ch === 'u' || (ch === 'w' && STATE.lowTide);
  p.swing = 0; G.holdItem = { spr: 'i_shovel', t: 14 };
  if (!soft) { AUDIO.sfx('clink'); return; }
  AUDIO.sfx('hit');
  const tx = Math.floor(px / 16), ty = Math.floor(py / 16);
  for (let i = 0; i < 6; i++) G.parts.push({ x: tx * 16 + 8, y: ty * 16 + 8, vx: (Math.random() - 0.5) * 2, vy: -Math.random() * 2, t: 20, c: 1, g: 0.15 });
  if (roomKey() === DIG_SPOT.room && tx === DIG_SPOT.x && ty === DIG_SPOT.y && !STATE.flags.treasure) {
    STATE.flags.treasure = true; STATE.items.ring = true; STATE.items.doubloon = true; STATE.dollars = Math.min(999, STATE.dollars + 50);
    AUDIO.sfx('secret');
    later(10, () => giveKeyItem('i_doubloon', ['You dug up the PIRATE TREASURE!', 'Inside: 50 SAND DOLLARS, a GOLDEN DOUBLOON, and an old ring engraved "BEEP + MARGE 1994."',
      STATE.hero === 'molly' ? 'MOLLY: Beep! The metal detector guy! This is his ring!' : 'JONATHAN: Statistically, there\'s only one person on this beach named Beep.',
      'The GOLDEN DOUBLOON is very shiny. Lord Snapsworth would LOVE it...']));
    return;
  }
  if (roomKey() === 'ow:0,0' && tx === 7 && ty === 3 && !STATE.flags.paperclip) {
    STATE.flags.paperclip = true; STATE.items.paperclip = true; AUDIO.sfx('secret');
    later(10, () => giveKeyItem('i_clip', ['You dug up... a PAPERCLIP?', STATE.hero === 'jon' ? 'JONATHAN: Oh, this is the good stuff. With this I could fix anything. Like, say, a broken arcade machine.' : 'JONATHAN (from the bag): Ooh, a paperclip! Give me that. I could fix anything with that.']));
    return;
  }
  const r = Math.random();
  if (r < 0.12) spawnPickup('dollar', tx * 16 + 4, ty * 16 + 4);
  else if (r < 0.16) spawnPickup('berry', tx * 16 + 4, ty * 16 + 4);
}

// ---- new enemies ----
ENEMIES.gull = { hp: 1, dmg: 0, spr: 'gull', fly: true,
  init(e) { e.mode = 'circle'; e.t = 120 + Math.random() * 120; e.a = Math.random() * 6; e.cx = e.x; e.cy = e.y + 10; e.carry = 0; },
  update(e) {
    const p = G.player;
    e.spr = (e.anim >> 3) % 2 ? 'gull' : 'gull2';
    if (e.mode === 'circle') {
      e.a += 0.03; e.x = e.cx + Math.cos(e.a) * 30; e.y = e.cy + Math.sin(e.a) * 12;
      e.cx += Math.sign(p.x - e.cx) * 0.2;
      if (--e.t <= 0 && STATE.dollars > 0) { e.mode = 'dive'; const d = Math.hypot(p.x - e.x, p.y - e.y) || 1; e.vx = (p.x - e.x) / d * 2.2; e.vy = (p.y - e.y) / d * 2.2; e.t = 70; AUDIO.sfx('snip'); }
      else if (e.t <= 0) e.t = 120;
    } else if (e.mode === 'dive') {
      e.x += e.vx; e.y += e.vy;
      if (overlap(phit(p), e) && !p.inv) {
        const amt = Math.min(5, STATE.dollars); STATE.dollars -= amt; e.carry = amt; e.mode = 'flee'; AUDIO.sfx('hurt');
        toast('A GULL THIEF STOLE ' + amt + ' SAND DOLLARS! HIT IT!');
      }
      if (--e.t <= 0) { e.mode = 'circle'; e.t = 150; e.cx = e.x; e.cy = Math.max(8, e.y - 30); }
    } else if (e.mode === 'flee') {
      e.y -= 1.3; e.x += Math.sin(e.anim / 8);
      if (e.y < -20) { e.dead = true; }
    }
  },
  onDie(e) {
    if (e.carry) for (let i = 0; i < e.carry; i++) spawnPickup('dollar', e.x + Math.random() * 12, e.y + Math.random() * 12);
    else randomDrop(e.x, e.y);
  } };
ENEMIES.lookout = { hp: 2, dmg: 1, spr: 'lookout',
  init(e) { e.t = 0; e.face = 1; e.cool = 0; },
  update(e) {
    const p = G.player;
    if (--e.t <= 0) { e.t = 100; e.face = -e.face; }
    if (e.cool > 0) { e.cool--; return; }
    const dx = p.x - e.x, dy = p.y - e.y;
    if (Math.sign(dx) === e.face && Math.abs(dx) < 72 && Math.abs(dy) < 28) {
      e.cool = 320; AUDIO.sfx('snip'); AUDIO.sfx('coin');
      toast('THE LOOKOUT CRAB WHISTLES FOR BACKUP! SNEAK BEHIND IT!');
      const n = G.ents.filter(x => x.type === 'pincher').length;
      for (let i = 0; i < 2 - Math.min(2, n - 1); i++) {
        const sp = makeEnemy('pincher', e.x + (i ? 20 : -20), e.y - 16);
        if (!boxHitsTiles(sp.x, sp.y, 14, 14, true)) { G.ents.push(sp); poofAt(sp.x, sp.y); }
      }
    }
  } };
// lookout faces its direction, gull ignores tiles: patch moveEnemy for fliers and drawing
const _drawEnt = drawEnt;
drawEnt = function (e) {
  if (e.kind === 'enemy' && e.type === 'lookout') {
    if (e.inv > 0 && (e.inv >> 1) % 2) return;
    spr(ctx, 'lookout', e.x - 1, e.y - 1, e.face < 0);
    if (e.cool > 280) drawText(ctx, '!', e.x + 5, e.y - 10);
    return;
  }
  if (e.kind === 'enemy' && e.type === 'gull') {
    if (e.inv > 0 && (e.inv >> 1) % 2) return;
    rect(ctx, e.x + 4, e.y + 22, 8, 2, 2);
    spr(ctx, e.spr, e.x, e.y, e.vx < 0);
    if (e.carry) spr(ctx, 'i_dollar', e.x + 4, e.y + 10);
    return;
  }
  if (e.kind === 'npc' && e.id === 'jar' && STATE.starterFed) { spr(ctx, 'jar_happy', e.x + 4, e.y + 6); return; }
  if (e.kind === 'deco' && e.spr === 'boat') { spr(ctx, 'boat', e.x, e.y); return; }
  return _drawEnt(e);
};
// gull: no contact damage (handled), make deco boat solid wide
const _spawnRoom = spawnRoom;
spawnRoom = function () {
  _spawnRoom();
  for (const e of G.ents) if (e.kind === 'deco' && e.spr === 'boat') { e.w = 32; e.solid = true; }
  if (roomKey() === DIG_SPOT.room && STATE.flags.pmap && !STATE.flags.treasure) G.ents.push({ kind: 'deco', spr: 'xmark_hint', x: DIG_SPOT.x * 16, y: DIG_SPOT.y * 16, w: 0, h: 0 });
};
SPR.xmark_hint = mkCanvas(1, 1);

// ---- Molly reads when idle ----
const _drawPlayer = drawPlayer;
drawPlayer = function (ox = 0, oy = 0) {
  const p = G.player;
  if (p.idle > 360 && !G.scroll && STATE.hero === 'molly' && !G.holdItem && !p.swing) {
    if (p.inv > 0 && (p.inv >> 2) % 2) return;
    spr(ctx, 'molly_d', p.x + ox, p.y + oy + 1);
    spr(ctx, 'i_book', p.x + 4 + ox, p.y + 9 + oy);
    if ((G.frame >> 6) % 2) rect(ctx, p.x + 8 + ox, p.y + 10 + oy, 1, 4, 0);
    return;
  }
  if (p.idle > 360 && !G.scroll && STATE.hero === 'jon' && !G.holdItem && !p.swing && (G.frame % 90) === 0)
    G.parts.push({ x: p.x + 8, y: p.y + 10, vx: (Math.random() - 0.5) * 0.4, vy: 0.3, t: 50, c: 3, s: 1 });
  _drawPlayer(ox, oy);
};
const _updatePlayer = updatePlayer;
updatePlayer = function () {
  const p = G.player;
  if (KEYS.up || KEYS.down || KEYS.left || KEYS.right || KEYS.a || KEYS.b || p.swing) p.idle = 0; else p.idle = (p.idle || 0) + 1;
  _updatePlayer();
};

// ---- pause menu: goal, map, food submenu, B item ----
function currentGoal() {
  const f = STATE.flags;
  if (!f.clapper) return 'Find Brooks under the boardwalk.';
  if (!f.rungOnce) return 'Ring the tide bell on the boardwalk.';
  if (!f.lhIntro) return STATE.lowTide ? 'Cross the sandbar west to the Old Lighthouse.' : 'Ring the tide bell for low tide, then head west.';
  if (!STATE.items.disc) return 'Explore the lighthouse. Find a small key.';
  if (!f.snip1) return 'Use the disc on the far switch. Climb higher!';
  if (!f.brute) return 'Use the Big Key on the big door. Beat the boss!';
  return 'Find secrets and side quests! Sandhaven soon.';
}
menuEntries = function () {
  const e = [];
  e.push({ label: 'EAT FOOD (' + STATE.baked.length + ')', act: () => {
    if (!STATE.baked.length) { G.menu = null; return say(['No baked goods! Bake at the Snack Shack oven on the boardwalk.']); }
    const opts = STATE.baked.map(b => (BAKE_NAME[b] || b.toUpperCase()) + ' (+' + (BAKE_HEAL[b] >= 40 ? 'ALL' : BAKE_HEAL[b] / 2) + '@)').concat(['BACK']);
    G.menu = null;
    choose('EAT WHAT?', opts, i => {
      if (i >= STATE.baked.length) return;
      const b = STATE.baked.splice(i, 1)[0]; heal(BAKE_HEAL[b] || 4); AUDIO.sfx('heal');
      say([STATE.hero === 'molly' ? 'MOLLY: Mmm. Still warm.' : 'JONATHAN: Crumb structure: excellent. Hearts: restored.']);
    });
  } });
  const bs = ownedB();
  if (bs.length) e.push({ label: 'B ITEM: ' + currentB().toUpperCase(), act: () => { const cur = currentB(); STATE.bItem = bs[(bs.indexOf(cur) + 1) % bs.length]; } });
  e.push({ label: 'PHOTOS (' + STATE.photos.length + '/' + PHOTOS.length + ')', act: () => {
    G.menu = null;
    if (!STATE.photos.length) return say(['No photos yet. There are 3 hidden around Sunny Shore!']);
    say(STATE.photos.slice().sort().map(i => PHOTOS[i][0] + '\n' + PHOTOS[i][1]));
  } });
  e.push({ label: 'QUESTS', act: () => { G.menu = null; say(questLog()); } });
  e.push({ label: AUDIO.muted ? 'SOUND: OFF' : 'SOUND: ON', act: () => { AUDIO.toggleMute(); } });
  e.push({ label: 'STYLE: ' + styleName(), act: () => { cycleStyle(); } });
  e.push({ label: 'CONTROLS', act: () => { G.menu = null; say(['MOVE: ARROWS/WASD or D-PAD\nA: SWORD & TALK (Z/SPACE)\nB: ITEM (X)\nSTART: MENU (ENTER)', 'SELECT (SHIFT): SWAP MOLLY & JONATHAN\nM: MUTE  C: STYLE\nYour shield blocks shots from the front automatically.']); } });
  return e;
};
function questLog() {
  const s = STATE, f = s.flags, q = [];
  q.push('LITTER CLEANUP: ' + (f.litterDone ? 'DONE!' : (s.litter || 0) + '/' + LITTER.length + ' (Ranger Rae, beach)'));
  q.push('SOURDOUGH STARTER: ' + (s.starterFed ? 'FED! It\'s thriving.' : 'Feed it 1 flour at the van.'));
  q.push('PIRATE TREASURE: ' + (f.treasure ? 'FOUND!' : f.pmap ? 'Lone palm, shore below the beach, 2 steps east.' : 'Pirates were seen on the sandbar...'));
  q.push('BEEP\'S RING: ' + (f.ringBack ? 'RETURNED!' : s.items.ring ? 'Bring it to Beep (east beach).' : '???'));
  q.push('LOU\'S WHISTLE: ' + (s.items.sunscreen ? 'Got SUNSCREEN! Save it for Chris.' : s.items.whistle ? 'Return it to Lou.' : 'Lost on the rocky shore.'));
  q.push('SUNNY SNAPPER: ' + (f.snapper ? 'CAUGHT!' : 'Fish with Old Salt on the shore.'));
  q.push('SHELL TOSS: ' + (f.arcadeWin ? 'GRAND PRIZE WON!' : 'Score 150 at the arcade.'));
  return [q.slice(0, 3).join('\n'), q.slice(3, 5).join('\n'), q.slice(5).join('\n')];
}
updateMenu = function () {
  const m = G.menu, ent = menuEntries();
  if (pressed('up')) { m.sel = (m.sel + ent.length - 1) % ent.length; AUDIO.sfx('select'); }
  if (pressed('down')) { m.sel = (m.sel + 1) % ent.length; AUDIO.sfx('select'); }
  m.sel = Math.min(m.sel, ent.length - 1);
  if (pressed('a')) { AUDIO.sfx('select'); ent[m.sel].act(); }
  else if (pressed('start') || pressed('b')) G.menu = null;
};
drawMenu = function () {
  rect(ctx, 0, 0, W, H, 0);
  boxAt(0, 0, W, H);
  const s = STATE;
  drawTextC(ctx, MAPS[G.map].name, 5, 3);
  // goal gets three lines so longer goals aren't cut off mid-sentence
  wrap('GOAL: ' + currentGoal(), 24).slice(0, 3).forEach((l, i) => drawText(ctx, l, 8, 14 + i * 8, 2));
  const items = [['i_sword'], ['i_shell']];
  if (s.items.disc) items.push(['i_disc']);
  if (s.items.shovel) items.push(['i_shovel']);
  if (s.flags.clapper) items.push(['i_clapper']);
  if (s.book) items.push(['i_book']);
  if (s.potion) items.push(['i_potion']);
  if (s.items.sunscreen) items.push(['i_sunscreen']); else if (s.items.whistle) items.push(['i_whistle']);
  if (s.items.doubloon) items.push(['i_doubloon']);
  if (s.items.ring) items.push(['i_ring']);
  if (s.flags.wig) items.push(['i_wig']);
  for (const fn of MENU_ICONS) { const sp = fn(s); if (sp) items.push([sp]); }
  items.slice(0, 12).forEach(([sp], i) => { const x = 7 + i * 12, y = 38; rect(ctx, x, y, 11, 11, 3); rect(ctx, x + 1, y + 1, 9, 9, 0); spr(ctx, sp, x + 1.5 | 0, y + 1.5 | 0); });
  drawText(ctx, 'FLOUR ' + s.flour + ' BERRY ' + s.berries, 8, 52);
  drawText(ctx, 'SHELLS ' + (s.shellPieces % 4) + '/4', 8, 60);
  drawText(ctx, 'LITTER ' + (s.litter || 0) + '/' + LITTER.length, 8, 68);
  // mini map
  const m = MAPS[G.map], cw = 9, chh = 7, mx = W - 10 - m.cols * cw, my = 52;
  for (let y = 0; y < m.rows; y++) for (let x = 0; x < m.cols; x++) {
    const k = G.map + ':' + x + ',' + y, vis = s.visited && s.visited[k], cur = x === G.rx && y === G.ry;
    rect(ctx, mx + x * cw, my + y * chh, cw - 1, chh - 1, cur && (G.frame >> 4) % 2 ? 3 : vis ? 2 : 1);
  }
  rect(ctx, 6, 78, W - 12, 1, 3);
  menuEntries().forEach((e, i) => {
    drawText(ctx, e.label, 18, 83 + i * 9);
    if (i === G.menu.sel) drawText(ctx, '>', 9 + ((G.frame >> 3) % 2), 83 + i * 9);
  });
};
// HUD shows the selected B item
const _drawHUD = drawHUD;
drawHUD = function () {
  _drawHUD();
  const b = currentB();
  rect(ctx, 10, PLAY_H + 3, 11, 11, 0);
  if (b) spr(ctx, (B_ICON[b] && B_ICON[b]()) || 'i_' + b, 12, PLAY_H + 5);
};

// ===== MINI-GAME: SHELL TOSS =====
function startArcade() {
  G.mini = { type: 'arcade', ball: 0, score: 0, meter: 0, dir: 1, phase: 'aim', t: 0, by: 0, results: [] };
  G.mode = 'mini'; AUDIO.play('village');
}
const ARC_RINGS = [ // [y, points, power-from, power-to]
  [14, 100, 0.86, 0.94], [30, 50, 0.72, 0.86], [46, 30, 0.55, 0.72], [62, 20, 0.35, 0.55], [78, 10, 0, 0.35]];
function updateArcade(m) {
  m.t++;
  if (m.phase === 'aim') {
    m.meter += m.dir * (0.018 + m.ball * 0.004); if (m.meter >= 1) { m.meter = 1; m.dir = -1; } if (m.meter <= 0) { m.meter = 0; m.dir = 1; }
    if (pressed('a')) { m.phase = 'roll'; m.power = m.meter; m.by = 112; m.t = 0; AUDIO.sfx('disc');
      const r = m.power > 0.94 ? null : ARC_RINGS.find(r => m.power >= r[2] && m.power < r[3]);
      m.target = r ? r[0] : -10; m.pts = r ? r[1] : 0; }
  } else if (m.phase === 'roll') {
    m.by -= 2.5;
    if (m.by <= m.target + 4) { m.phase = 'result'; m.t = 0; m.score += m.pts; m.results.push(m.pts); AUDIO.sfx(m.pts >= 50 ? 'fanfare' : m.pts ? 'coin' : 'hurt'); }
  } else if (m.phase === 'result') {
    if (m.t > 50) { m.ball++; if (m.ball >= 3) { m.phase = 'done'; m.t = 0; } else { m.phase = 'aim'; m.meter = 0; m.dir = 1; } }
  } else if (m.phase === 'done') {
    if (m.t > 30 && pressed('a')) {
      G.mode = 'play'; G.mini = null; playRoomMusic();
      const s = m.score;
      if (s >= 150 && !STATE.flags.arcadeWin) { STATE.flags.arcadeWin = true; say(['KID: ' + s + ' POINTS?! THE GRAND PRIZE!', 'KID: It\'s a real HEART SHELL! I\'ve wanted it my whole life. Take it, you earned it.'], () => getItem('shell')); }
      else { const d = Math.floor(s / 10); STATE.dollars = Math.min(999, STATE.dollars + d); say(['You scored ' + s + '! You win ' + d + ' sand dollars.' + (STATE.flags.arcadeWin ? '' : ' Score 150 for the grand prize!')]); }
    }
  }
}
function drawArcade(m) {
  rect(ctx, 0, 0, W, H, 3);
  // lane
  rect(ctx, 50, 4, 60, 120, 2); rect(ctx, 52, 6, 56, 116, 1);
  ARC_RINGS.forEach(([y, pts]) => { rect(ctx, 60, y, 40, 12, 3); rect(ctx, 62, y + 2, 36, 8, 0); drawText(ctx, String(pts), 80 - textW(String(pts)) / 2 | 0, y + 3, 3); });
  if (m.phase === 'roll' || m.phase === 'result') { const y = m.by; rect(ctx, 76, y, 8, 8, 3); rect(ctx, 77, y + 1, 6, 6, 0); rect(ctx, 78, y + 2, 2, 2, 2); }
  drawText(ctx, 'SHELL', 6, 8, 0); drawText(ctx, 'TOSS', 9, 17, 0);
  drawText(ctx, 'BALL', 116, 8, 0); drawText(ctx, (Math.min(3, m.ball + 1)) + '/3', 119, 17, 0);
  drawText(ctx, 'SCORE', 116, 34, 0); drawText(ctx, String(m.score), 119, 43, 1);
  m.results.forEach((r, i) => drawText(ctx, String(r), 6, 34 + i * 9, 1));
  // power meter
  rect(ctx, 4, 128, 152, 12, 0); rect(ctx, 6, 130, 148, 8, 3);
  ARC_RINGS.forEach(([, pts, a, b]) => { if (pts >= 50) rect(ctx, 6 + a * 148, 130, (b - a) * 148, 8, pts === 100 ? 1 : 2); });
  rect(ctx, 6 + 0.94 * 148, 130, 0.06 * 148, 8, 3);
  if (m.phase === 'aim') { const x = 6 + m.meter * 147; rect(ctx, x, 126, 2, 16, 0); drawText(ctx, 'PRESS', 116, 100, 0); drawText(ctx, 'A!', 116, 109, 0); }
  if (m.phase === 'result') { drawText(ctx, m.pts ? '+' + m.pts : 'TOO', 116, 100, 0); drawText(ctx, m.pts ? '!' : 'HARD!', 116, 109, 0); }
  if (m.phase === 'done') { rect(ctx, 20, 50, 120, 30, 0); drawTextC(ctx, 'FINAL: ' + m.score, 56, 3); if ((G.frame >> 4) % 2) drawTextC(ctx, 'PRESS A', 68, 2); }
}

// ===== MINI-GAME: FISHING =====
const FISH = [
  { name: 'SARDINE', spr: 'fish_s', w: 50, pulls: 1, pay: 2, line: 'A little sardine. Cute!' },
  { name: 'SEA BASS', spr: 'fish_b', w: 30, pulls: 2, pay: 6, line: 'A fat sea bass! Old Salt nods with respect.' },
  { name: 'OLD BOOT', spr: 'boot', w: 10, pulls: 1, pay: 0, line: 'An old LEFT BOOT. Old Salt gasps: "That\'s MY boot! From \'92!"' },
  { name: 'SUNNY SNAPPER', spr: 'fish_r', w: 12, pulls: 3, pay: 20, line: 'THE SUNNY SNAPPER! Old Salt drops his pipe.' },
];
function startFishing() { G.mini = { type: 'fish', phase: 'ready', t: 0, caught: 0 }; G.mode = 'mini'; AUDIO.play('under'); }
function pickFish() {
  const tot = FISH.reduce((a, f) => a + f.w, 0); let r = Math.random() * tot;
  for (const f of FISH) { if ((r -= f.w) < 0) return f; } return FISH[0];
}
function updateFish(m) {
  m.t++;
  if (pressed('b') && (m.phase === 'ready' || m.phase === 'wait')) { G.mode = 'play'; G.mini = null; playRoomMusic(); say(['OLD SALT: Come back anytime. The fish aren\'t going anywhere. Except away.']); return; }
  if (m.phase === 'ready') { if (pressed('a')) { m.phase = 'cast'; m.t = 0; AUDIO.sfx('disc'); m.bx = 80 + (Math.random() - 0.5) * 50; } }
  else if (m.phase === 'cast') { if (m.t > 30) { m.phase = 'wait'; m.t = 0; m.bite = 60 + Math.random() * 200; m.fish = pickFish(); } }
  else if (m.phase === 'wait') {
    if (pressed('a')) { m.phase = 'miss'; m.t = 0; m.msg = 'TOO EARLY! THE FISH SWAM OFF.'; }
    else if (m.t > m.bite) { m.phase = 'bite'; m.t = 0; AUDIO.sfx('clink'); }
  } else if (m.phase === 'bite') {
    if (pressed('a')) { m.phase = 'reel'; m.t = 0; m.pulls = 0; m.mk = 0; m.md = 1; m.zone = 0.3 + Math.random() * 0.4; m.misses = 0; }
    else if (m.t > 30) { m.phase = 'miss'; m.t = 0; m.msg = 'TOO SLOW! IT STOLE THE BAIT.'; }
  } else if (m.phase === 'reel') {
    const spd = 0.02 + m.fish.pulls * 0.008;
    m.mk += m.md * spd; if (m.mk > 1) { m.mk = 1; m.md = -1; } if (m.mk < 0) { m.mk = 0; m.md = 1; }
    if (pressed('a')) {
      if (Math.abs(m.mk - m.zone) < 0.1) { m.pulls++; AUDIO.sfx('coin'); m.zone = 0.15 + Math.random() * 0.7; if (m.pulls >= m.fish.pulls) { m.phase = 'got'; m.t = 0; AUDIO.sfx('fanfare'); } }
      else { m.misses++; AUDIO.sfx('hurt'); if (m.misses >= 2) { m.phase = 'miss'; m.t = 0; m.msg = 'THE LINE SNAPPED! IT GOT AWAY.'; } }
    }
  } else if (m.phase === 'got') {
    if (m.t > 30 && pressed('a')) {
      const f = m.fish; m.caught++;
      STATE.dollars = Math.min(999, STATE.dollars + f.pay);
      STATE.fishLog = STATE.fishLog || {}; STATE.fishLog[f.name] = (STATE.fishLog[f.name] || 0) + 1;
      G.mode = 'play'; G.mini = null; playRoomMusic();
      const pages = [f.line + (f.pay ? ' Old Salt pays you ' + f.pay + ' sand dollars.' : '')];
      if (f.name === 'SUNNY SNAPPER' && !STATE.flags.snapper) {
        STATE.flags.snapper = true;
        pages.push('OLD SALT: Forty years! FORTY YEARS! And you catch it on a Tuesday!', 'OLD SALT: Here. Found this in its belly years ago... er, in a different fish. Long story. Take it!');
        say(pages, () => getItem('shell'));
      } else if (f.name === 'OLD BOOT' && !STATE.flags.boot) {
        STATE.flags.boot = true; pages.push('OLD SALT: Well, I\'ll be. Here\'s 10 sand dollars for my boot.'); STATE.dollars += 10; say(pages);
      } else say(pages.concat(['Fish again? Talk to Old Salt.']));
    }
  } else if (m.phase === 'miss') {
    if (m.t > 40 && pressed('a')) { m.phase = 'ready'; m.t = 0; }
  }
}
function drawFish(m) {
  rect(ctx, 0, 0, W, H, 0);
  rect(ctx, 0, 0, W, 20, 0);
  for (let y = 0; y < 20; y++) for (let x = 0; x < 20; x++) if (Math.hypot(x - 9.5, y - 9.5) < 8) rect(ctx, 130 + x, 2 + y, 1, 1, 1);
  rect(ctx, 0, 28, W, 116, 2);
  for (let i = 0; i < 12; i++) { const x = (i * 37 + (G.frame >> 3)) % W, y = 34 + (i * 23) % 70; rect(ctx, x, y, 5, 1, 1); }
  // fish shadows
  for (let i = 0; i < 3; i++) { const x = (G.frame * (0.3 + i * 0.2) + i * 60) % (W + 30) - 15, y = 60 + i * 18; rect(ctx, x, y, 12, 4, 3); }
  // shore
  rect(ctx, 0, 120, W, 24, 0); for (let x = 0; x < W; x += 6) rect(ctx, x, 120, 3, 1, 1);
  const hx = 70, hy = 104;
  spr(ctx, STATE.hero === 'molly' ? 'molly_u' : 'jon_u', hx, hy);
  if (m.phase !== 'ready') {
    const bx = m.bx || 80, by = m.phase === 'cast' ? 110 - Math.sin(Math.min(1, m.t / 30) * Math.PI) * 60 - (m.t / 30) * 30 : 50;
    const dip = m.phase === 'bite' ? 3 : (m.phase === 'wait' ? Math.sin(m.t / 10) : 0);
    ctx.strokeStyle = PAL[3]; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(hx + 14, hy - 2); ctx.lineTo(bx + 2, by + dip); ctx.stroke();
    if (m.phase !== 'got') spr(ctx, 'bobber', bx, by + dip);
    if (m.phase === 'bite') drawText(ctx, '!', bx + 1, by - 12, 0);
  }
  rect(ctx, hx + 8, hy - 6, 2, 12, 3); rect(ctx, hx + 9, hy - 10, 1, 6, 3);
  boxAt(2, 2, 110, 22);
  const tip = { ready: 'A: CAST  B: QUIT', cast: 'CASTING...', wait: 'WAIT FOR THE BITE...', bite: 'PRESS A NOW!', reel: 'A IN THE BOX! (' + (m.pulls || 0) + '/' + (m.fish ? m.fish.pulls : 0) + ')', got: 'GOT IT! PRESS A', miss: m.msg || '' }[m.phase];
  wrap(tip, 17).slice(0, 2).forEach((l, i) => drawText(ctx, l, 7, 7 + i * 8));
  if (m.phase === 'reel') {
    rect(ctx, 10, 90, 140, 10, 3); rect(ctx, 12, 92, 136, 6, 0);
    rect(ctx, 12 + (m.zone - 0.1) * 136, 92, 0.2 * 136, 6, 1);
    rect(ctx, 11 + m.mk * 136, 87, 2, 16, 3);
  }
  if (m.phase === 'got') { boxAt(30, 36, 100, 48); const f = SPR[m.fish.spr]; blit(f, 80 - f.width, 44, f.width * 2, f.height * 2); drawTextC(ctx, m.fish.name, 70, 3); }
}
function updateMini() { const m = G.mini; if (!m) { G.mode = 'play'; return; } if (m.type === 'arcade') updateArcade(m); else updateFish(m); }
function drawMini() { const m = G.mini; if (!m) return; if (m.type === 'arcade') drawArcade(m); else drawFish(m); }

// ---- interact hook: arcade door ----
const _interact = interact;
interact = function () {
  const p = G.player, [vx, vy] = DIRV[p.dir];
  const ch = localTile(p.x + 8 + vx * 13, p.y + 9 + vy * 14);
  if (ch === 'D' && roomKey() === 'ow:3,0') {
    if (STATE.flags.arcadeWin) return say(['The SHELL TOSS machine blinks: "CHAMPION!" Play again for sand dollars?'], () => afterTalk('arcade')), true;
    say(['The SHELL TOSS machine! 5 sand dollars a game. Score 150 for the GRAND PRIZE.'], () => afterTalk('arcade')); return true;
  }
  return _interact();
};
