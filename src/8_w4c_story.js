// ===== WORLD 4: GULLSPIRE — story: NPCs, side quests, shop, cutscenes, travel, kite game =====
(function () {
  const isW4 = W4.isW4, fc = W4.fc, note = W4.note, col = W4.col;
  const hero = () => STATE.hero === 'molly' ? 'MOLLY' : 'JONATHAN';
  const other = () => STATE.hero === 'molly' ? 'JONATHAN' : 'MOLLY';
  const mj = (m, j) => STATE.hero === 'molly' ? m : j;
  const rot = (n, ...c) => c[n % c.length];
  const gullish = () => !!STATE.flags.w4_feather;
  const SQUAWKS = ['SKRAAAW! KEK KEK KEK!', 'HYAAAH! KEKEKEK!', 'SKRAW? SKRAW SKRAW!', 'KYOW! KYOW! KEK!'];
  const squawk = (who, n) => [who + ': ' + SQUAWKS[n % SQUAWKS.length], '(You can\'t understand gull. Yet.)'];
  const shells = () => { STATE.flags.w4_shells = (STATE.flags.w4_shells || 0) + 1; };

  // ---------- world registration ----------
  WORLDS[3] = { n: 4, name: 'GULLSPIRE', ow: 'gs', maps: ['gs', 'gsx'], van: ['gs', 1, 2, 88, 70], done: 'w4done', arrive: () => W4.arrive() };
  WARP_TILES['ξ'] = () => {
    if (!STATE.flags.w4_towerIntro) { STATE.flags.w4_towerIntro = true; G.afterFade = () => say(['GULLSPIRE TOWER', mj('MOLLY: It\'s a tower made of nests. And napkins. Mostly napkins.', 'JONATHAN: Structurally, this is a bird\'s nest on top of a bird\'s nest. Load-bearing napkins.')]); }
    enterDungeon('gsx');
  };

  // ---------- dialogue ----------
  const T = W4.TALK = {};
  const AFTER = W4.AFTER = {};
  T.w4puff = (s, n) => {
    if (!s.flags.w4_puff) return ['PUFF: Well, butter my biscuits! Visitors! In a VAN! On a CLOUD!',
      'PUFF: Captain Puff, balloonist. Thirty years in the sky. Never once landed on purpose.',
      'PUFF: Those blasted gulls popped my balloon. Ever since a crab king promised them a LIFETIME SUPPLY OF FRIES, the whole flock\'s gone rotten.',
      'PUFF: They work for AIR MARSHAL GRIZZLEBEAK now. He rules from GULLSPIRE, the big tower to the northeast.',
      'PUFF: Saw his gulls fly two people up there this morning. A red fella taking selfies and a lady asking if the clouds were organic.',
      mj('MOLLY: That\'s them! How do we get in?', 'JONATHAN: That\'s them. What\'s the entry protocol?'),
      'PUFF: A WALL OF WIND guards the door. Only the GULL PRINCE can call it off. Some kid in a yellow shirt. The gulls crowned him!',
      'PUFF: He\'s at the ROYAL NEST. Head EAST through the meadow, then NORTH through the WINDY PASS. Mind the gusts!'];
    if (s.flags.w4_boss) return rot(n, ['PUFF: You beat Grizzlebeak?! Ha! I\'ll get my balloon patched by spring. Spring of 2031.'], ['PUFF: Safe travels, you two. Keep your umbrella handy.']);
    if (s.items.umbrella) return rot(n, ['PUFF: That UMBRELLA! Hold B to open it. You can float right over the gaps, and ride an UPDRAFT straight up!',
      'PUFF: There\'s an updraft out on the WEST CLOUD FIELD. Old Professor Nimbus has a weather station up top.'],
      ['PUFF: I once rode a thermal from here to the moon. Well. Toward the moon. Generally moonward.']);
    return rot(n, ['PUFF: In the Windy Pass, the gusts blow WEST. Hide against the cloud walls when you see the wind coming!'],
      ['PUFF: My balloon was named THE PUFFINGTON. Three hundred yards of hand-stitched silk. Now it\'s a picnic blanket.'],
      ['PUFF: If you see a gull with a monocle, that\'s GOLDBEAK. Runs the shop at Nestville Market. Charges a fortune, but he\'s honest. Mostly.']);
  };
  AFTER.w4puff = () => { STATE.flags.w4_puff = true; };
  T.w4calvin = (s, n) => {
    if (!s.flags.w4_calvin) return [
      s.hero === 'molly' ? 'CALVIN: MISS MOLLY!! Look! I\'m a PRINCE!' : 'CALVIN: MR. JONATHAN!! Look! I\'m a PRINCE!',
      'CALVIN: I shared my french fries with ONE seagull, and then a hundred more came, and then they gave me a CROWN.',
      mj('MOLLY: Calvin! Oh, sweetie, are you okay? Where are your mom and dad?', 'JONATHAN: Calvin. Excellent. Status report: where are your parents?'),
      'CALVIN: The giant bird with the hat took them to the TOP of the tower! Dad was SO happy. He kept yelling "LIFER! LIFER!"',
      'CALVIN: Mom asked the bird if the nest was organic. The bird said it was mostly napkins. Mom got really quiet.',
      'CALVIN: The gulls only work for that crab because he promised them FRIES FOREVER. But he never paid them. Not even one fry.',
      'CALVIN: If I throw a ROYAL FEAST, the gulls will listen to me and I can make them stop the wind at the tower door!',
      'CALVIN: But gulls are fancy now. They only eat stuff that\'s BAKED.',
      mj('MOLLY: Baking? Calvin, honey, you came to the right mom.', 'JONATHAN: Molly bakes. I eat. It\'s a very efficient system.')];
    if (!s.flags.w4_feast) return s.baked.length ? ['CALVIN: Is that BAKED STUFF? It smells amazing! Want to serve the ROYAL FEAST?']
      : ['CALVIN: The oven is at NESTVILLE MARKET, west of here. My guards will let you through now. Tell them the Prince sent you!',
        'CALVIN: Bring back anything BAKED. Cookies. Muffins. Gulls aren\'t picky. They ate a flip-flop once.'];
    return rot(n,
      ['CALVIN: The wind at the tower is gone! Go get Mom and Dad! I\'ll stay here and do prince stuff.', 'CALVIN: Want to play KITE FLYER first? It\'s 5 sand dollars. Get 20 rings for a SUPER prize!'],
      ['CALVIN: Do you think Nora is with Mom and Dad? She was hiding in the crab\'s shiny pile last time.', 'CALVIN: She\'s really good at hiding. She hid from me for a whole Tuesday once.', 'CALVIN: Want to fly kites?'],
      ['CALVIN: Is Brooks okay? Tell him he can be a prince too. A smaller prince.', 'CALVIN: Kites?']);
  };
  AFTER.w4calvin = () => {
    const s = STATE;
    if (!s.flags.w4_calvin) {
      s.flags.w4_calvin = true; s.flags.w4_feather = true;
      G.holdItem = { spr: 'i_feather', t: 50 }; AUDIO.sfx('fanfare');
      return say(['CALVIN: Oh! Wear this ROYAL FEATHER. Then you can understand gull. Mostly. They talk about food a lot.',
        'You got the ROYAL FEATHER! You can now understand what the gulls are saying.',
        'CALVIN: The oven is at NESTVILLE MARKET, west of here. My guards will let you through now!']);
    }
    if (!s.flags.w4_feast) { if (s.baked.length) feastMenu(); return; }
    kiteOffer();
  };
  T.w4calvin_van = (s, n) => rot(n,
    ['CALVIN: The gulls said they\'ll carry us to Crab\'s Jetty! In the VAN! Through the SKY!', 'CALVIN: This is the best day of my whole life. Except Mom and Dad being kidnapped. That part\'s bad.', 'CALVIN: Want to fly kites while we wait?'],
    ['CALVIN: Jackson says the van can\'t fly. Sam says it can if you believe. Brooks is eating a cloud.', 'CALVIN: Kites?']);
  AFTER.w4calvin_van = () => kiteOffer();
  function kiteOffer() {
    choose('FLY KITES? (5$)', ['FLY!', 'NOT NOW'], i => {
      if (i) return;
      if (STATE.dollars < 5) return say(['CALVIN: You need 5 sand dollars. Bop some sky crabs!']);
      STATE.dollars -= 5; W4.startKite();
    });
  }
  function feastMenu() {
    const b = STATE.baked[0];
    choose('SERVE ' + b.toUpperCase() + ' TO THE COURT?', ['SERVE IT', 'NOT YET'], i => {
      if (i) return;
      STATE.baked.shift(); STATE.flags.w4_feast = true; AUDIO.sfx('fanfare'); G.holdItem = { spr: 'i_' + b, t: 60 };
      say(['The gull court goes absolutely silent as you set down one (1) ' + b.toUpperCase() + '.',
        'COURTIER: ...is it... is it WARM?',
        'Forty gulls eat one ' + b + ' in under a second. Somebody cries. Somebody proposes marriage.',
        'CALVIN: BY ROYAL DECREE! The wind at the tower door shall STOP! And everybody has to be nice to Miss Molly and Mr. Jonathan!',
        'GULLS: SKRAAAAAW!! (That means "yes, Your Highness.")',
        mj('MOLLY: One cookie. That\'s all it took.', 'JONATHAN: One baked good. Incredible return on investment.')], () => later(20, cutaway1));
    });
  }
  T.w4court = (s, n) => !gullish() ? squawk('COURTIER', n) : s.flags.w4_feast
    ? rot(n, ['COURTIER: That pastry. I have seen the face of heaven, and it was golden brown.'], ['COURTIER: Long live Prince Calvin! Long live the oven lady!'])
    : rot(n, ['COURTIER: The Prince is wise. The Prince is generous. The Prince is... seven, I think?'], ['COURTIER: We were promised fries. We were promised FRIES. Do you know how long we\'ve waited?']);
  T.w4court2 = (s, n) => !gullish() ? squawk('COURTIER', n + 1) : rot(n,
    ['COURTIER: Grizzlebeak used to work security at a mall food court. He was fired for eating the food court.'],
    ['COURTIER: The Prince taught us a game called "Rock Paper Scissors." We only know Rock. We are very good at Rock.']);
  T.w4guard = (s, n) => ['GUARD GULL: SKRAAW! (It crosses its wings. Nobody gets past without the Prince\'s permission.)'];
  T.w4shop = (s, n) => !gullish() ? ['GOLDBEAK: SKRAW! (It taps a sign full of prices. Money talks, apparently, in every language.)']
    : rot(n, ['GOLDBEAK: Welcome to THE NEST EGG! Everything\'s shiny, nothing\'s refundable.'],
      ['GOLDBEAK: This monocle? Found it in a fountain. Can\'t see a thing through it. Very distinguished, though.'],
      ['GOLDBEAK: That crab still owes me for forty pounds of ketchup packets. FORTY POUNDS.']);
  AFTER.w4shop = () => shopMenu4();
  function shopMenu4() {
    const s = STATE, opts = [['FLOUR 5$', 5, 'flour'], ['BERRIES 5$', 5, 'berries']];
    if (!s.flags.w4_shopshell) opts.push(['HEART SHELL 80$', 80, 'shell']);
    if (!s.flags.w4_cond) opts.push(['CHEST HAIR CONDITIONER 25$', 25, 'cond']);
    opts.push(['BYE', 0, null]);
    choose('SAND DOLLARS: ' + s.dollars, opts.map(o => o[0]), i => {
      const o = opts[i]; if (!o[2]) return say([gullish() ? 'GOLDBEAK: Fly safe! Or don\'t. No refunds either way.' : 'GOLDBEAK: SKRAW.']);
      if (s.dollars < o[1]) return say([gullish() ? 'GOLDBEAK: Ahem. Your sand dollars are... insufficient. Sky crabs drop them, I hear.' : 'GOLDBEAK: SKRAW! (It shakes its head at your coin purse.)']);
      if ((o[2] === 'flour' && s.flour >= 9) || (o[2] === 'berries' && s.berries >= 9)) return say(['You can\'t carry any more of that.']);
      s.dollars -= o[1]; AUDIO.sfx('coin');
      if (o[2] === 'shell') { s.flags.w4_shopshell = true; shells(); getItem('shell'); }
      else if (o[2] === 'cond') {
        s.flags.w4_cond = true; G.holdItem = { spr: 'i_conditioner', t: 50 }; AUDIO.sfx('fanfare');
        say(['You bought CHEST HAIR CONDITIONER! "For Him. Silky. Manageable. Coconut-scented."',
          mj('MOLLY: I\'m not saying anything. I\'m just buying it.', 'JONATHAN: I don\'t NEED it. But I\'d be lying if I said the coconut wasn\'t compelling.'),
          'Jonathan\'s chest hair is now noticeably shinier. It does nothing else.']);
      } else { s[o[2]]++; say(['GOLDBEAK: A pleasure. Anything else?'], shopMenu4); }
    });
  }
  T.w4baker = (s, n) => !gullish() ? ['BISCOTTI: SKRAW! (The gull in the chef\'s hat gestures at the oven, then at you, then makes a little chef\'s kiss.)']
    : rot(n, ['BISCOTTI: Darling! The oven is hot, the clouds are fluffy, and I have NO thumbs. Please. Bake something.'],
      ['BISCOTTI: I trained in Paris. Well. Above Paris. I ate a lot of dropped croissants.'],
      ['BISCOTTI: The secret to a good crust is cold butter and a warm heart. And not being a bird. Mostly not being a bird.']);
  AFTER.w4baker = () => bakeMenu();
  T.w4fortune = (s, n) => !gullish() ? ['MADAME PLUMAGE: KYOOOW... (The gull waves a wing mysteriously over a snow globe.)']
    : ['MADAME PLUMAGE: Mmmmm. I see... your future. It is cloudy. We\'re in the sky, darling. It\'s always cloudy.', 'MADAME PLUMAGE: For 5 sand dollars, I shall tell you something TRUE.'];
  AFTER.w4fortune = () => {
    if (!gullish()) return;
    choose('PAY 5$ FOR A FORTUNE?', ['PAY', 'NO THANKS'], i => {
      if (i) return;
      if (STATE.dollars < 5) return say(['MADAME PLUMAGE: The spirits require 5 sand dollars. The spirits are very specific.']);
      STATE.dollars -= 5; AUDIO.sfx('secret'); say(['MADAME PLUMAGE: The mists part...', fortune()]);
    });
  };
  function fortune() {
    const s = STATE, f = s.flags;
    if (!f.w4_feast) return 'I see... a COOKIE. Bake it at Biscotti\'s oven, next door, and bring it to the Prince.';
    if (f.w4_cut1 && !s.items.w4bino) return 'I see... BINOCULARS, lying in the THUNDERHEAD, east of the Windy Pass.';
    if (s.items.w4bino && (s.w4birds || []).length < 6) { const miss = W4.BIRDS.find(b => !(s.w4birds || []).includes(b.id)); return 'I see... a bird. The ' + miss.name + '. ' + birdHint(miss.id); }
    if (!f.w4_nest) return 'I see... a lonely couple in the CLOUD MEADOW. They seek a warm, fluffy home. Very fluffy. Bring the man.';
    if (!f.w4_nimbus) return s.items.umbrella ? 'I see... an UPDRAFT on the WEST CLOUD FIELD, and a professor who needs an engineer.' : 'I see... an umbrella, deep inside Gullspire Tower. Find it, and the sky opens up.';
    if (!f.w4_shopshell) return 'I see... a HEART SHELL in Goldbeak\'s shop. 80 sand dollars. The spirits say: worth it.';
    if (!f.w4_kiteshell) return 'I see... a KITE. Twenty rings. The Prince has a prize for whoever does it.';
    return 'I see... you have done EVERYTHING. Go outside. Touch cloud.';
  }
  function birdHint(id) {
    return { puffin: 'It sits in the CLOUD MEADOW, east of camp.', tern: 'It waits by Captain Puff\'s BALLOON DOCK.', lark: 'It poses on the RAINBOW BRIDGE.',
      warbler: 'It reads in the corner of NESTVILLE MARKET.', grouse: 'It hides on a cloud island at SUNSET LEDGE. You\'ll need to float.', finch: 'It lives beside the WEATHER STATION, high above the west cloud field.' }[id];
  }
  T.w4gossip = (s, n) => !gullish() ? squawk('GULL', n + 2) : rot(n,
    ['GULLBERT: Did you hear? Snapsworth flew in here all panicky, yelling that the gulls OWE him a favor. For WHAT? The fries never came!'],
    ['GULLBERT: Snapsworth goes on and on about his cousin GARY. Gary this. Gary that. "Avenge Gary."',
      'GULLBERT: Funny thing. I flew over CRAB\'S JETTY last week. Saw a crab sunbathing with only NINE legs. Little name tag. Said GARY.',
      mj('MOLLY: ...Jonathan?', 'JONATHAN: ...Huh.'),
      mj('JONATHAN (from the bag): Crabs can regrow legs, you know. Biologically.', 'JONATHAN: Crabs can regrow legs, you know. Biologically.')],
    ['GULLBERT: Grizzlebeak used to be a nice bird. Then he got a HAT. Never give a gull a hat.'],
    ['GULLBERT: I once stole an entire birthday cake. Candles still lit. Best day of my life. Worst day of the birthday kid\'s.']);
  T.w4herb = (s, n) => {
    if (!gullish()) return squawk('HERB', n);
    if (s.flags.w4_nest) return s.flags.w4_cond ? ['HERB: Doris says it smells like COCONUT up there now. Five stars. Would nest again.'] : ['HERB: Doris says the view from up there is incredible. Also very warm. Also a little sweaty.'];
    return ['HERB: Me and Doris have been looking for a new nest for MONTHS. Something warm. Something fluffy. Something with... character.'];
  };
  T.w4doris = (s, n) => {
    if (!gullish()) return squawk('DORIS', n + 1);
    if (s.hero === 'molly') return ['DORIS: Excuse me, dear. Is it true your husband is... how do I put this... very FLUFFY? Up front?', 'MOLLY: He\'s in the bag. Hold on. (Press SELECT to swap.)'];
    return ['DORIS: Oh. Oh my. Herb. HERB. Look at that CHEST.', 'HERB: That\'s not a chest, Doris. That\'s a LUXURY CONDO.', 'DORIS: Sir, would you rent us a little space? Just the left side? We\'re very quiet.'];
  };
  AFTER.w4doris = () => {
    if (!gullish() || STATE.flags.w4_nest || STATE.hero !== 'jon') return;
    choose('LET THEM NEST?', ['WELCOME ABOARD', 'ABSOLUTELY NOT'], i => {
      if (i) return say(['DORIS: Understood. We\'ll keep looking. Sigh. It was so fluffy.']);
      STATE.flags.w4_nest = true; STATE.dollars = Math.min(999, STATE.dollars + 20); AUDIO.sfx('coin');
      say(['Herb and Doris move into Jonathan\'s chest hair. They pay the first month\'s rent: 20 SAND DOLLARS.', 'JONATHAN: I am a landlord now. This is a big day for me.', 'MOLLY (from the bag): I am never hugging you again.', 'MOLLY (from the bag): ...Okay, I\'ll hug you again. But not today.']);
    });
  };
  T.w4nimbus = (s, n) => {
    if (s.flags.w4_nimbus) return rot(n, ['NIMBUS: Clear skies! The Thunderhead is just a regular head now. A fluffy one.'], ['NIMBUS: If you ever need a weather forecast: up. It\'s always up here.']);
    return ['NIMBUS: Visitors! Watch the wires. Watch the other wires. Don\'t watch THAT wire, it\'s shy.',
      'NIMBUS: Professor Nimbus, meteorologist. My WEATHER MACHINE is broken, and now the Thunderhead won\'t stop thundering!',
      s.hero === 'jon' ? 'JONATHAN: Mind if I take a look? I\'m an engineer.' : 'MOLLY: My husband\'s an engineer. He fixes everything. Mostly with paperclips. (Press SELECT to swap.)'];
  };
  AFTER.w4nimbus = () => {
    if (STATE.flags.w4_nimbus || STATE.hero !== 'jon') return;
    choose('WHICH WIRE?', ['THE RED ONE', 'THE BLUE ONE', 'WHICHEVER MOLLY SAYS'], a => {
      say([['JONATHAN: Red. Always red. ...Okay, it sparked, but in a good way.', 'JONATHAN: Blue. Statistically, it\'s blue. ...Yep. Blue.', 'MOLLY (from the bag): The green one.', 'JONATHAN: There is no green one.', 'MOLLY (from the bag): Then you\'re done.'][a]].flat(), () =>
        choose('NOW WHAT?', ['TIGHTEN THE BOLT', 'HIT IT, GENTLY', 'BLOW ON IT'], b => {
          say([['JONATHAN: Righty-tighty. Which is clockwise. Which Molly will dispute.', 'JONATHAN: The ancient engineering technique of "the bonk."', 'JONATHAN: Works on video game cartridges. Works on weather machines. Science.'][b]], () => {
            STATE.flags.w4_nimbus = true; AUDIO.sfx('secret'); G.flash = 20; G.shake = 10;
            say(['The weather machine whirs, beeps, and prints out a tiny paper rainbow.', 'NIMBUS: You did it! The storms over the Thunderhead will clear right up!', 'NIMBUS: Here. I found this in a cloud. I don\'t know what it is, but it\'s heart-shaped and it hums.'], () => { shells(); getItem('shell'); });
          });
        }));
    });
  };
  T.w4maestro = () => STATE.flags.w4_chimes ? ['STATUE: Magnifico. I have nothing more to teach you.'] : ['A stone gull statue with a tiny conductor\'s baton.', 'STATUE: Listen... then PLAY IT BACK. Hit the chimes with your sword.'];
  AFTER.w4maestro = () => { if (!STATE.flags.w4_chimes) W4.playSong(); };
  // birds
  W4.BIRDS.forEach(b => {
    T['w4bird_' + b.id] = s => {
      if (!s.items.w4bino) return ['A strange little bird. If only you had binoculars, you could get a better look...'];
      const log = s.w4birds = s.w4birds || [];
      if (log.includes(b.id)) return [b.name + ' (already in the BIRD LOG).', b.note];
      return ['You look through Chris\'s binoculars...', 'IT\'S A ' + b.name + '!', b.note];
    };
    AFTER['w4bird_' + b.id] = () => {
      const s = STATE; if (!s.items.w4bino) return;
      const log = s.w4birds = s.w4birds || [];
      if (log.includes(b.id)) return;
      log.push(b.id); AUDIO.sfx('pickup'); toast('BIRD LOG: ' + log.length + '/6');
      if (log.length === 6) later(30, () => say(['THE BIRD LOG IS COMPLETE! Six rare birds of Gullspire!',
        mj('MOLLY: Chris is going to lose his mind. Like, actually. We should film it.', 'JONATHAN: Chris is going to cry. I\'m going to take a selfie of him crying. Full circle.'),
        'Tucked in the back of the log is something Chris was saving...'], () => { shells(); getItem('shell'); }));
    };
  });
  // generic interact hook for our NPCs
  const _doInteract = doInteract;
  doInteract = function (e) {
    if (e.kind === 'npc' && T[e.id]) {
      STATE.talks = STATE.talks || {}; const n = STATE.talks[e.id] || 0; STATE.talks[e.id] = n + 1;
      if (!e.behind && !e.small) { const p = G.player, dx = p.x - e.x, dy = p.y - e.y; e.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up'); }
      say(T[e.id](STATE, n), () => { if (AFTER[e.id]) AFTER[e.id](); });
      return true;
    }
    return _doInteract(e);
  };
  // Brooks digs in the clouds at camp (all three boys ride in the van now)
  SPAWNS['gs:1,2'].push({ t: 'npc', id: 'w4brooks', sprite: 'brooks', x: 1.5, y: 5 });
  T.w4brooks = (s, n) => rot(n,
    [s.hero === 'molly' ? 'BROOKS: Mom! I\'m digging a hole in the cloud! Where does it go?' : 'BROOKS: Dad! I\'m digging a hole in the cloud! Where does it go?', mj('MOLLY: Down, sweetie. Very, very far down. Please stop digging.', 'JONATHAN: About ten thousand feet straight down. Please stop digging.')],
    ['BROOKS: Jackson says I can\'t eat the clouds. Sam says they taste like cotton candy. Sam was wrong.'],
    ['BROOKS: Sam and Jackson are in the van playing I Spy. Jackson keeps spying "cloud." It\'s always cloud.'],
    ['BROOKS: When I grow up I\'m gonna be a seagull.']);

  // ---------- items ----------
  const GI = {
    umbrella: () => { STATE.items.umbrella = true; STATE.bItem = 'umbrella';
      say(['You got the BEACH UMBRELLA!', 'HOLD B to open it. Float over gaps, ride UPDRAFTS, and block things that fall from the sky!',
        'Switch B items from the MENU.', mj('MOLLY: Finally. Shade.', 'JONATHAN: It\'s a parachute with a cupholder. I respect it.')]); },
    w4bino: () => { STATE.items.w4bino = true;
      say(['You found CHRIS\'S BINOCULARS!', 'A little notebook is rubber-banded to them: "CHRIS\'S BIRD LOG. GULLSPIRE: 0/6 SPOTTED."',
        mj('MOLLY: Let\'s fill it in for him. Talk to any weird birds we see!', 'JONATHAN: Six rare birds. We will complete this log. For Chris. For science.')]); },
    w4bigkey: () => { STATE.bigKeys = STATE.bigKeys || {}; STATE.bigKeys.gsx = true; say(['You got the BIG KEY! It opens the big door at the top of THE DROP.']); },
    w4note: () => { STATE.notes = (STATE.notes || 0) + 1;
      say(['A NOTE, tied to a feather:\n"WE\'RE IN A GIANT BIRD NEST. DAD SAYS IT\'S THE BEST DAY OF HIS LIFE. MOM SAYS IT SMELLS LIKE NAPKINS.',
        'I\'M STILL HIDING IN THE CRAB\'S SHINY PILE. THEY SAY WE\'RE GOING TO A JETTY SHAPED LIKE A CLAW. -NORA"',
        mj('MOLLY: Nora. Brave, sneaky girl. Hang on, sweetheart.', 'JONATHAN: She\'s smuggling intelligence out by seagull. That kid is going places.')]); },
    dollars50: () => { STATE.dollars = Math.min(999, STATE.dollars + 50); say(['You found 50 SAND DOLLARS! The gulls\' secret stash. Mostly bottle caps, but also money.']); },
    dollars30: () => { STATE.dollars = Math.min(999, STATE.dollars + 30); say(['You found 30 SAND DOLLARS!']); },
    w4book: () => gotBook4(),
  };
  const _getItem = getItem;
  getItem = function (item, src) {
    if (GI[item]) { if (src && src.flag) STATE.flags[src.flag] = true; G.holdItem = { spr: ITEM_SPR[item] || 'i_shell', t: 50 }; AUDIO.sfx('fanfare'); GI[item](src); return; }
    return _getItem(item, src);
  };

  // ---------- room events ----------
  const once = (flag, fn) => { if (!STATE.flags[flag]) { STATE.flags[flag] = true; later(15, fn); } };
  ROOM_EVENTS['gs:2,1'] = () => { playRoomMusic(); once('w4_passIntro', () => say(['THE WINDY PASS', mj('MOLLY: Watch the wind. When the streaks start, get against a cloud wall on the WEST side.', 'JONATHAN: Gusts blow west. Shelter on the west side or we\'re going for a very long walk down.')])); };
  ROOM_EVENTS['gs:3,0'] = () => { playRoomMusic(); if (!STATE.flags.w4_feast) once('w4_wallIntro', () => say(['A howling WALL OF WIND blocks the tower door!', mj('MOLLY: We can\'t get through that. Captain Puff said only the GULL PRINCE can call it off.', 'JONATHAN: Wind speed: rude. We need the Gull Prince.')])); };
  ROOM_EVENTS['gsx:0,2'] = () => { playRoomMusic(); once('w4_gustIntro', () => say([mj('MOLLY: The wind\'s blowing toward the gaps. Hide behind the posts when it gusts!', 'JONATHAN: Southward gusts. Those posts are wind shadows. Use them.')])); };
  ROOM_EVENTS['gsx:2,2'] = () => { playRoomMusic(); if (!STATE.flags.w4_vanes) once('w4_vaneIntro', () => say(['A plaque on the floor:\n"POINT ALL FOUR WINDS TO THE HEART OF THE ROOM."', 'The vanes are chained together. Hitting one turns it AND the next vane clockwise.'])); };
  ROOM_EVENTS['gsx:0,1'] = () => { playRoomMusic(); if (!STATE.flags.w4_chimes) once('w4_chimeIntro', () => say(['Four wind chimes hang from the rafters. A statue of a gull conductor stands below.', 'Talk to the statue to hear its song.'])); };
  ROOM_EVENTS['gsx:1,1'] = () => { playRoomMusic(); if (!STATE.items.umbrella) once('w4_dropIntro', () => say(['THE DROP. A huge hole through the middle of the tower.', mj('MOLLY: We can\'t jump that. We need some way to float.', 'JONATHAN: Gap width: unjumpable. We need lift. Or a very long plank.')])); };
  ROOM_EVENTS['gsx:2,1'] = () => {
    if (STATE.flags.w4_snip) return playRoomMusic();
    AUDIO.play('w4boss');
    later(20, () => say(['SERGEANT SNIP: SNIP SNIP! Remember ME? I got a HANG GLIDER! Lord Snapsworth says it makes me look aerodynamic!',
      mj('MOLLY: Sergeant, it\'s on upside down.', 'JONATHAN: Sergeant, your glider is upside down. And backwards. And it\'s a pool float.'),
      'SERGEANT SNIP: ...SNIP!! Have at you!']));
  };
  ROOM_EVENTS['gsx:1,0'] = () => {
    if (STATE.flags.w4_boss) return playRoomMusic();
    AUDIO.play('w4boss');
    later(20, () => say(['THE CROW\'S NEST. A giant gull in an officer\'s cap turns slowly to face you.',
      'AIR MARSHAL GRIZZLEBEAK: So. The CRAB-LEG EATER. Lord Snapsworth warned me about you.',
      mj('MOLLY: He\'s in the bag. Where are our friends?', 'JONATHAN: In fairness, I also eat chicken. Nobody ever brings that up.'),
      mj('GRIZZLEBEAK: Gone, madam. Flown off to Crab\'s Jetty. But YOU are going nowhere.', 'GRIZZLEBEAK: ...I am a GULL, sir. We are not related. PREPARE TO BE DIVE-BOMBED!')]));
  };

  // ---------- goal & quest log ----------
  const _goal = currentGoal;
  currentGoal = function () {
    if (!isW4()) return _goal();
    const s = STATE, f = s.flags;
    if (!f.w4_puff) return 'Talk to Captain Puff at the balloon dock, west of camp.';
    if (!f.w4_calvin) return 'Find the Gull Prince: east, then north through the Windy Pass.';
    if (!f.w4_feast) return s.baked.length ? 'Bring your baked goods to Calvin at the Royal Nest.' : 'Bake something at Biscotti\'s oven in Nestville Market.';
    if (!f.w4_towerIntro) return 'The wind wall is gone! Enter Gullspire Tower (northeast).';
    if (!s.items.umbrella) return 'Explore the tower. Find the small key and solve the vanes.';
    if (!(s.bigKeys && s.bigKeys.gsx)) return 'Float across The Drop. Find the BIG KEY.';
    if (!f.w4_boss) return 'Open the big door atop The Drop. Beat Grizzlebeak!';
    return 'World 4 done! Find birds, shells and secrets.';
  };
  const _quests = questLog;
  questLog = function () {
    if (!isW4()) return _quests();
    const s = STATE, f = s.flags, b = (s.w4birds || []).length;
    const q = [
      'ROYAL FEAST: ' + (f.w4_feast ? 'SERVED!' : 'Bake something for Calvin.'),
      'CHRIS\'S BIRD LOG: ' + (s.items.w4bino ? b + '/6' + (b >= 6 ? ' DONE!' : '') : (f.w4_cut1 ? 'Find his binoculars (Thunderhead).' : '???')),
      'WEATHER STATION: ' + (f.w4_nimbus ? 'FIXED!' : 'High above the west cloud field.'),
      'HERB & DORIS: ' + (f.w4_nest ? 'Happily nested. In Jonathan.' : 'A couple in the meadow needs a home.'),
      'KITE FLYER: ' + (f.w4_kiteshell ? 'CHAMPION!' : 'Get 20 rings. (Calvin)'),
      'THE NEST EGG: ' + (f.w4_shopshell ? 'Heart shell bought!' : 'Heart shell for 80$.'),
      'SOURDOUGH STARTER: ' + (s.starterFed ? 'Thriving, even up here.' : 'Feed it at the van.'),
    ];
    return [q.slice(0, 3).join('\n'), q.slice(3, 5).join('\n'), q.slice(5).join('\n')];
  };

  // ---------- cutscene backdrops ----------
  function skyBG(sunset, scroll) {
    const top = sunset ? [1, '#ff9e7a'] : [1, '#7cc4f8'], mid = sunset ? [0, '#ffd3a1'] : [0, '#bfe4ff'];
    for (let y = 0; y < PLAY_H; y += 4) { const t = y / PLAY_H; fc(0, y, W, 4, COLOR_MODE ? [0, mix(top[1], mid[1], t)] : [t < 0.5 ? 1 : 0]); }
    const off = scroll || 0;
    for (let i = 0; i < 7; i++) {
      const x = ((i * 53 - G.frame * (0.2 + (i % 3) * 0.15) - off) % 220 + 220) % 220 - 30, y = 12 + (i * 37) % 100;
      ctx.fillStyle = col([0, sunset ? '#fff1e0' : '#ffffff']);
      ctx.beginPath(); ctx.ellipse(x, y, 18 + (i % 3) * 6, 5 + (i % 2) * 2, 0, 0, 6.29); ctx.ellipse(x + 10, y - 4, 10, 5, 0, 0, 6.29); ctx.fill();
    }
  }
  function mix(a, b, t) {
    const pa = [1, 3, 5].map(i => parseInt(a.substr(i, 2), 16)), pb = [1, 3, 5].map(i => parseInt(b.substr(i, 2), 16));
    return '#' + pa.map((v, i) => Math.round(v + (pb[i] - v) * t).toString(16).padStart(2, '0')).join('');
  }
  function seaBG(sunset) {
    skyBG(sunset); const hy = 70;
    for (let y = hy; y < PLAY_H; y += 2) fc(0, y, W, 2, COLOR_MODE ? [2, mix('#3d8fe0', '#174a8a', (y - hy) / (PLAY_H - hy))] : [2]);
    for (let i = 0; i < 12; i++) { const x = ((i * 31 + G.frame * 0.3) % 180) - 10, y = hy + 6 + (i * 17) % 50; fc(x, y, 6, 1, [0, '#bfe4ff']); }
  }
  W4.skyBG = skyBG; W4.seaBG = seaBG;
  const flock = (cx, cy, n, spread) => {
    for (let i = 0; i < n; i++) {
      const a = i / n * 6.28, x = cx + Math.cos(a + G.frame / 40) * spread, y = cy + Math.sin(a * 2 + G.frame / 30) * spread * 0.35;
      spr(ctx, ((G.frame >> 3) + i) % 2 ? 'gull' : 'gull2', x - 8, y - 8);
    }
  };
  function vanSpr() { return SPR.van_sub ? 'van_sub' : 'van'; }

  // ---------- ARRIVAL: Coral Deep -> Gullspire ----------
  W4.arrive = function () {
    STATE.world = 4; AUDIO.play('w4flight');
    startCut({
      bg: () => { const c = G.cut; if (c.scene === 'sea') seaBG(false); else if (c.scene === 'sky') skyBG(false, G.frame * 3); else drawRoom('gs', 1, 2, 0, 0); },
      fg: () => {
        const c = G.cut, v = c.actors.van;
        if (c.scene === 'sea' && c.spout) { for (let y = v.y + 24; y < PLAY_H; y += 3) { const w = 10 + Math.sin(y / 5 + G.frame / 3) * 3; fc(v.x + 20 - w / 2, y, w, 3, [0, (y >> 2) % 2 ? '#ffffff' : '#bfe4ff']); } }
        if (c.bell && !v.hidden) { ctx.fillStyle = col([1, '#c9b06a']); ctx.beginPath(); ctx.ellipse(v.x + 20, v.y + 4, 16, 10, 0, Math.PI, 0); ctx.fill(); fc(v.x + 8, v.y - 4, 4, 4, [1, '#7fd3ff']); fc(v.x + 28, v.y - 4, 4, 4, [1, '#7fd3ff']); }
        if (c.flock) flock(v.x + 20, v.y - 10, 8, 22);
      },
      caption: 'CORAL DEEP',
      actors: {
        van: { spr: vanSpr(), x: 60, y: 140 },
        splash: { spr: SPR.w3_splash ? 'w3_splash' : 'gull', x: 150, y: 90, hidden: true, flip: true },
      },
      steps: [
        { run: c => { c.scene = 'sea'; c.spout = true; G.shake = 30; AUDIO.sfx('boom'); } },
        { move: 'van', x: 60, y: 40, spd: 3 },
        { say: ['FWOOOOSH! OLD FACEFUL blasts the van-sub clean out of the sea!', 'JACKSON (in the van): WE\'RE FLYIIIIING!', 'SAM (in the van): We are NOT flying. We are FALLING UPWARD.'] },
        { run: c => { const s = c.actors.splash; s.hidden = !SPR.w3_splash; s.x = 140; s.y = 96; } },
        { move: 'splash', x: 110, y: 60, spd: 2 },
        { say: SPR.w3_splash ? ['SPLASH leaps out of the water, chirping goodbye!', 'BROOKS (in the van): BYE SPLASH! I LOVE YOU!'] : ['Far below, a dolphin leaps and chirps goodbye.', 'BROOKS (in the van): BYE SPLASH! I LOVE YOU!'] },
        { move: 'splash', x: 90, y: 140, spd: 2.5 },
        { move: 'van', x: 60, y: -40, spd: 3 },
        { run: c => { c.scene = 'sky'; c.spout = false; c.caption = 'UP... UP... UP...'; c.actors.van.y = 150; AUDIO.sfx('swap'); } },
        { move: 'van', x: 60, y: 50, spd: 2.5 },
        { say: ['JONATHAN: Altitude: rising. Van: a 1985 Vanagon. This absolutely voids the warranty.', 'MOLLY: Everybody hold on! Jackson, hold Brooks! Sam, hold the SOURDOUGH STARTER!'] },
        { run: c => { c.bell = false; c.actors.van.spr = 'van'; G.shake = 10; AUDIO.sfx('clink'); } },
        { say: ['POP! The diving bell pops off and tumbles away into the clouds.', 'JONATHAN: Captain Bess is going to want that back.'] },
        { move: 'van', x: 60, y: 60, spd: 0.4 },
        { run: c => { c.flock = true; AUDIO.sfx('snip'); } },
        { say: ['SKRAAAW! A flock of seagulls swoops in and grabs the roof rack!', 'MOLLY: Are they... HELPING us?', 'JONATHAN: Or stealing the van. Honestly, fifty-fifty.'] },
        { run: c => { c.scene = 'camp'; c.caption = 'GULLSPIRE SKIES'; c.actors.van.y = -30; c.actors.van.x = 36; AUDIO.play('w4sky'); } },
        { move: 'van', x: 36, y: 34, spd: 1 },
        { run: c => { c.flock = false; G.shake = 8; AUDIO.sfx('door'); } },
        { say: ['The gulls drop the van onto a big fluffy cloud... and fly off with three sandwiches and a flip-flop.', 'JACKSON: Are we... on a CLOUD?', 'BROOKS: Can I eat it?', 'MOLLY: No.',
          'MOLLY: Boys, stay by the van. Chris and Olivia have to be up here somewhere.', 'JONATHAN: Snapsworth said the gulls owe him a favor. Let\'s find out what kind.'] },
      ],
      onEnd: () => {
        STATE.flags.w4_arrived = true; STATE.world = 4;
        G.map = 'gs'; G.rx = 1; G.ry = 2; G.player = makePlayer(88, 70); G.player.dir = 'down'; G.mode = 'play';
        spawnRoom(); saveGame();
        say(['WORLD 4: GULLSPIRE SKIES', 'Captain Puff\'s BALLOON DOCK is just west of camp. Somebody there might know what\'s going on.']);
      },
    });
    G.cut.bell = !SPR.van_sub;
  };

  // ---------- CUTAWAY 1: atop Gullspire ----------
  function nestBG() {
    skyBG(false);
    ctx.fillStyle = col([2, '#8a5a2b']); ctx.beginPath(); ctx.ellipse(80, 96, 78, 26, 0, 0, 6.29); ctx.fill();
    ctx.fillStyle = col([1, '#c9955a']); ctx.beginPath(); ctx.ellipse(80, 92, 70, 20, 0, 0, 6.29); ctx.fill();
    for (let i = 0; i < 40; i++) fc(10 + (i * 37) % 140, 78 + (i * 13) % 30, 6, 1, [3, '#5e3a1a']);
    for (let i = 0; i < 6; i++) fc(20 + i * 22, 84 + (i % 2) * 8, 5, 4, [0, '#ffffff']);
  }
  function cutaway1() {
    AUDIO.play('cutscene');
    startCut({
      bg: nestBG, caption: 'MEANWHILE...',
      actors: { chris: { spr: 'chris', x: 50, y: 70 }, olivia: { spr: 'olivia', x: 74, y: 70 }, griz: { spr: 'w4_grizzle', x: 104, y: 40 } },
      steps: [
        { wait: 30 },
        { say: ['Meanwhile, at the very top of GULLSPIRE...'] },
        { say: ['CHRIS: A Herring Gull. A Laughing Gull. A... wait. What IS that one?', 'GRIZZLEBEAK: I am AIR MARSHAL GRIZZLEBEAK, human.', 'CHRIS: A LIFER!!! Olivia! Selfie! Get in!'] },
        { run: c => { c.actors.chris.spr = 'chris_selfie'; c.flashT = 4; AUDIO.sfx('coin'); } },
        { wait: 30 },
        { run: c => { c.actors.chris.spr = 'chris'; } },
        { say: ['OLIVIA: Excuse me, Air Marshal. This nest. Are these ORGANIC twigs?', 'GRIZZLEBEAK: They are napkins, madam. From a food court.', 'OLIVIA: Recycled? ...I can live with recycled.',
          'OLIVIA: And are the clouds organic? Is the RAIN filtered?', 'GRIZZLEBEAK: ...I don\'t get paid enough for this.', 'CHRIS: You don\'t get paid at all, buddy. You told us.'] },
        { run: () => { AUDIO.sfx('bell'); G.shake = 8; } },
        { say: ['A giant conch shell on the perch starts ringing. Grizzlebeak answers it.', 'LORD SNAPSWORTH (on the conch): GRIZZLEBEAK! The Crab-Leg Eater has charmed your little prince! Fly the prisoners to CRAB\'S JETTY. NOW!',
          'GRIZZLEBEAK: And our FRIES, my lord? You promised a LIFETIME supply.', 'LORD SNAPSWORTH: Yes, yes, the fries are... in the mail. Click.', 'GRIZZLEBEAK: ...He hung up on me.'] },
        { say: ['CHRIS: Olivia! I can see the whole coast from up here! Look, through the binocu... whoops.'] },
        { run: c => { AUDIO.sfx('hurt'); c.drop = 1; } },
        { wait: 40 },
        { say: ['CHRIS: MY BINOCULARS! My BIRD LOG was in there! I had a Puffin pending!', 'OLIVIA: Chris. Honey. Your sunburn is glowing. Like, it\'s giving off actual light.', 'GRIZZLEBEAK: Is he... one of the crabs? He is very red.', 'CHRIS: I\'m a PERSON. With a SKIN CONDITION.'] },
      ],
      fg: () => { const c = G.cut; if (c.drop) { c.drop += 2; spr(ctx, 'i_bino', 60, 70 + c.drop); } },
      onEnd: () => {
        STATE.flags.w4_cut1 = true; G.mode = 'play'; playRoomMusic();
        say(['The WALL OF WIND at the tower is gone!', 'And somewhere, Chris\'s BINOCULARS tumbled down into the THUNDERHEAD, east of the Windy Pass.']);
        saveGame();
      },
    });
  }
  W4.cutaway1 = cutaway1;

  // ---------- boss defeat, Book #4, cutaway 2, airlift, complete ----------
  W4.bossDefeated = function () {
    STATE.flags.w4_boss = true; AUDIO.play('cutscene');
    say(['GRIZZLEBEAK: Enough... ENOUGH! You fight with the heart of a... of a cafeteria lady.', mj('MOLLY: I\'ll take that.', 'JONATHAN: Molly\'s going to take that as a compliment.'),
      'GRIZZLEBEAK: Twelve months. Twelve months of "the fries are in the mail." I see it now. That crab was never going to pay us.',
      'GRIZZLEBEAK: Your friends are gone. He had his crabs carry them off to CRAB\'S JETTY last night. Plus a small, very sneaky girl.',
      'GRIZZLEBEAK: The gulls of Gullspire are in your debt. When you are ready, the WHOLE FLOCK will carry you there. Van and all.'], () => {
      spawnPickup('heartc', 56, 56, { static: true, flag: 'w4_heartc', t: Infinity });
      spawnPickup('w4book', 92, 56, { static: true, flag: 'w4_bookp', t: Infinity });
      AUDIO.sfx('secret'); poofAt(52, 52); poofAt(88, 52); playRoomMusic();
    });
  };
  ITEM_SPR.heartc = ITEM_SPR.heartc || 'i_heartF';
  function gotBook4() {
    STATE.flags.w4_book = true; STATE.maxHp += 2; STATE.hp = STATE.maxHp;
    say(['You got BOOK #4: THE BOOK OF WINDS! And your hearts grow by one!',
      mj('MOLLY: I read this one in a hammock. Fell asleep at chapter six. Twice. Best nap of my life.', 'JONATHAN: Molly says it\'s "lyrical." I say it\'s aerodynamics with feelings.'),
      'It teaches the WHIRLWIND SPIN! HOLD A until your sword sparkles, then LET GO to spin and hit everything around you.',
      'GRIZZLEBEAK: Come. The flock is gathering at your van.'], () => later(30, cutaway2));
  }
  function jettyBG() {
    for (let y = 0; y < PLAY_H; y += 4) fc(0, y, W, 4, COLOR_MODE ? [3, mix('#1b1f4a', '#3a2b5c', y / PLAY_H)] : [3]);
    for (let i = 0; i < 20; i++) fc((i * 47) % W, (i * 23) % 50, 1, 1, [0, '#fff6c8']);
    ctx.fillStyle = col([3, '#0f1028']); ctx.beginPath(); ctx.moveTo(0, 100); ctx.lineTo(30, 70); ctx.lineTo(50, 40); ctx.lineTo(70, 64); ctx.lineTo(96, 30); ctx.lineTo(120, 60); ctx.lineTo(160, 80); ctx.lineTo(160, 128); ctx.lineTo(0, 128); ctx.fill();
    fc(0, 100, W, 28, [2, '#4a3a6a']);
    // treasure pile
    ctx.fillStyle = col([1, '#ffd23f']); ctx.beginPath(); ctx.ellipse(124, 100, 26, 14, 0, Math.PI, 0); ctx.fill();
    for (let i = 0; i < 14; i++) fc(102 + (i * 7) % 44, 88 + (i * 5) % 12, 3, 2, [0, i % 3 ? '#fff3a0' : '#7fd3ff']);
  }
  function cutaway2() {
    AUDIO.play('cutscene');
    startCut({
      bg: jettyBG, caption: 'MEANWHILE...',
      actors: { crab: { spr: 'snapsworth', x: 64, y: 66 }, chris: { spr: 'chris', x: 20, y: 76 }, olivia: { spr: 'olivia', x: 38, y: 76 } },
      fg: () => {
        for (let x = 14; x <= 56; x += 7) fc(x, 66, 2, 30, [3, '#2a1a10']); fc(12, 64, 48, 3, [3, '#2a1a10']); fc(12, 94, 48, 3, [3, '#2a1a10']);
        if ((G.frame >> 5) % 3) { fc(120, 92, 2, 2, [0, '#ffffff']); fc(126, 92, 2, 2, [0, '#ffffff']); fc(118, 88, 12, 3, [2, '#e05a2a']); }
      },
      steps: [
        { wait: 30 },
        { say: ['Meanwhile, at CRAB\'S JETTY...'] },
        { say: ['LORD SNAPSWORTH: The gulls have TURNED on me?! Over FRIES?! Pathetic. Who needs birds. I have CLAWS.', 'LORD SNAPSWORTH: Polish my collection! The bottle caps! The sunglasses! The... why is my treasure pile BREATHING?'] },
        { say: ['NORA (from inside the treasure pile): ...', 'CHRIS (whispering): Olivia. The pile winked at me.', 'OLIVIA (whispering): That\'s our daughter, Chris. That\'s Nora.', 'CHRIS (whispering): I KNOW. I\'m just saying. Proud dad moment.'] },
        { say: ['LORD SNAPSWORTH: Soon, the Crab-Leg Eater will come for you. And when he does... REVENGE. For GARY!', 'CHRIS: Who\'s Gary?', 'LORD SNAPSWORTH: DON\'T. SAY. HIS NAME.', 'OLIVIA: You literally just said it.', 'LORD SNAPSWORTH: SILENCE! Guards! Raise the CLAW GATE!'] },
        { run: () => { G.shake = 30; AUDIO.sfx('boom'); } },
        { wait: 40 },
      ],
      onEnd: () => airlift(),
    });
  }
  function airlift() {
    AUDIO.play('w4flight');
    startCut({
      bg: () => { const c = G.cut; if (c.scene === 'camp') drawRoom('gs', 1, 2, 0, 0); else { seaBG(true); if (c.jetty) { const x = W - c.jetty; ctx.fillStyle = col([3, '#3a2b5c']); ctx.beginPath(); ctx.moveTo(x, 72); ctx.lineTo(x + 10, 50); ctx.lineTo(x + 16, 60); ctx.lineTo(x + 26, 40); ctx.lineTo(x + 34, 58); ctx.lineTo(x + 60, 72); ctx.fill(); if ((G.frame >> 3) % 4 === 0) fc(x + 26, 30, 1, 10, [0, '#fff6a0']); } } },
      fg: () => { const c = G.cut, v = c.actors.van; if (c.lift) { flock(v.x + 20, v.y - 16, 12, 26); for (let i = 0; i < 4; i++) { ctx.strokeStyle = col([3, '#3b3b52']); ctx.lineWidth = 0.5; ctx.beginPath(); ctx.moveTo(v.x + 6 + i * 9, v.y + 2); ctx.lineTo(v.x + 2 + i * 12, v.y - 18); ctx.stroke(); } } },
      caption: 'CLOUD CAMP',
      actors: { van: { spr: 'van', x: 36, y: 34 }, griz: { spr: 'w4_grizzle', x: 100, y: -40 }, calvin: { spr: 'w4_calvin', x: 96, y: 72 } },
      steps: [
        { run: c => { c.scene = 'camp'; } },
        { move: 'griz', x: 100, y: 40, spd: 1.5 },
        { say: ['GRIZZLEBEAK: Gulls of Gullspire! For the Prince! For the oven lady! For FRIES WE WILL ACTUALLY GET! LIIIIFT!', 'CALVIN: I\'M COMING TOO! Mom and Dad need a prince!', mj('MOLLY: In the van. Seatbelt. Now, Your Highness.', 'JONATHAN: In the van, Your Highness. Seatbelt. Royal decree.')] },
        { run: c => { c.actors.calvin.hidden = true; c.actors.griz.hidden = true; c.lift = true; AUDIO.sfx('snip'); } },
        { move: 'van', x: 36, y: -50, spd: 1 },
        { run: c => { c.scene = 'flight'; c.caption = 'TO CRAB\'S JETTY'; c.actors.van.x = 50; c.actors.van.y = 150; } },
        { move: 'van', x: 50, y: 40, spd: 1.2 },
        { say: ['The whole flock carries the 1985 Vanagon out over the sea, into the sunset.', 'CALVIN: Mr. Jonathan, can vans fly?', 'JONATHAN: Technically, no. Emotionally, absolutely.',
          'SAM: I can see our house! No wait. That\'s a boat.', 'JACKSON: Brooks, stop waving at the gulls. They\'re working.', 'BROOKS: They waved back!'] },
        { say: [mj('MOLLY: Jonathan. That gull said a crab named Gary is alive and sunbathing.', 'MOLLY: Jonathan. That gull said a crab named Gary is alive and sunbathing.'), 'JONATHAN: I heard.', 'MOLLY: With NINE legs.', 'JONATHAN: ...I heard.'] },
        { run: c => { c.jetty = 1; } },
        { wait: 150 },
        { run: c => { c.jetty = 90; G.shake = 10; AUDIO.sfx('boom'); } },
        { say: ['On the horizon, a black jetty shaped like a GIANT CLAW rises out of the waves. Lightning crackles over it.', 'GRIZZLEBEAK: CRAB\'S JETTY. We can take you as far as the beach. His crab archers will be waiting.',
          'MOLLY: Then we go in on foot. Hang on, Chris. Hang on, Olivia. Hang on, Nora.', 'JONATHAN: And if Gary IS there... I owe somebody an apology.'] },
      ],
      onEnd: () => {
        STATE.flags.w4done = true; saveGame();
        G.completeWorld = 4; G.mode = 'complete'; G.completeT = 0; AUDIO.play('title'); AUDIO.sfx('fanfare');
      },
    });
  }
  // grow the jetty silhouette during the airlift's wait
  const _startCut = startCut;
  startCut = function (def) { G.banner = null; G.toast = null; return _startCut(def); };
  const _updateCut = updateCut;
  updateCut = function () { const c = G.cut; if (c && c.jetty && c.jetty < 90) c.jetty += 0.6; return _updateCut(); };

  // ---------- KITE FLYER (mini-game with Calvin) ----------
  W4.startKite = () => { G.mini = { type: 'w4kite', phase: 'ready', t: 0, ky: 60, vy: 0, rings: [], gulls: [], score: 0, stun: 0 }; G.mode = 'mini'; AUDIO.play('w4flight'); };
  const _updateMini = updateMini, _drawMini = drawMini;
  updateMini = function () {
    const m = G.mini; if (!m || m.type !== 'w4kite') return _updateMini();
    m.t++;
    if (m.phase === 'ready') {
      if (pressed('a')) { m.phase = 'play'; m.t = 0; AUDIO.sfx('swap'); }
      else if (pressed('b')) { G.mode = 'play'; G.mini = null; playRoomMusic(); }
      return;
    }
    if (m.phase === 'done') { if (m.t > 40 && (pressed('a') || pressed('b'))) endKite(m); return; }
    const T_ = 2400;
    if (m.stun > 0) { m.stun--; m.vy += 0.15; }
    else { if (KEYS.up) m.vy -= 0.22; if (KEYS.down) m.vy += 0.22; }
    m.vy *= 0.92; m.vy += Math.sin(m.t / 25) * 0.02; m.ky = Math.max(10, Math.min(112, m.ky + m.vy));
    const spd = 1.3 + m.t / T_ * 1.2;
    if (m.t % 46 === 0) m.rings.push({ x: 170, y: 18 + Math.random() * 90 });
    if (m.t % 130 === 60) m.gulls.push({ x: 172, y: 16 + Math.random() * 96, ph: Math.random() * 6 });
    for (const r of m.rings) { r.x -= spd; if (!r.got && Math.abs(r.x - 48) < 6 && Math.abs(r.y - m.ky) < 9) { r.got = true; m.score++; note(880 + (m.score % 8) * 80, 0.1, 'square', 0.25); } }
    for (const g of m.gulls) { g.x -= spd * 1.5; g.y += Math.sin(g.x / 12 + g.ph) * 0.8; if (!g.hit && m.stun === 0 && Math.abs(g.x - 48) < 9 && Math.abs(g.y - m.ky) < 9) { g.hit = true; m.stun = 50; AUDIO.sfx('hurt'); } }
    m.rings = m.rings.filter(r => r.x > -20); m.gulls = m.gulls.filter(g => g.x > -20);
    if (m.t >= T_) { m.phase = 'done'; m.t = 0; AUDIO.sfx('fanfare'); }
  };
  function endKite(m) {
    G.mode = 'play'; G.mini = null; playRoomMusic();
    const pay = Math.floor(m.score / 2); STATE.dollars = Math.min(999, STATE.dollars + pay);
    const lines = ['CALVIN: ' + m.score + ' RINGS! ' + (m.score >= 20 ? 'THAT\'S A ROYAL RECORD!' : m.score >= 12 ? 'Pretty good! For a grown-up.' : 'The gulls got you. They do that.'), 'You won ' + pay + ' SAND DOLLARS.'];
    if (m.score >= 20 && !STATE.flags.w4_kiteshell) { STATE.flags.w4_kiteshell = true; say(lines.concat(['CALVIN: Here\'s the SUPER PRIZE! I found it in a cloud. It\'s heart-shaped!']), () => { shells(); getItem('shell'); }); }
    else say(lines);
  }
  drawMini = function () {
    const m = G.mini; if (!m || m.type !== 'w4kite') return _drawMini();
    skyBG(false, m.t * 2); fc(0, PLAY_H, W, H - PLAY_H, [3, '#1f2b5c']);
    // Calvin on a cloud at bottom-left holding the string
    ctx.fillStyle = col([0, '#ffffff']); ctx.beginPath(); ctx.ellipse(18, 136, 30, 10, 0, 0, 6.29); ctx.fill();
    spr(ctx, 'w4_calvin', 8, 114);
    ctx.strokeStyle = col([3, '#3b3b52']); ctx.lineWidth = 0.6; ctx.beginPath(); ctx.moveTo(20, 120); ctx.quadraticCurveTo(30, m.ky + 30, 48, m.ky + 6); ctx.stroke();
    for (const r of m.rings) { if (r.got) continue; ctx.strokeStyle = col([2, '#ffb02e']); ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(r.x, r.y, 4, 9, 0, 0, 6.29); ctx.stroke(); }
    for (const g of m.gulls) spr(ctx, (G.frame >> 3) % 2 ? 'gull' : 'gull2', g.x - 8, g.y - 8, true);
    ctx.save(); ctx.translate(48, m.ky); if (m.stun) ctx.rotate(m.stun / 4); spr(ctx, 'w4_kite', -6, -7); ctx.restore();
    for (let i = 0; i < 4; i++) fc(46 - i * 3, m.ky + 8 + i * 3 + Math.sin(G.frame / 5 + i) * 2, 2, 2, [2, i % 2 ? '#e2364b' : '#3d6fd8']);
    fc(0, 0, W, 11, [3, '#1f2b5c']);
    drawText(ctx, 'RINGS ' + m.score, 4, 2, 0);
    drawText(ctx, 'TIME ' + Math.max(0, Math.ceil((2400 - (m.phase === 'play' ? m.t : 0)) / 60)), 100, 2, 0);
    if (m.phase === 'ready') { boxAt(16, 40, 128, 44); drawTextC(ctx, 'KITE FLYER', 46, 3); drawTextC(ctx, 'UP/DOWN TO STEER', 58, 2); drawTextC(ctx, 'A: GO   B: QUIT', 70, 3); }
    if (m.phase === 'done') { boxAt(16, 44, 128, 34); drawTextC(ctx, 'TIME!  RINGS: ' + m.score, 52, 3); if ((G.frame >> 4) % 2) drawTextC(ctx, 'PRESS A', 64, 2); }
  };
})();
