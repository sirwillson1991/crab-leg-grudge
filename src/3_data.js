// ===== WORLD DATA: maps, spawns, dialogue =====
// Every screen is 10x8 tiles. Maps are grids of screens.
const MAPS = {
  ow: { name: 'SUNNY SHORE', cols: 4, rows: 3, music: 'beach', rows_: [
    // (0,0) dunes      (1,0) van camp    (2,0) boardwalk W (3,0) boardwalk E
    'RRRRRRRRRR' + 'RRTRRRRTRR' + 'FFFFFFFFFF' + 'FFFFFFFFFF',
    'R,,..,,.,,' + '.T......T.' + '.rrrr.rrrr' + 'rrrr...llF',
    'R.BBB..,..' + '....vvv...' + '.HDDH.HDDH' + 'HDDH...llF',
    'R.B.B.R...' + '....vvv...' + '.HccH.HccH' + 'HHHH.....F',
    'R.BBB.,..,' + '..S.......' + 'bbbbbbbbbb' + 'bbbbbbbbbF',
    'R...,...B.' + ',.......,.' + 'bbbbbbbbbb' + 'bbbbbKbbbF',
    'R.R..,....' + '..T....,..' + '..S.......' + '.........F',
    'R,,.B.,...' + ',.........' + '..........' + '.........F',
    // (0,1) dune path  (1,1) beach       (2,1) under boardwalk (3,1) east beach
    'R..,..,...' + '..........' + 'uuuuuuuuuu' + '.........F',
    'R.B..B...,' + '.T....,...' + 'uPuuPuuPuu' + '..T......R',
    'R.....,...' + '......B...' + 'uuuuuuuuuu' + '.........R',
    'R,..R.....' + '...T......' + 'uPuuPuuPuu' + '...,..T..R',
    'R...,..B..' + '..........' + 'uuuuuuuuuu' + '.........R',
    'R.B.......' + ',....T....' + 'uPuuPuuPuu' + '..R......R',
    'R....,..R.' + '..........' + '..........' + '.........R',
    'RRRRRRRRRR' + '..........' + '..........' + '.........R',
    // (0,2) lighthouse (1,2) shore       (2,2) sandbar     (3,2) rocky shore
    'WWWWWWWWWW' + '..........' + '..........' + '.........R',
    'WLLL.WWWWW' + '.,.....T..' + '...,......' + '..R......R',
    'WLLL.WWWWW' + '..........' + '..........' + '.....R...R',
    'WLLL.WWWWW' + '..........' + 'wwwww.....' + '.R.......R',
    'WLEL.WWWWW' + '...www....' + 'WWWwwWWWWW' + '......R..R',
    'W....wwwww' + 'wwwwwwwwww' + 'WWWWwwWWWW' + 'WWW.....RR',
    'W.,..WWWWW' + 'WWWWwwwWWW' + 'WWWWwwwWWW' + 'WWWWWW..RR',
    'WWWWWWWWWW' + 'WWWWWWWWWW' + 'WWWWWWWWWW' + 'WWWWWWWWWW',
  ] },
  lh: { name: 'OLD LIGHTHOUSE', cols: 3, rows: 3, music: 'dungeon', dungeon: true, rows_: [
    // (0,0) treasure    (1,0) lamp room boss (2,0) snip room
    '##########' + '###f##f###' + '##########',
    '#O_O__O_O#' + '#________#' + '#________#',
    '#________#' + '#________#' + '#________#',
    '#_O____O_#' + '#________#' + '#________#',
    '#________#' + '#________#' + '#________#',
    '#O______O#' + '#________#' + '#________#',
    '#________#' + '#________#' + '#________#',
    '####__####' + '####__####' + '####__####',
    // (0,1) disc room   (1,1) stair hall   (2,1) switch room
    '####__####' + '####ZZ####' + '####GG####',
    '#________#' + '#O______O#' + '#________#',
    '#_O____O_#' + '#________#' + '#WWWyyWWW#',
    '#_________' + 'k________#' + '#WWWyyWQW#',
    '#_________' + 'k________#' + '#WWWyyWWW#',
    '#_O____O_#' + '#________#' + '#________#',
    '#________#' + '#O______O#' + '#________#',
    '##########' + '####__####' + '####__####',
    // (0,2) west hall   (1,2) entrance     (2,2) east room
    '##########' + '###f__f###' + '####GG####',
    '#__p_____#' + '#________#' + '#________#',
    '#_O_OO_O_#' + '#_O____O_#' + '#W______W#',
    '#_________' + '__________' + '_________#',
    '#_________' + '__________' + '_________#',
    '#_O_OO_O_#' + '#_O____O_#' + '#W______W#',
    '#________#' + '#________#' + '#________#',
    '##########' + '####__####' + '##########',
  ] },
};
const ROOMNAMES = {
  'lh:1,2': '1F ENTRANCE', 'lh:0,2': '1F WEST HALL', 'lh:2,2': '1F TORCH ROOM', 'lh:1,1': '2F STAIR HALL', 'lh:0,1': '2F STOREROOM',
  'lh:2,1': '2F CISTERN', 'lh:0,0': '3F KEEPER\'S ROOM', 'lh:2,0': '3F WATCH ROOM', 'lh:1,0': 'LAMP ROOM',
};

// Spawns per room. x,y in tiles. Enemies respawn each visit; items/chests use flags.
const SPAWNS = {
  'ow:0,0': [
    { t: 'item', item: 'shell', x: 3, y: 3, flag: 'hs_dunes' },
    { t: 'hopper', x: 7, y: 2 }, { t: 'hopper', x: 6, y: 5 },
    { t: 'sign', x: -1, y: -1 },
  ],
  'ow:1,0': [
    { t: 'npc', id: 'brooks_van', sprite: 'brooks', x: 7, y: 4, cond: s => s.flags.brooks },
    { t: 'npc', id: 'jar', sprite: 'jar', x: 3, y: 3, small: true },
  ],
  'ow:2,0': [
    { t: 'npc', id: 'baker', sprite: 'villager2', x: 2.5, y: 2, behind: true },
    { t: 'npc', id: 'shop', sprite: 'villager', x: 7.5, y: 2, behind: true },
    { t: 'npc', id: 'tourist', sprite: 'villager', x: 5, y: 6, wander: true },
  ],
  'ow:3,0': [
    { t: 'npc', id: 'lifeguard', sprite: 'villager', x: 7.5, y: 3 },
    { t: 'npc', id: 'arcade', sprite: 'villager2', x: 1.5, y: 4 },
    { t: 'npc', id: 'oldsalt', sprite: 'oldsalt', x: 3, y: 7 },
    { t: 'npc', id: 'hairy', sprite: 'villager2', x: 7, y: 6, wander: true },
  ],
  'ow:0,1': [
    { t: 'pincher', x: 3, y: 2 }, { t: 'pincher', x: 6, y: 5 }, { t: 'hopper', x: 4, y: 6 },
    { t: 'item', item: 'photo', photo: 0, x: 8, y: 1, flag: 'photo0' },
  ],
  'ow:1,1': [
    { t: 'ball', x: 6, y: 3 }, { t: 'hopper', x: 2, y: 5 }, { t: 'gull', x: 8, y: 1 },
  ],
  'ow:2,1': [
    { t: 'npc', id: 'brooks', sprite: 'brooks', x: 8, y: 4, cond: s => !s.flags.brooks },
    { t: 'deco', sprite: 'sandpile', x: 8, y: 3, cond: s => !s.flags.brooks },
    { t: 'hopper', x: 3, y: 2 }, { t: 'hopper', x: 5, y: 4 },
  ],
  'ow:3,1': [
    { t: 'npc', id: 'detector', sprite: 'oldsalt', x: 6, y: 5, wander: true },
    { t: 'tosser', x: 2, y: 3 }, { t: 'turret', x: 7, y: 1 }, { t: 'lookout', x: 4, y: 6 },
    { t: 'item', item: 'note', x: 8, y: 7, flag: 'nora1' },
  ],
  'ow:0,2': [],
  'ow:1,2': [
    { t: 'pincher', x: 6, y: 2 }, { t: 'snapper', x: 4, y: 6, low: true }, { t: 'snapper', x: 6, y: 6, low: true },
  ],
  'ow:2,2': [
    { t: 'ball', x: 4, y: 1 }, { t: 'snapper', x: 4, y: 5, low: true }, { t: 'gull', x: 1, y: 0 },
    { t: 'item', item: 'shell', x: 6, y: 6, flag: 'hs_sandbar' },
  ],
  'ow:3,2': [
    { t: 'pincher', x: 4, y: 2 }, { t: 'tosser', x: 6, y: 5 }, { t: 'pincher', x: 2, y: 4 },
    { t: 'item', item: 'photo', photo: 1, x: 7, y: 6, flag: 'photo1' },
    { t: 'item', item: 'whistle', x: 1, y: 1, flag: 'whistle' },
    { t: 'lookout', x: 5, y: 4 },
  ],
  // Lighthouse
  'lh:1,2': [{ t: 'pincher', x: 3, y: 3 }, { t: 'pincher', x: 6, y: 4 }],
  'lh:0,2': [
    { t: 'pincher', x: 2, y: 1 }, { t: 'tosser', x: 8, y: 6 }, { t: 'hopper', x: 5, y: 4 },
    { t: 'block', x: 6, y: 5, cond: s => !s.flags.lh_plate },
    { t: 'block', x: 3, y: 1, cond: s => s.flags.lh_plate, fixed: true },
    { t: 'chest', x: 4.5, y: 3.5, item: 'key', flag: 'lh_c_key', cond: 'plate' },
  ],
  'lh:2,2': [
    { t: 'torch', id: 0, x: 4.5, y: 2.5 }, { t: 'torch', id: 1, x: 6, y: 4 }, { t: 'torch', id: 2, x: 4.5, y: 5.5 }, { t: 'torch', id: 3, x: 3, y: 4 },
    { t: 'ball', x: 6, y: 5 }, { t: 'hopper', x: 3, y: 1 },
    { t: 'chest', x: 8, y: 6, item: 'dollars20', flag: 'lh_c_money' },
  ],
  'lh:1,1': [{ t: 'hopper', x: 3, y: 3 }, { t: 'hopper', x: 6, y: 3 }, { t: 'hopper', x: 4, y: 5 }, { t: 'ball', x: 5, y: 2 }],
  'lh:0,1': [
    { t: 'tosser', x: 2, y: 1 }, { t: 'tosser', x: 7, y: 6 }, { t: 'pincher', x: 4, y: 5 },
    { t: 'chest', x: 4.5, y: 3.5, item: 'disc', flag: 'lh_c_disc' },
  ],
  'lh:2,1': [{ t: 'tosser', x: 2, y: 6 }],
  'lh:0,0': [
    { t: 'pincher', x: 4, y: 2 }, { t: 'pincher', x: 5, y: 4 }, { t: 'turret', x: 4.5, y: 1 },
    { t: 'chest', x: 1, y: 2, item: 'shell', flag: 'lh_c_shell' },
    { t: 'item', item: 'photo', photo: 2, x: 8, y: 6, flag: 'photo2' },
  ],
  'lh:2,0': [
    { t: 'snip', x: 4.5, y: 2, cond: s => !s.flags.snip1 },
    { t: 'chest', x: 4.5, y: 3, item: 'bigkey', flag: 'lh_c_bigkey', cond: s => s.flags.snip1 },
  ],
  'lh:1,0': [{ t: 'brute', x: 4, y: 2, cond: s => !s.flags.brute }],
};

const PHOTOS = [
  ['PHOTO: "THE CRAB LEG"', 'Jonathan, beaming, holding a giant crab leg. Somewhere, a crab is taking notes.'],
  ['PHOTO: "SELFIE #4,812"', 'Chris\'s arm stretched out, capturing everyone mid-blink. His sunburn is already glowing.'],
  ['PHOTO: "IS IT ORGANIC?"', 'Olivia inspecting a hot dog label at the snack shack, tongue out, rock-on hand raised.'],
];

const SIGNS = {
  'ow:1,0:2,4': ['VAN CAMP. Rest at the van to heal and save. Please don\'t feed the gulls. Or Jonathan.'],
  'ow:2,0:2,6': ['THE BOARDWALK\nSnack Shack (bake here!)\nShell Shop (sand dollars)'],
};

// Dialogue. Functions get (state) and return pages. Pages "NAME: text".
const TALK = {
  jar: s => {
    const pages = ['It\'s Olivia\'s sourdough starter, in a jar. It looks... hungry.'];
    if (s.starterFed) return ['The starter burbles happily. Olivia would be so proud.'];
    return pages;
  },
  brooks_van: s => s.hero === 'molly'
    ? ['BROOKS: Mom! I\'m digging for treasure. Want to see?']
    : ['BROOKS: Dad! I\'m digging a hole to the other side of the world. Almost there.'],
  baker: s => s.flags.bakerMet
    ? ['GWEN: Oven\'s warm! Want to bake something, hon?']
    : ['GWEN: Well if it isn\'t Molly and Jonathan! The oven\'s all yours, sugar.',
       'GWEN: Cookies need FLOUR. Muffins need FLOUR and BERRIES. The Shell Shop sells both.',
       'GWEN: Folks keep talking about a LEGENDARY chicken pot pie. Never tasted it myself...',
       s.hero === 'molly' ? 'MOLLY: ...No idea what you\'re talking about.' : 'JONATHAN: I\'ve tasted it. I am legally not allowed to discuss it.'],
  shop: s => ['SHELLY: Welcome to the Shell Shop! What can I get ya?'],
  tourist: s => s.hero === 'molly'
    ? ['TOURIST: A giant crab in a crown just marched past with two people under its claw!', 'TOURIST: One of them was taking a selfie. He seemed fine?']
    : ['TOURIST: Sir, that crab was SHOUTING about you. Something about his cousin Gary?', 'JONATHAN: Gary was delicious. I regret nothing.'],
  lifeguard: s => {
    if (s.items.whistle && !s.items.sunscreen) return ['LOU: My WHISTLE! Where\'d you find it? The rocky shore? Those crabs, I swear.',
      'LOU: Here, take this. SPF 100 SUNSCREEN. Industrial strength. I don\'t need it, I\'m a professional.'];
    if (!s.flags.clapper) return ['LOU: Tide\'s way up. The sandbar out to the Old Lighthouse only shows at LOW TIDE.',
      'LOU: We ring the TIDE BELL to call the tide out... but somebody swiped the clapper!',
      'LOU: Saw a little blond kid with something shiny run UNDER THE BOARDWALK. South of the Snack Shack.'];
    if (!s.lowTide) return ['LOU: Got the clapper? Ring the TIDE BELL by the pier! Then the sandbar to the lighthouse opens up, far west along the shore.'];
    return ['LOU: Low tide! The sandbar\'s out. Lighthouse is due west along the shore. Watch for snappers in the tide pools!'];
  },
  arcade_after: s => ['KID: The SHELL TOSS machine still works! It\'s 5 sand dollars a game. Score 150 and you win the big prize!'],
  arcade: s => ['KID: The arcade\'s broken. Crab soldiers stole all the tokens!', s.hero === 'jon' ? 'JONATHAN: I could fix it with a paperclip and twenty minutes. Later. Crab first.' : 'MOLLY: We\'ll get them back, sweetie.'],
  oldsalt: s => s.flags.brute
    ? ['OLD SALT: You beat the Bucket Brute! Snapsworth\'ll be steamed. Heh. Steamed.']
    : ['OLD SALT: That was LORD SNAPSWORTH. King of the crabs, and vain as a peacock.',
       'OLD SALT: Collects shiny things, he does. Sunglasses, watches, bottle caps... and people, now.',
       'OLD SALT: He scuttled toward the OLD LIGHTHOUSE. Don\'t go near there without a good sword.'],
  hairy: s => s.hero === 'jon'
    ? ['BEACHGOER: Sir! There\'s a small animal peeking out of your shirt collar!', 'JONATHAN: That\'s just me.', 'BEACHGOER: ...Oh.']
    : ['BEACHGOER: Is your husband okay? I think a small animal was living in his shirt.', 'MOLLY: That\'s just Jonathan.'],
  detector: s => ['BEEP: Beep... beep... that\'s me, not the detector. The detector broke in 1998.',
    'BEEP: Word on the sand: Snapsworth\'s sergeant, SNIP, guards the top of the lighthouse.',
    'BEEP: Inside, look for a FLYING DISC. Throw it with B to hit switches you can\'t reach.'],
  brooks: s => [s.hero === 'molly' ? 'BROOKS: Hi Mom! I made a sand pile. It\'s the biggest one.' : 'BROOKS: Hi Dad! Is the crab gone? I made it a sand pile.',
    'BROOKS: I found a shiny digging tool! It goes DING when you hit stuff.',
    s.hero === 'molly' ? 'MOLLY: That\'s the bell clapper, buddy. Can Mommy borrow it?' : 'JONATHAN: That\'s the tide bell clapper. Excellent find. Terrible shovel.',
    'BROOKS: OK! I\'m gonna go dig by the van.'],
};

const OPENING = [
  'A perfect day at SUNNY SHORE...',
];
const CONTROLS_HELP = [
  'ARROWS/WASD: move\nZ or SPACE: sword / talk\nX: use item\nENTER: menu\nSHIFT: swap heroes',
];

// The "which way is clockwise" argument. Shown when the torches are lit in the wrong order.
const CLOCKWISE_FIGHTS = [
  ['MOLLY: That was COUNTER-clockwise.', 'JONATHAN: From where I\'m standing. You\'re looking at it from the bag.'],
  ['JONATHAN: Clockwise is to the right. Righty-tighty.', 'MOLLY: That\'s screws, Jonathan. Screws.'],
  ['MOLLY: Picture a clock. Now go the way it goes.', 'JONATHAN: Analog or digital? Because digital clocks don\'t go ANY way.'],
  ['JONATHAN: Technically, a clock viewed from behind runs counterclockwise.', 'MOLLY: We are not behind the clock.', 'JONATHAN: We could be.'],
  ['MOLLY: Top, then the side the sun sets on... no wait.', 'JONATHAN: The sun sets in the WEST, Molly. That\'s left.', 'MOLLY: On a map! This isn\'t a map!'],
];
