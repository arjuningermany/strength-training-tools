/* =========================================================================
   figure.js
   A small schematic figure drawn from explicit joint coordinates.

   Deliberately NOT a solid silhouette. A schematic reads as "roughly this
   shape", which is the honest claim for a drawing generated from twenty
   numbers. A photoreal silhouette would teach any error it contains.

   A pose is a set of points on a 200 x 250 canvas, ground at y = 232.
     hd head centre, sh shoulder, el elbow, ha hand,
     hp hip, kn knee, an ankle, to toe
   Optional far-side limbs, drawn dimmer: el2 ha2 kn2 an2 to2
   ========================================================================= */

const FIG_W = 200, FIG_H = 250, FIG_GROUND = 232;

/* ---------- pose helpers ---------- */
function P(o){ return o; }

/* The neutral standing pose that most archetypes are built from. */
const STAND = {
  hd:[100,44], sh:[100,78], el:[124,108], ha:[128,142],
  hp:[100,142], kn:[100,186], an:[100,228], to:[121,232]
};

function pose(over){
  const p = {};
  for(const k in STAND) p[k] = STAND[k].slice();
  for(const k in over) p[k] = over[k].slice();
  return p;
}

/* =========================================================================
   ARCHETYPES
   Each has a start pose (a), an end pose (b), and an implement.
   The figure animates a -> b -> a at the working tempo.
   ========================================================================= */
const POSES = {

  stand: {a:pose({}), b:pose({}), imp:"none"},

  march: {
    a:pose({kn2:[118,178], an2:[122,214], to2:[142,216], el:[118,106], ha:[110,74]}),
    b:pose({kn2:[126,160], an2:[110,190], to2:[130,190], el:[118,112], ha:[126,146]}),
    imp:"none"
  },

  jump: {
    a:pose({el:[86,104], ha:[80,138]}),
    b:pose({sh:[100,80], el:[80,58], ha:[70,32], kn:[92,186], an:[84,228], to:[104,232],
            kn2:[110,186], an2:[118,228], to2:[138,232]}),
    imp:"none"
  },

  /* ---- lower body ---- */
  squat: {
    a:pose({el:[78,90], ha:[70,74]}),
    b:pose({hd:[82,92], sh:[88,122], el:[66,128], ha:[58,112],
            hp:[108,172], kn:[136,184], an:[106,228], to:[128,232]}),
    imp:"bar-back"
  },

  goblet: {
    a:pose({el:[126,106], ha:[120,86]}),
    b:pose({hd:[86,90], sh:[92,120], el:[118,140], ha:[114,110],
            hp:[108,172], kn:[136,184], an:[106,228], to:[128,232]}),
    imp:"kb-chest"
  },

  hinge: {
    a:pose({hd:[92,84], sh:[96,116], el:[110,150], ha:[112,188],
            hp:[112,164], kn:[118,190], an:[108,228], to:[130,232]}),
    b:pose({el:[103,112], ha:[105,148]}),
    imp:"bar-hands"
  },

  rdl: {
    a:pose({el:[103,110], ha:[105,144]}),
    b:pose({hd:[74,104], sh:[82,128], el:[96,154], ha:[100,186],
            hp:[112,150], kn:[114,190], an:[106,228], to:[128,232]}),
    imp:"bar-hands"
  },

  split: {
    a:pose({kn:[96,186], an:[96,228], to:[116,232],
            kn2:[136,182], an2:[140,228], to2:[160,232],
            el:[92,112], ha:[92,146], el2:[110,112], ha2:[112,146]}),
    b:pose({hd:[96,54], sh:[96,88], hp:[96,152],
            kn:[76,196], an:[62,224], to:[52,232],
            kn2:[136,192], an2:[140,228], to2:[160,232],
            el:[88,120], ha:[88,152], el2:[106,120], ha2:[108,152]}),
    imp:"db-hands"
  },

  stepup: {
    a:pose({kn:[100,186], an:[100,228], to:[120,232],
            kn2:[130,176], an2:[144,200], to2:[162,202]}),
    b:pose({hd:[128,30], sh:[128,64], hp:[128,128],
            kn:[124,168], an:[122,206], to:[142,210],
            kn2:[144,164], an2:[146,200], to2:[164,202]}),
    imp:"box"
  },

  hipthrust: {
    a:pose({hd:[54,120], sh:[70,132], el:[72,150], ha:[92,150],
            hp:[110,190], kn:[142,178], an:[142,228], to:[162,232]}),
    b:pose({hd:[52,110], sh:[70,120], el:[72,138], ha:[92,138],
            hp:[112,146], kn:[144,170], an:[142,228], to:[162,232]}),
    imp:"bar-hips"
  },

  calf: {
    a:pose({an:[100,224], to:[126,230]}),
    b:pose({hd:[100,22], sh:[100,56], el:[122,86], ha:[126,120],
            hp:[100,120], kn:[100,166], an:[104,200], to:[128,230]}),
    imp:"none"
  },

  /* ---- pressing ---- */
  bench: {
    a:pose({hd:[52,140], sh:[74,146], el:[76,116], ha:[76,86],
            hp:[116,148], kn:[142,164], an:[138,214], to:[158,218]}),
    b:pose({hd:[52,140], sh:[74,146], el:[92,144], ha:[74,150],
            hp:[116,148], kn:[142,164], an:[138,214], to:[158,218]}),
    imp:"bar-hands-bench"
  },

  pushup: {
    a:pose({hd:[62,150], sh:[80,158], el:[78,190], ha:[76,222],
            hp:[124,172], kn:[152,196], an:[176,220], to:[178,230]}),
    b:pose({hd:[62,182], sh:[82,190], el:[104,206], ha:[76,222],
            hp:[126,196], kn:[152,208], an:[176,222], to:[178,230]}),
    imp:"none"
  },

  ohp: {
    a:pose({el:[76,96], ha:[86,80], sh:[96,78]}),
    b:pose({el:[80,58], ha:[92,26], sh:[98,78]}),
    imp:"bar-hands"
  },

  latraise: {
    a:pose({el:[122,108], ha:[126,142]}),
    b:pose({el:[134,80], ha:[168,78]}),
    imp:"db-hands"
  },

  dip: {
    a:pose({hd:[96,48], sh:[96,82], el:[112,116], ha:[116,150],
            hp:[98,146], kn:[118,182], an:[108,214], to:[128,218]}),
    b:pose({hd:[96,80], sh:[96,114], el:[124,138], ha:[116,150],
            hp:[98,178], kn:[118,214], an:[108,246], to:[128,250]}),
    imp:"parallel-bars"
  },

  /* ---- pulling ---- */
  row: {
    a:pose({hd:[74,108], sh:[82,132], el:[92,164], ha:[96,196],
            hp:[114,152], kn:[118,190], an:[108,228], to:[130,232]}),
    b:pose({hd:[74,108], sh:[82,132], el:[104,158], ha:[92,152],
            hp:[114,152], kn:[118,190], an:[108,228], to:[130,232]}),
    imp:"bar-hands"
  },

  chestrow: {
    a:pose({hd:[86,66], sh:[92,98], el:[112,124], ha:[132,150],
            hp:[96,150], kn:[130,164], an:[130,214], to:[150,218]}),
    b:pose({hd:[86,66], sh:[92,98], el:[76,124], ha:[104,112],
            hp:[96,150], kn:[130,164], an:[130,214], to:[150,218]}),
    imp:"db-hands"
  },

  pulldown: {
    a:pose({hd:[100,58], sh:[100,90], el:[102,56], ha:[104,24],
            hp:[100,150], kn:[132,166], an:[132,216], to:[152,220]}),
    b:pose({hd:[100,58], sh:[100,90], el:[80,110], ha:[96,74],
            hp:[100,150], kn:[132,166], an:[132,216], to:[152,220]}),
    imp:"bar-hands"
  },

  pullup: {
    a:pose({hd:[100,86], sh:[100,118], el:[100,84], ha:[100,44],
            hp:[100,182], kn:[104,226], an:[92,252], to:[112,256]}),
    b:pose({hd:[100,52], sh:[100,84], el:[80,74], ha:[100,44],
            hp:[100,148], kn:[104,192], an:[92,220], to:[112,224]}),
    imp:"bar-fixed"
  },

  invrow: {
    a:pose({hd:[60,148], sh:[80,152], el:[86,120], ha:[92,86],
            hp:[122,158], kn:[152,164], an:[180,170], to:[184,152]}),
    b:pose({hd:[62,120], sh:[82,126], el:[104,110], ha:[92,86],
            hp:[122,142], kn:[152,154], an:[180,166], to:[184,148]}),
    imp:"bar-fixed-low"
  },

  facepull: {
    a:pose({el:[126,96], ha:[160,86], sh:[98,80]}),
    b:pose({el:[70,84], ha:[112,66], sh:[98,80]}),
    imp:"band-high"
  },

  curl: {
    a:pose({el:[124,110], ha:[128,146]}),
    b:pose({el:[116,112], ha:[128,80]}),
    imp:"db-hands"
  },

  triext: {
    a:pose({el:[104,50], ha:[130,74]}),
    b:pose({el:[104,50], ha:[116,18]}),
    imp:"db-hands"
  },

  /* ---- core ---- */
  plank: {
    a:pose({hd:[60,164], sh:[78,172], el:[76,200], ha:[74,222],
            hp:[124,184], kn:[152,204], an:[176,222], to:[178,230]}),
    b:pose({hd:[60,166], sh:[78,174], el:[76,200], ha:[74,222],
            hp:[124,186], kn:[152,206], an:[176,222], to:[178,230]}),
    imp:"none"
  },

  sideplank: {
    a:pose({hd:[62,150], sh:[80,160], el:[88,126], ha:[96,94],
            el2:[76,196], ha2:[72,224],
            hp:[126,182], kn:[152,202], an:[176,220], to:[180,228]}),
    b:pose({hd:[62,144], sh:[80,154], el:[88,120], ha:[96,88],
            el2:[76,196], ha2:[72,224],
            hp:[126,174], kn:[152,196], an:[176,216], to:[180,224]}),
    imp:"none"
  },

  deadbug: {
    a:pose({hd:[58,196], sh:[78,198], el:[76,168], ha:[74,140],
            hp:[124,200], kn:[128,160], an:[152,150], to:[168,144]}),
    b:pose({hd:[58,196], sh:[78,198], el:[96,180], ha:[116,166],
            hp:[124,200], kn:[152,190], an:[178,196], to:[190,188]}),
    imp:"none"
  },

  birddog: {
    a:pose({hd:[62,150], sh:[80,158], el:[80,192], ha:[78,220],
            hp:[126,164], kn:[152,192], an:[152,220], to:[168,224]}),
    b:pose({hd:[60,146], sh:[80,152], el:[62,124], ha:[36,110],
            hp:[126,162], kn:[158,158], an:[186,150], to:[196,158]}),
    imp:"none"
  },

  legraise: {
    a:pose({hd:[100,72], sh:[100,104], el:[100,72], ha:[100,36],
            hp:[100,168], kn:[104,212], an:[100,246], to:[118,250]}),
    b:pose({hd:[100,72], sh:[100,104], el:[100,72], ha:[100,36],
            hp:[100,168], kn:[136,152], an:[164,140], to:[176,148]}),
    imp:"bar-fixed"
  },

  crunch: {
    a:pose({hd:[56,178], sh:[76,186], el:[64,166], ha:[60,178],
            hp:[122,196], kn:[152,168], an:[150,218], to:[168,222]}),
    b:pose({hd:[74,150], sh:[88,168], el:[74,146], ha:[70,158],
            hp:[122,196], kn:[152,168], an:[150,218], to:[168,222]}),
    imp:"none"
  },

  carry: {
    a:pose({el:[104,112], ha:[106,146]}),
    b:pose({kn2:[112,182], an2:[116,220], to2:[136,224], el:[104,112], ha:[106,146]}),
    imp:"db-hands"
  },

  /* ---- seated machine work ---- */
  seated: {
    a:pose({hd:[86,74], sh:[92,106], el:[96,138], ha:[112,152],
            hp:[96,152], kn:[136,154], an:[138,204], to:[158,208]}),
    b:pose({hd:[86,74], sh:[92,106], el:[96,138], ha:[112,152],
            hp:[96,152], kn:[136,154], an:[164,132], to:[178,142]}),
    imp:"bench-seat"
  },

  /* ---- warm-up and stretch shapes ---- */
  armcircle: {
    a:pose({el:[130,96], ha:[156,74]}),
    b:pose({el:[74,92], ha:[52,66]}),
    imp:"none"
  },

  wallslide: {
    a:pose({el:[122,102], ha:[120,72], sh:[104,78]}),
    b:pose({el:[118,66], ha:[116,34], sh:[104,78]}),
    imp:"wall"
  },

  legswing: {
    a:pose({kn2:[74,180], an2:[62,216], to2:[46,220], el:[124,108], ha:[132,132]}),
    b:pose({kn2:[132,166], an2:[158,150], to2:[172,158], el:[124,108], ha:[132,132]}),
    imp:"none"
  },

  catcow: {
    a:pose({hd:[58,148], sh:[80,156], el:[80,192], ha:[78,222],
            hp:[128,150], kn:[152,192], an:[152,222], to:[168,226]}),
    b:pose({hd:[58,166], sh:[80,168], el:[80,196], ha:[78,222],
            hp:[128,164], kn:[152,196], an:[152,222], to:[168,226]}),
    imp:"none"
  },

  stretchstand: {
    a:pose({el:[92,58], ha:[118,42]}),
    b:pose({el:[92,54], ha:[124,52]}),
    imp:"none"
  },

  stretchfloor: {
    a:pose({hd:[54,182], sh:[76,186], el:[54,198], ha:[32,206],
            hp:[124,190], kn:[152,196], an:[178,204], to:[188,196]}),
    b:pose({hd:[52,186], sh:[74,190], el:[52,202], ha:[30,210],
            hp:[124,192], kn:[152,198], an:[178,206], to:[188,198]}),
    imp:"none"
  },

  hang: {
    a:pose({hd:[100,86], sh:[100,118], el:[100,84], ha:[100,44],
            hp:[100,182], kn:[104,226], an:[92,252], to:[112,256]}),
    b:pose({hd:[100,90], sh:[100,122], el:[100,86], ha:[100,44],
            hp:[100,186], kn:[104,230], an:[92,254], to:[112,258]}),
    imp:"bar-fixed"
  },

  breathe: {
    a:pose({el:[100,112], ha:[102,146]}),
    b:pose({hd:[100,42], sh:[100,76], el:[102,110], ha:[104,144]}),
    imp:"none"
  }
};

/* =========================================================================
   Matching a movement name onto an archetype.
   Order matters: the first pattern that hits wins.
   ========================================================================= */
const POSE_RULES = [
  [/pike push|handstand/i,                      "ohp"],
  [/push-?up|press-?up/i,                       "pushup"],
  [/dip\b|bench dip/i,                          "dip"],
  [/bench press|floor press|chest press/i,      "bench"],
  [/overhead press|shoulder press|push press|landmine press|arnold/i, "ohp"],
  [/lateral raise|side raise|rear delt (fly|raise)|reverse fly|pull-?apart/i, "latraise"],
  [/face pull/i,                                "facepull"],
  [/pull-?up|chin-?up/i,                        "pullup"],
  [/hanging|toes to bar|knee raise|leg raise/i, "legraise"],
  [/carry|suitcase|farmer/i,                    "carry"],
  [/hang/i,                                     "hang"],

  [/pulldown|lat pull/i,                        "pulldown"],
  [/inverted row|door row|table row|ring row/i, "invrow"],
  [/chest-?supported row|seal row|seated row|bent-?over row|dumbbell row|band row|renegade/i, "chestrow"],
  [/\brow\b/i,                                  "row"],
  [/curl/i,                                     "curl"],
  [/triceps|skull|overhead extension|pushdown|kickback/i, "triext"],
  [/calf|heel raise/i,                          "calf"],
  [/hip thrust|glute bridge|bridge/i,           "hipthrust"],
  [/step-?up/i,                                 "stepup"],
  [/lunge|split squat|cossack|pistol|bulgarian/i, "split"],
  [/goblet|zercher|front squat|wall sit/i,      "goblet"],
  [/squat/i,                                    "squat"],
  [/romanian|rdl|good morning|nordic|hamstring curl|swing/i, "rdl"],
  [/deadlift|hinge|pull-?through|clean|snatch/i, "hinge"],
  [/leg extension|leg curl|leg press|machine/i, "seated"],
  [/side plank/i,                               "sideplank"],
  [/plank|hollow|ab wheel|rollout/i,            "plank"],
  [/dead bug/i,                                 "deadbug"],
  [/bird dog/i,                                 "birddog"],
  [/crunch|sit-?up|v-?up|russian twist|pallof/i, "crunch"],
  [/cat and cow|cat-?cow/i,                     "catcow"],
  [/wall slide|scapular push/i,                 "wallslide"],
  [/arm circle|shoulder pass|open book|external rotation|prone y/i, "armcircle"],
  [/leg swing|ankle rock|walking lunge with/i,  "legswing"],
  [/march|jog|skip/i,                           "march"],
  [/jumping jack/i,                             "jump"],
  [/child|twist|figure four|supine|hamstring stretch|glute stretch/i, "stretchfloor"],
  [/stretch|pass-?through/i,                    "stretchstand"],
  [/breath|walk it down|box breathing/i,        "breathe"]
];

const POSE_BY_FAMILY = {
  squat:"squat", hinge:"hinge", single:"split", hpush:"bench", vpush:"ohp",
  hpull:"row", vpull:"pulldown", core:"plank", iso:"curl"
};

function poseFor(name, family){
  for(let i = 0; i < POSE_RULES.length; i++){
    if(POSE_RULES[i][0].test(name)) return POSE_RULES[i][1];
  }
  if(family && POSE_BY_FAMILY[family]) return POSE_BY_FAMILY[family];
  return "stand";
}

/* =========================================================================
   Rendering
   ========================================================================= */
function lerp(a, b, t){ return a + (b - a) * t; }
function lerpPt(a, b, t){ return [lerp(a[0], b[0], t), lerp(a[1], b[1], t)]; }

function lerpPose(a, b, t){
  const out = {};
  const keys = {};
  for(const k in a) keys[k] = 1;
  for(const k in b) keys[k] = 1;
  for(const k in keys){
    const pa = a[k] || b[k], pb = b[k] || a[k];
    out[k] = lerpPt(pa, pb, t);
  }
  return out;
}

function d(pts){
  return "M" + pts.map(function(p){ return p[0].toFixed(1) + " " + p[1].toFixed(1); }).join("L");
}

/* Implements are drawn relative to the live pose. */
function implementSvg(imp, p){
  const ha = p.ha, sh = p.sh, hp = p.hp, an = p.an;
  const bar = function(cx, cy, half){
    return '<line x1="' + (cx - half) + '" y1="' + cy + '" x2="' + (cx + half) + '" y2="' + cy +
           '" class="fimp" stroke-width="5"/>' +
           '<circle cx="' + (cx - half) + '" cy="' + cy + '" r="12" class="fimp-f"/>' +
           '<circle cx="' + (cx + half) + '" cy="' + cy + '" r="12" class="fimp-f"/>';
  };
  switch(imp){
    case "bar-back":   return bar(sh[0] + 2, sh[1] - 2, 46);
    case "bar-hips":   return bar(hp[0], hp[1] - 6, 40);
    case "bar-hands":
    case "bar-hands-bench": return bar(ha[0], ha[1], 44);
    case "bar-fixed":  return '<line x1="34" y1="40" x2="166" y2="40" class="fimp" stroke-width="6"/>';
    case "bar-fixed-low": return '<line x1="36" y1="' + (ha[1] - 2) + '" x2="150" y2="' + (ha[1] - 2) +
                                 '" class="fimp" stroke-width="6"/>';
    case "db-hands":   return '<rect x="' + (ha[0] - 13) + '" y="' + (ha[1] - 6) + '" width="26" height="12" rx="3" class="fimp-f"/>' +
                              (p.ha2 ? '<rect x="' + (p.ha2[0] - 13) + '" y="' + (p.ha2[1] - 6) + '" width="26" height="12" rx="3" class="fimp-f" opacity=".45"/>' : "");
    case "kb-chest":   return '<circle cx="' + ha[0] + '" cy="' + (ha[1] + 12) + '" r="15" class="fimp-f"/>';
    case "box":        return '<rect x="118" y="196" width="76" height="36" rx="3" class="fimp" fill="none" stroke-width="4"/>';
    case "bench-seat": return '<rect x="72" y="156" width="86" height="10" rx="3" class="fimp-f"/>' +
                              '<line x1="150" y1="100" x2="150" y2="160" class="fimp" stroke-width="4"/>';
    case "parallel-bars": return '<line x1="40" y1="150" x2="96" y2="150" class="fimp" stroke-width="5"/>' +
                                 '<line x1="132" y1="150" x2="188" y2="150" class="fimp" stroke-width="5"/>';
    case "band-high":  return '<path d="M188 40 Q' + ((188 + ha[0]) / 2) + ' ' + ((40 + ha[1]) / 2 - 14) +
                              ' ' + ha[0] + ' ' + ha[1] + '" class="fimp" fill="none" stroke-width="3.5"/>';
    case "wall":       return '<line x1="146" y1="18" x2="146" y2="232" class="fimp" stroke-width="4" opacity=".7"/>';
    default: return "";
  }
}

/* Returns the inner SVG for a pose. */
function figureSvg(p, imp, showGround){
  let s = "";
  if(showGround !== false){
    s += '<line x1="8" y1="' + FIG_GROUND + '" x2="192" y2="' + FIG_GROUND +
         '" class="fground" stroke-width="2"/>';
  }
  s += implementSvg(imp, p);

  /* far-side limbs first, dimmer, so the near side reads as in front */
  if(p.kn2 && p.an2){
    s += '<path d="' + d([p.hp, p.kn2, p.an2]) + '" class="fleg ffar"/>';
    if(p.to2) s += '<path d="' + d([p.an2, p.to2]) + '" class="ffoot ffar"/>';
  }
  if(p.el2 && p.ha2){
    s += '<path d="' + d([p.sh, p.el2, p.ha2]) + '" class="farm ffar"/>';
  }

  s += '<path d="' + d([p.hp, p.kn, p.an]) + '" class="fleg"/>';
  s += '<path d="' + d([p.an, p.to]) + '" class="ffoot"/>';
  s += '<path d="' + d([p.sh, p.hp]) + '" class="ftorso"/>';
  s += '<path d="' + d([p.sh, p.el, p.ha]) + '" class="farm"/>';
  s += '<circle cx="' + p.hd[0].toFixed(1) + '" cy="' + p.hd[1].toFixed(1) + '" r="13" class="fhead"/>';
  return s;
}

function figureFrame(key, t){
  const A = POSES[key] || POSES.stand;
  return figureSvg(lerpPose(A.a, A.b, t), A.imp);
}
