// ===== COLOR MODE PALETTES (Game Boy Color style: 4 colors per sprite / tile) =====
// index 0 = lightest ... 3 = darkest. {pal, rows:{from, pal}} lets the lower rows of a sprite use a second palette.
const SKIN = '#f8c8a0', WHITE = '#f8f8f8';
const P = {
  molly: { pal: [WHITE, SKIN, '#8a5030', '#2a1810'], rows: { from: 11, pal: [WHITE, SKIN, '#4870c0', '#182040'] } },
  jon: { pal: [WHITE, '#f0b890', '#5a3a20', '#201008'], rows: { from: 11, pal: [WHITE, '#f0b890', '#30a098', '#103830'] } },
  chris: { pal: [WHITE, '#f8a080', '#e04028', '#201818'], rows: { from: 10, pal: [WHITE, '#f8a080', '#c05a28', '#281810'] } },
  olivia: { pal: [WHITE, SKIN, '#a06040', '#4a2818'], rows: { from: 10, pal: [WHITE, SKIN, '#3858b0', '#202868'] } },
  brooks: { pal: ['#f8e878', SKIN, '#70c838', '#283018'], rows: { from: 12, pal: [WHITE, SKIN, '#3060c0', '#182040'] } },
  villager: [WHITE, SKIN, '#d04040', '#282020'],
  villager2: [WHITE, SKIN, '#c07830', '#302010'],
  oldsalt: [WHITE, '#f0b890', '#3858a0', '#202030'],
  ranger: [WHITE, '#f0b890', '#5a8a38', '#203010'],
  pirate: [WHITE, '#f0b890', '#c03030', '#181818'],
  pirate2: [WHITE, '#f0b890', '#3060c0', '#181818'],
  crab: [WHITE, '#f89060', '#d83820', '#401010'],
  tosser: [WHITE, '#f0a0b0', '#a02848', '#300818'],
  snip: [WHITE, '#f8a860', '#c85010', '#301008'],
  lookout: [WHITE, '#f8b070', '#d05020', '#401808'],
  hopper: [WHITE, '#d8c090', '#806040', '#302010'],
  snapper: ['#f8e8c0', '#f8a040', '#d86010', '#402008'],
  gull: [WHITE, '#d8d8e0', '#8888a0', '#303040'],
  turret: ['#f8f0d0', '#e8c880', '#b08848', '#504020'],
  ball: [WHITE, '#f8d838', '#e04040', '#203080'],
  snapsworth: ['#f8e040', '#f89060', '#d83820', '#401010'],
  bucket: [WHITE, '#f8d040', '#e06020', '#402010'],
  brute: ['#f8f0e0', '#f0b8a0', '#c07060', '#402020'],
  van: ['#f8f0d8', '#a8d0f0', '#8a5a30', '#281810'],
  lighthouse: [WHITE, '#f8e070', '#d03030', '#302020'],
  tower: [WHITE, '#f8d070', '#d04040', '#303030'],
  wood: [WHITE, '#e0c090', '#906030', '#302010'],
  blanket: [WHITE, '#f8a0a0', '#d03030', '#401010'],
  sand: ['#f8f0d0', '#e8c880', '#b08848', '#504020'],
  heart: [WHITE, '#f8a0a0', '#e02838', '#401018'],
  dollar: ['#f8f8f0', '#e8d8b0', '#c8a878', '#605030'],
  gold: ['#f8f8d0', '#f8e070', '#d0a020', '#504008'],
  book: [WHITE, '#f0d080', '#3858b0', '#202040'],
  potion: [WHITE, '#e0a0f0', '#9040c0', '#301040'],
  disc: [WHITE, '#f8a0a0', '#e03030', '#401010'],
  green: ['#f0f8e0', '#a0d870', '#408830', '#183010'],
  grey: [WHITE, '#c8c8d0', '#808090', '#303038'],
  cooler: [WHITE, '#a8d0f8', '#3070d0', '#102050'],
  torch: ['#f8f8a0', '#f8b040', '#a06030', '#301808'],
  item: [WHITE, '#f8d878', '#c08040', '#382010'],
  bird: [WHITE, '#f8d060', '#e07020', '#302010'],
};
const SPRITE_PAL = {
  molly_d: P.molly, molly_u: P.molly, molly_r: P.molly, molly_r2: P.molly,
  jon_d: P.jon, jon_u: P.jon, jon_r: P.jon, jon_r2: P.jon,
  chris: P.chris, chris_selfie: P.chris, olivia: P.olivia, brooks: P.brooks,
  villager: P.villager, villager2: P.villager2, oldsalt: P.oldsalt, ranger: P.ranger, pirate: P.pirate, pirate2: P.pirate2,
  pincher: P.crab, pincher2: P.crab, snapsworth_base: P.crab, tosser: P.tosser, snip: P.snip, lookout: P.lookout,
  hopper: P.hopper, snapper: P.snapper, gull: P.gull, gull2: P.gull, turret: P.turret, ball: P.ball,
  snapsworth: P.snapsworth, bucket: P.bucket, brute_body: P.brute, van: P.van, lighthouse: P.lighthouse, tower: P.tower,
  boat: P.wood, blanket: P.blanket, sandpile: P.sand, chest: P.wood, chest_o: P.wood, cooler: P.cooler, torch: P.torch, flame: P.torch,
  i_heart: P.heart, i_heartF: P.heart, i_heartE: P.heart, i_heartH: P.heart, i_dollar: P.dollar, i_doubloon: P.gold,
  i_key: P.gold, i_bigkey: P.gold, i_shell: P.blanket, i_photo: P.book, i_flour: P.dollar, i_berry: P.potion,
  i_cookie: P.item, i_muffin: P.item, i_book: P.book, i_potion: P.potion, i_disc: P.disc, i_sword: P.grey,
  i_clapper: P.gold, i_note: P.dollar, sparkle: P.gold, jar: P.sand, jar_happy: P.sand, i_whistle: P.grey,
  i_sunscreen: P.cooler, i_shovel: P.grey, i_litter: P.grey, i_ring: P.gold, i_map: P.dollar, i_rod: P.wood,
  i_wig: P.wood, xmark: P.wood, fish_s: P.grey, fish_b: P.green, fish_r: P.bird, boot: P.wood, bobber: P.disc,
};
function spritePal(name) { return SPRITE_PAL[name] || P.item; }
const SANDP = ['#f8ecc0', '#e8c888', '#c8a060', '#604820'];
const WATERP = [WHITE, '#78c0f8', '#3070d0', '#102060'];
const STONEP = ['#e8e0d0', '#b8b0a0', '#787068', '#302828'];
const TILE_PAL = {
  '.': SANDP, ',': ['#f8ecc0', '#e8c888', '#58a038', '#204010'], u: ['#f8ecc0', '#c8a870', '#a08050', '#504020'],
  W: WATERP, y: WATERP, '=': P.wood, B: ['#f8ecc0', '#98d060', '#409030', '#103010'], T: ['#f8ecc0', '#e8c888', '#58a038', '#5a3818'],
  R: ['#f8ecc0', '#d0d0c8', '#909098', '#404048'], b: ['#f8f0d0', '#d8a868', '#906030', '#402810'],
  F: ['#f8ecc0', '#e8c888', '#a07040', '#503018'], r: [WHITE, '#f09060', '#c04030', '#502018'],
  H: [WHITE, '#f0e0c0', '#c0a080', '#504030'], D: [WHITE, '#f0e0c0', '#806048', '#302018'], c: [WHITE, '#f8d070', '#d05030', '#402010'],
  S: ['#f8ecc0', '#e8c888', '#a07040', '#503018'], K: ['#f8ecc0', '#f8d040', '#b08020', '#402810'],
  P: ['#f8ecc0', '#c8a870', '#a07040', '#402810'], v: SANDP, L: SANDP, l: SANDP, E: STONEP,
  _: STONEP, '#': ['#e0e0e8', '#a0a0b8', '#606080', '#202030'], f: ['#f8f0a0', '#f8a040', '#606080', '#202030'],
  O: ['#f0e8d8', '#c0b098', '#806850', '#302820'], k: ['#f8f0a0', '#e0c050', '#906030', '#302010'], Z: ['#f8f0a0', '#e0c050', '#a03020', '#301010'],
  G: ['#e8e0d0', '#b8b0a0', '#686878', '#202028'], Q: ['#c0f0ff', '#60c8f8', '#2860c0', '#102040'], X: STONEP,
  p: ['#e8e0d0', '#f0c860', '#787068', '#302828'],
};
function tilePal(ch) {
  if (ch === 'w') return STATE && STATE.lowTide ? ['#f0e0b0', '#d8b880', '#b09060', '#504020'] : [WHITE, '#78c0f8', '#3070d0', '#102060'];
  return TILE_PAL[ch] || SANDP;
}
