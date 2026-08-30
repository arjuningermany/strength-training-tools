/* Strength tools - shared data library
   Made by Arjun - (c) 2026 Arjun - All rights reserved.
   Used by gym.html, home.html and plan.html so the numbers cannot drift apart. */

const LEVELS = [
  {lv:1, name:"Beginner",     col:"var(--good)"},
  {lv:2, name:"Intermediate", col:"var(--steel)"},
  {lv:3, name:"Advanced",     col:"var(--ember)"}
];

const FAMILIES = [
  {id:"squat",  name:"Squat",              mono:"knee dominant",   blurb:"Both feet down, knees and hips bending together, torso staying as upright as the bar position allows. This is the pattern that loads the quads hardest and teaches you to brace under a real weight."},
  {id:"hinge",  name:"Hinge",              mono:"hip dominant",    blurb:"The hips travel back and return, the spine holds its shape and does not do the moving. Trains the whole posterior chain, and it is the pattern most people fake by rounding into it instead of pushing the hips behind them."},
  {id:"single", name:"Single leg",          mono:"one side at a time", blurb:"Half the base, twice the balance demand, and no strong side hiding the weak one. Cheap on the spine relative to the load the leg actually feels, which is why it survives when the barbell patterns are irritated."},
  {id:"hpush",  name:"Horizontal push",    mono:"press away from the chest", blurb:"Chest, front delt and triceps working against a load moving away from the sternum. The shoulder tolerates this best when the elbows stay under the bar path rather than flared level with it."},
  {id:"vpush",  name:"Vertical push",      mono:"press overhead",  blurb:"Load travels past the head to a locked-out arm. Demands the most shoulder mobility of any pattern, and honestly reports whether your ribs stay down or your lower back does the reaching."},
  {id:"hpull",  name:"Horizontal pull",    mono:"row toward the torso", blurb:"The counterweight to all the pressing. Builds the mid-back and rear delt, and if it is missing from a programme you can usually read it in someone's posture."},
  {id:"vpull",  name:"Vertical pull",      mono:"pull from overhead", blurb:"Lats working from a stretched overhead position down to the ribs. The one pattern where most people cannot start at the top of the progression, and pretending otherwise just produces half reps."},
  {id:"core",   name:"Core and bracing",   mono:"resist, do not create", blurb:"Most useful core work is about refusing to move: not extending, not rotating, not folding sideways. Crunching has its place, but bracing is what protects the hinge and the squat."},
  {id:"iso",    name:"Isolation and accessory", mono:"one joint, one job", blurb:"Single-joint work exists because compounds under-serve certain muscles: side delts, biceps, calves, rear delts. It is not filler, it is where the direct volume for those muscles has to come from."}
];

/* lv: 1 beginner, 2 intermediate, 3 advanced
   pri: counts as a full direct set for that muscle
   sec: counts as half a set (the fractional method) */
const GYM = [

/* ---------------- SQUAT ---------------- */
{n:"Back squat (high bar)", f:"squat", kit:"Barbell", lv:2,
 pri:["Quads","Glutes"], sec:["Erectors","Adductors","Abs"],
 cues:["Bar sits on the shelf of the upper traps, not on bone.","Big breath into the belly, brace, then break at hips and knees together.","Drive the whole foot down and think of standing the floor away."],
 fault:"Rising onto the toes as the hips shoot back at the bottom, so the movement stops being a squat and becomes a bent-over lift the lower back has to rescue.",
 flag:"Sharp knee or lower back pain, or a bar path you cannot hold on the last rep, both mean the set is over. Do not chase depth you have no ankle or hip room for.",
 down:"Goblet squat", up:"Front squat", home:"Heels-elevated goblet squat",
 note:"The most efficient single lift for lower body strength and the one that punishes a poor brace fastest."},

{n:"Front squat", f:"squat", kit:"Barbell", lv:3,
 pri:["Quads"], sec:["Glutes","Erectors","Abs"],
 cues:["Bar on the front delts, fingers only guiding it, elbows high.","Elbows stay up the entire rep, dropping them dumps the bar.","Sit straight down between the feet, torso close to vertical."],
 fault:"Elbows collapsing on the way up so the bar rolls onto the wrists and the rep turns into a rounded pull.",
 flag:"Needs real wrist, elbow and thoracic mobility. If the rack position hurts your wrists, use straps or a cross-arm grip before adding load.",
 down:"Back squat (high bar)", up:"", home:"Heels-elevated goblet squat",
 note:"More quad, less lower back than the back squat, and it self-limits: if the position fails, you set the bar down instead of grinding."},

{n:"Goblet squat", f:"squat", kit:"Dumbbell", lv:1,
 pri:["Quads","Glutes"], sec:["Abs","Upper back"],
 cues:["Hold the bell at chest height, elbows tucked under it.","Let the elbows travel inside the knees at the bottom.","Keep the ribcage stacked over the pelvis, no leaning back."],
 fault:"Letting the weight drift away from the chest, which pulls the torso forward and turns it into a hinge.",
 flag:"",
 down:"Bodyweight squat", up:"Back squat (high bar)", home:"Goblet squat with dumbbell or backpack",
 note:"The best first loaded squat there is. The front-loaded weight teaches an upright torso without anyone having to cue it."},

{n:"Hack squat (machine)", f:"squat", kit:"Machine", lv:1,
 pri:["Quads"], sec:["Glutes"],
 cues:["Feet low on the platform and shoulder width for maximum quad.","Push the hips back into the pad and keep them there.","Control the descent, do not bounce out of the bottom."],
 fault:"Letting the lower back peel off the pad at depth, which is where the round happens.",
 flag:"The fixed path means your knees go where the machine says. If it pinches, change foot position rather than pushing through.",
 down:"Leg press", up:"", home:"Sissy squat",
 note:"Heavy quad work with the spine supported, which makes it the obvious substitute on a week when the back is irritated."},

{n:"Leg press", f:"squat", kit:"Machine", lv:1,
 pri:["Quads"], sec:["Glutes","Adductors"],
 cues:["Set the seat so you get depth without the pelvis tucking.","Feet flat, whole foot pressing, knees tracking over the toes.","Stop just short of locking the knees at the top."],
 fault:"Going so deep the hips tuck under and the lumbar spine rounds against the pad under full load.",
 flag:"Do not lock out hard and do not let the sled slam back onto the stops with your knees straight.",
 down:"", up:"Hack squat (machine)", home:"Banded squat",
 note:"Very easy to load and very easy to recover from. A sane place to put quad volume when the free-weight squats are already taxing you."},

{n:"Machine squat (Smith or pendulum)", f:"squat", kit:"Machine", lv:1,
 pri:["Quads","Glutes"], sec:["Abs"],
 cues:["Feet slightly ahead of the hips so the fixed path suits your leverage.","Full foot pressure, no rolling onto the toes.","Set the safeties so a failed rep is a non-event."],
 fault:"Fighting the machine's path instead of adjusting foot position until it stops fighting you.",
 flag:"A fixed bar path removes your ability to self-correct. If a joint complains, move your feet rather than repeating the rep.",
 down:"Leg press", up:"Back squat (high bar)", home:"Bodyweight squat",
 note:"The stability lets you train much closer to failure than you safely could with a free bar."},

/* ---------------- HINGE ---------------- */
{n:"Conventional deadlift", f:"hinge", kit:"Barbell", lv:3,
 pri:["Glutes","Hamstrings","Erectors"], sec:["Quads","Lats","Upper back","Forearms"],
 cues:["Bar over mid-foot, shins nearly touching before you pull.","Pull the slack out of the bar and set the back before anything leaves the floor.","Push the floor away and finish by squeezing the glutes, not by leaning back."],
 fault:"Hips rising first so the bar drifts forward and the back rounds under load.",
 flag:"The highest-consequence lift in the room for the lower back. Stop the set the moment your back position changes, and never fix a form breakdown by adding one more rep.",
 down:"Trap bar deadlift", up:"", home:"Dumbbell Romanian deadlift",
 note:"Enormous strength stimulus, expensive to recover from. Most people need less of it than they think and more of the variants below."},

{n:"Trap bar deadlift", f:"hinge", kit:"Barbell", lv:2,
 pri:["Glutes","Quads","Erectors"], sec:["Hamstrings","Upper back","Forearms"],
 cues:["Stand in the middle of the frame, handles beside the mid-foot.","Chest up, take the weight of the bar before you move it.","Stand up tall, do not shrug at the top."],
 fault:"Treating it as a squat and letting the knees drift so far forward the hinge disappears.",
 flag:"Same lower back caution as the conventional pull, though the neutral handles and higher start make it more forgiving.",
 down:"Romanian deadlift", up:"Conventional deadlift", home:"Backpack good morning",
 note:"Most of the deadlift benefit, less demand on hip and hamstring length, easier to keep a flat back. A reasonable default rather than a compromise."},

{n:"Romanian deadlift", f:"hinge", kit:"Barbell", lv:2,
 pri:["Hamstrings","Glutes"], sec:["Erectors","Lats","Forearms"],
 cues:["Start standing, soft knees, then push the hips straight back.","Bar stays in contact with the thighs the whole way down.","Descend only as far as the hamstrings stay loaded and the back stays flat."],
 fault:"Turning it into a squat by bending the knees more as the bar drops, which unloads the hamstrings entirely.",
 flag:"Chasing floor-level depth with a rounded back is where hinge injuries come from. Range is set by your hamstrings, not by the plates.",
 down:"Hip thrust", up:"Conventional deadlift", home:"Dumbbell Romanian deadlift",
 note:"The best hamstring builder that also trains the hinge, because the hamstrings work at long length throughout."},

{n:"Hip thrust", f:"hinge", kit:"Barbell", lv:1,
 pri:["Glutes"], sec:["Hamstrings","Quads"],
 cues:["Shoulder blades on the bench, bar over the hip crease with a pad.","Chin tucked, ribs down, drive through the heels.","Finish level, not arched, and pause where the glute is hardest."],
 fault:"Overextending the lower back at the top instead of finishing with the pelvis, which turns a glute exercise into a lumbar one.",
 flag:"If you feel it in the lower back rather than the glutes, you are hyperextending. Reduce range and keep the ribcage down.",
 down:"Glute bridge", up:"", home:"Hip thrust on a couch or bench",
 note:"Loads the glutes in the shortened position, which the hinge patterns do not. Good complement, poor substitute."},

{n:"45 degree back extension", f:"hinge", kit:"Bodyweight or plate", lv:1,
 pri:["Erectors","Glutes"], sec:["Hamstrings"],
 cues:["Pads just below the hip crease so the hips can move freely.","Round down under control, then extend to a straight line and stop.","Add a plate at the chest once bodyweight sets pass 15 clean reps."],
 fault:"Swinging up into a big arch at the top and calling that the finish.",
 flag:"Extending well past neutral under load compresses the lumbar spine for no extra benefit. Stop at straight.",
 down:"Glute bridge", up:"Good morning", home:"Prone Y-T-W raises",
 note:"Direct erector work, which nearly every programme is short on and which pays off in the squat and deadlift."},

{n:"Seated leg curl", f:"hinge", kit:"Machine", lv:1,
 pri:["Hamstrings"], sec:["Calves"],
 cues:["Hips fully back in the seat, thigh pad snug so you cannot lift off.","Curl to a hard squeeze, then lower slowly to full length.","Stop the eccentric where the machine stops, not where gravity takes it."],
 fault:"Letting the weight snap back to the start, which throws away the most useful half of the rep.",
 flag:"",
 down:"", up:"Nordic hamstring curl", home:"Sliding towel leg curl",
 note:"Trains the hamstrings with the hip flexed, which produces more growth than the lying version. Worth having alongside an RDL, not instead of."},

{n:"Good morning", f:"hinge", kit:"Barbell", lv:3,
 pri:["Hamstrings","Erectors"], sec:["Glutes"],
 cues:["Light bar on the back, much lighter than your squat.","Hips back, chest travelling forward, spine rigid.","Stop at the point where the back would round, not lower."],
 fault:"Loading it like a squat and folding at the spine rather than the hips.",
 flag:"High shear on the lumbar spine with a long lever. Not a lift to take near failure, and not a lift to learn heavy.",
 down:"Romanian deadlift", up:"", home:"Backpack good morning",
 note:"Excellent at teaching the hinge under an uncomfortable lever. Keep the reps moderate and the load humble."},

{n:"Kettlebell swing", f:"hinge", kit:"Kettlebell", lv:2,
 pri:["Glutes","Hamstrings"], sec:["Erectors","Abs","Upper back"],
 cues:["Hike the bell back between the legs like a snap pass.","Snap the hips and let the arms be rope, not lever.","Bell floats to chest height, no higher, and no squatting under it."],
 fault:"Lifting the bell with the shoulders and squatting instead of hinging, which produces a tiring exercise that trains nothing in particular.",
 flag:"Learn the hinge with an RDL first. A fast pattern with a bad shape just makes the bad shape faster.",
 down:"Romanian deadlift", up:"", home:"Band pull-through",
 note:"Trains the hinge at speed and drives the heart rate. Conditioning that happens to be a hinge, rather than strength work."},

/* ---------------- SINGLE LEG ---------------- */
{n:"Bulgarian split squat", f:"single", kit:"Dumbbell", lv:2,
 pri:["Quads","Glutes"], sec:["Adductors","Hamstrings"],
 cues:["Rear foot on a bench, front foot far enough forward to sit straight down.","Drop the back knee toward the floor, torso upright for quad or leaned for glute.","Drive up through the front foot without pushing off the back toe."],
 fault:"Standing too close to the bench so the front knee jams forward and the range collapses.",
 flag:"Take the first sessions light. The soreness from this one is out of all proportion to the load.",
 down:"Reverse lunge", up:"", home:"Bulgarian split squat using a couch",
 note:"Arguably the highest return per kilogram in the lower body. Brutal, spine-friendly, and it exposes side to side differences immediately."},

{n:"Walking lunge", f:"single", kit:"Dumbbell", lv:1,
 pri:["Quads","Glutes"], sec:["Hamstrings","Adductors","Abs"],
 cues:["Long enough stride that the front shin stays near vertical.","Torso tall, weight into the front heel and mid-foot.","Step through rather than stepping back up."],
 fault:"Short choppy steps that keep all the work on the knee and none on the hip.",
 flag:"",
 down:"Step-up", up:"Bulgarian split squat", home:"Reverse lunge",
 note:"Good general leg volume, and the walking version teaches you to control the descent onto a moving base."},

{n:"Reverse lunge", f:"single", kit:"Dumbbell", lv:1,
 pri:["Quads","Glutes"], sec:["Hamstrings","Abs"],
 cues:["Step back and lower the knee under control, do not drop onto it.","Front shin stays close to vertical, weight in the front foot.","Push the floor away with the front leg to return."],
 fault:"Falling backwards into the rep so the front leg never has to control the descent.",
 flag:"",
 down:"Step-up", up:"Bulgarian split squat", home:"Reverse lunge",
 note:"Kinder on the front knee than the forward lunge, which makes it the default single-leg starting point."},

{n:"Step-up", f:"single", kit:"Dumbbell", lv:1,
 pri:["Quads","Glutes"], sec:["Hamstrings","Calves"],
 cues:["Box height where the working thigh starts roughly parallel.","Whole foot on the box, no toes hanging off the edge.","Stand up with the top leg only, do not push off the bottom foot."],
 fault:"Bouncing off the trailing foot, which quietly removes most of the exercise.",
 flag:"",
 down:"", up:"Bulgarian split squat", home:"Step-up on a chair",
 note:"The easiest single-leg pattern to load safely and the easiest to cheat. Watch the trailing foot."},

{n:"Single-leg Romanian deadlift", f:"single", kit:"Dumbbell", lv:2,
 pri:["Hamstrings","Glutes"], sec:["Erectors","Abs"],
 cues:["Stand on one leg, free leg extending straight behind as the torso lowers.","Hips stay square, do not let the free hip open to the ceiling.","Go only as low as the standing hamstring stays loaded."],
 fault:"Rotating the pelvis open, which converts a hamstring exercise into a balance trick.",
 flag:"",
 down:"Romanian deadlift", up:"", home:"Single-leg Romanian deadlift with dumbbell",
 note:"Hamstring work plus the anti-rotation demand of standing on one leg. Load will stay light and that is fine."},

{n:"Nordic hamstring curl", f:"single", kit:"Bodyweight", lv:3,
 pri:["Hamstrings"], sec:["Glutes","Calves"],
 cues:["Ankles pinned, knees padded, hips held straight throughout.","Lower as slowly as you can control, fighting the whole way.","Catch with the hands and push back up until you can do the full range."],
 fault:"Hinging at the hips to shorten the lever, which is the body being clever and the hamstrings getting nothing.",
 flag:"Expect serious soreness from the first sessions. Start with a very small range and few reps. Not a lift to take to failure early.",
 down:"Sliding towel leg curl", up:"", home:"Assisted Nordic curl",
 note:"The most consistently supported exercise in the literature for reducing hamstring injury risk, and it needs no equipment beyond something to hook your heels under."},

/* ---------------- HORIZONTAL PUSH ---------------- */
{n:"Barbell bench press", f:"hpush", kit:"Barbell", lv:2,
 pri:["Chest","Triceps","Front delts"], sec:["Abs"],
 cues:["Shoulder blades pulled down and back, chest up, feet planted.","Bar lands at the lower chest with the elbows at roughly 45 to 60 degrees.","Press slightly back toward the face, not straight up off the sternum."],
 fault:"Flaring the elbows level with the bar, which puts the shoulder in its least tolerant position under the heaviest load.",
 flag:"Use a spotter or the safeties, every time. A failed bench with the bar on your chest is the one gym accident that genuinely hurts people.",
 down:"Dumbbell bench press", up:"", home:"Feet-elevated push-up",
 note:"Best pressing strength builder. The dumbbell version is often the better chest builder because of the range at the bottom."},

{n:"Dumbbell bench press", f:"hpush", kit:"Dumbbell", lv:1,
 pri:["Chest","Triceps","Front delts"], sec:[],
 cues:["Shoulder blades set, wrists stacked over the elbows.","Lower until you feel the chest at length, roughly level with the torso.","Press up and slightly together without clashing the bells."],
 fault:"Turning it into a fly by letting the elbows drift wide and the wrists roll outward.",
 flag:"Getting heavy dumbbells into position is the risky part. Sit, kick them up one at a time, and drop them to the side rather than lowering them to your chest at the end.",
 down:"Machine chest press", up:"Barbell bench press", home:"Dumbbell floor press",
 note:"More range at the stretched end than a barbell allows, and each side has to carry itself."},

{n:"Incline dumbbell press", f:"hpush", kit:"Dumbbell", lv:1,
 pri:["Chest","Front delts"], sec:["Triceps"],
 cues:["Bench at 30 to 45 degrees, higher than that and it becomes a shoulder press.","Elbows tucked in slightly from horizontal.","Lower under control to a real stretch across the upper chest."],
 fault:"Setting the bench too steep, so the front delt takes over and the upper chest gets very little.",
 flag:"",
 down:"Machine chest press", up:"", home:"Dumbbell incline press on stairs",
 note:"The upper chest is not well served by flat pressing. This is where that volume comes from."},

{n:"Machine chest press", f:"hpush", kit:"Machine", lv:1,
 pri:["Chest","Triceps"], sec:["Front delts"],
 cues:["Seat height so the handles sit at lower chest level.","Back against the pad, shoulder blades down.","Full range, controlled return, no bouncing off the stack."],
 fault:"Setting the seat too low so you press upward from the belly and lose the chest.",
 flag:"",
 down:"", up:"Dumbbell bench press", home:"Band chest press",
 note:"Stability means you can honestly train to one or two reps in reserve without needing a spotter."},

{n:"Weighted dip", f:"hpush", kit:"Bodyweight plus belt", lv:3,
 pri:["Chest","Triceps"], sec:["Front delts","Abs"],
 cues:["Lean the torso forward for chest, stay upright for triceps.","Descend until the upper arm is roughly level with the torso.","Shoulders stay down, do not let them shrug up to the ears at the bottom."],
 fault:"Dropping far below a comfortable depth and letting the shoulders roll forward at the bottom.",
 flag:"Dips punish existing shoulder problems. If the front of the shoulder pinches at depth, cut the range rather than working through it.",
 down:"Machine chest press", up:"", home:"Chair or parallette dip",
 note:"One of the few bodyweight presses that scales indefinitely with added load."},

{n:"Cable fly", acc:true, f:"hpush", kit:"Cable", lv:1,
 pri:["Chest"], sec:["Front delts"],
 cues:["Slight elbow bend held constant, the movement happens at the shoulder.","Set the pulleys so tension is highest with the arms back and open.","Bring the hands together and squeeze, then return to a full stretch."],
 fault:"Turning it into a press by bending and extending the elbows.",
 flag:"",
 down:"", up:"", home:"Band chest fly",
 note:"Loads the chest in the stretched position, where the growth evidence is strongest, and cables keep tension there better than dumbbells do."},

/* ---------------- VERTICAL PUSH ---------------- */
{n:"Standing overhead press", f:"vpush", kit:"Barbell", lv:2,
 pri:["Front delts","Triceps"], sec:["Side delts","Abs","Upper back"],
 cues:["Bar on the front delts, elbows just in front of the bar.","Brace hard, glutes tight, ribs down before the bar moves.","Move the head back out of the way and finish with the bar over the ears."],
 fault:"Leaning back into a standing incline press because the shoulders cannot get overhead.",
 flag:"If you cannot reach overhead without arching the lower back, fix that first. Pressing into a big lumbar arch under load is the main way this lift hurts people.",
 down:"Seated dumbbell shoulder press", up:"", home:"Pike push-up",
 note:"The most honest full-body test of bracing in the gym. Progress is slow and that is normal."},

{n:"Seated dumbbell shoulder press", f:"vpush", kit:"Dumbbell", lv:1,
 pri:["Front delts","Triceps"], sec:["Side delts"],
 cues:["Back supported, ribs down against the pad.","Elbows slightly in front of the torso, not straight out to the sides.","Press until the arms are straight, lower to about ear level."],
 fault:"Arching off the bench to squeeze out reps that the shoulders cannot make.",
 flag:"",
 down:"Machine shoulder press", up:"Standing overhead press", home:"Dumbbell shoulder press",
 note:"Removes the bracing demand so the shoulders get the stimulus. Good pairing with a standing press rather than a rival to it."},

{n:"Machine shoulder press", f:"vpush", kit:"Machine", lv:1,
 pri:["Front delts","Triceps"], sec:["Side delts"],
 cues:["Seat set so the handles start at shoulder height.","Full lockout, controlled return to the bottom stop.","Keep the lower back in contact with the pad."],
 fault:"Half reps at the top because the seat is set too low.",
 flag:"",
 down:"", up:"Seated dumbbell shoulder press", home:"Band overhead press",
 note:"The safest place to take overhead pressing close to failure."},

{n:"Landmine press", f:"vpush", kit:"Barbell in a landmine", lv:1,
 pri:["Front delts","Triceps"], sec:["Chest","Abs"],
 cues:["Half kneeling or standing, bar held at the shoulder.","Press up and forward along the natural arc of the bar.","Ribs stay down, no leaning back to help."],
 fault:"Letting the torso rotate to generate the press instead of the shoulder doing it.",
 flag:"",
 down:"", up:"Standing overhead press", home:"Band overhead press",
 note:"The arc sits between a bench and an overhead press, which makes it the go-to when full overhead range is not available or not comfortable."},

/* ---------------- HORIZONTAL PULL ---------------- */
{n:"Barbell row", f:"hpull", kit:"Barbell", lv:2,
 pri:["Upper back","Lats"], sec:["Biceps","Rear delts","Erectors","Forearms"],
 cues:["Hinge to roughly 45 degrees or lower and hold that torso angle.","Pull the bar to the lower ribs, elbows past the torso.","Lower fully and let the lats stretch before the next rep."],
 fault:"Standing up a little on every rep so the torso does the lifting rather than the back.",
 flag:"The unsupported torso means the erectors fatigue before the back does. When your position starts rising, the set is finished.",
 down:"Chest-supported row", up:"", home:"Table inverted row",
 note:"Big general back builder, but the position cost is real. A chest-supported row gives you cleaner back stimulus per unit of fatigue."},

{n:"Single-arm dumbbell row", f:"hpull", kit:"Dumbbell", lv:1,
 pri:["Lats","Upper back"], sec:["Biceps","Rear delts","Forearms"],
 cues:["Torso roughly parallel to the floor, braced on a bench.","Let the arm hang and the shoulder blade travel forward at the bottom.","Pull to the hip, not to the shoulder, elbow close to the ribs."],
 fault:"Twisting the torso to throw the weight up, which trains rotation instead of the lat.",
 flag:"",
 down:"Seated cable row", up:"", home:"Dumbbell single-arm row",
 note:"Full range, one side at a time, easy to load. Very hard to do badly once the torso is supported."},

{n:"Chest-supported row", f:"hpull", kit:"Machine or incline bench", lv:1,
 pri:["Upper back","Lats"], sec:["Rear delts","Biceps"],
 cues:["Chest into the pad so the lower back cannot contribute.","Pull the elbows back and slightly down, squeeze the blades together.","Return to a full stretch each rep."],
 fault:"Peeling the chest off the pad at the top to get another few centimetres.",
 flag:"",
 down:"Seated cable row", up:"Barbell row", home:"Dumbbell chest-supported row",
 note:"The highest back stimulus per unit of systemic fatigue of any row. If you only keep one, keep this."},

{n:"Seated cable row", f:"hpull", kit:"Cable", lv:1,
 pri:["Upper back","Lats"], sec:["Biceps","Rear delts","Forearms"],
 cues:["Sit tall, slight forward lean at the stretch, no big rocking.","Pull to the navel, elbows brushing the ribs.","Let the arms extend fully and the shoulder blades travel forward."],
 fault:"Rowing with the torso, leaning back 30 degrees on every rep.",
 flag:"",
 down:"", up:"Chest-supported row", home:"Band row",
 note:"Constant tension and easy to load in small jumps, which makes it a good place to run a strict double progression."},

{n:"Face pull", acc:true, f:"hpull", kit:"Cable", lv:1,
 pri:["Rear delts","Upper back"], sec:[],
 cues:["Rope set at roughly face height, arms straight to start.","Pull the rope apart toward the forehead, elbows high.","Finish with the hands beside the ears and the shoulder blades together."],
 fault:"Going too heavy so it becomes a high row with the biceps doing the work.",
 flag:"",
 down:"", up:"", home:"Band face pull",
 note:"Cheap insurance for shoulders that get a lot of pressing. Keep it light and do a lot of reps."},

{n:"Inverted row", f:"hpull", kit:"Bar or rings", lv:1,
 pri:["Upper back","Lats"], sec:["Biceps","Rear delts","Abs"],
 cues:["Body in one straight line from heel to head, ribs down.","Pull the chest to the bar, elbows back past the torso.","Lower to a full hang without letting the hips sag."],
 fault:"Letting the hips drop so the body bends and the range shortens.",
 flag:"",
 down:"", up:"Barbell row", home:"Table inverted row",
 note:"Scales by changing your body angle, which means it works for a complete beginner and still challenges an advanced lifter at rings height."},

/* ---------------- VERTICAL PULL ---------------- */
{n:"Pull-up", f:"vpull", kit:"Bar", lv:2,
 pri:["Lats","Upper back"], sec:["Biceps","Rear delts","Abs","Forearms"],
 cues:["Grip just outside shoulder width, palms forward.","Start from a dead hang and pull the elbows down to the ribs.","Chin clears the bar, then lower all the way under control."],
 fault:"Kipping the hips to generate the pull and stopping short of full extension at the bottom.",
 flag:"If you cannot do five clean reps, use assistance rather than half reps. Partial-range pull-ups build very little.",
 down:"Assisted pull-up", up:"", home:"Band-assisted pull-up",
 note:"The best single lat exercise there is, and the one people most often do badly out of impatience."},

{n:"Chin-up", f:"vpull", kit:"Bar", lv:2,
 pri:["Lats","Biceps"], sec:["Upper back","Abs","Forearms"],
 cues:["Palms facing you, hands about shoulder width.","Pull the chest toward the bar rather than the chin over it.","Full hang at the bottom every rep."],
 fault:"Shortening the bottom range because the biceps are the limiting factor.",
 flag:"Supinated grip loads the elbow tendons more than a pull-up. If the inside of the elbow starts complaining, rotate toward a neutral grip.",
 down:"Assisted pull-up", up:"", home:"Doorway bar chin-up",
 note:"More biceps, usually a few more reps available. Alternating chin-ups and pull-ups across the week is a reasonable default."},

{n:"Lat pulldown", f:"vpull", kit:"Machine", lv:1,
 pri:["Lats","Upper back"], sec:["Biceps","Rear delts"],
 cues:["Thighs pinned, slight backward lean held constant.","Pull the bar to the collarbone, elbows driving down.","Let the arms extend fully and the shoulders rise at the top."],
 fault:"Leaning back further and further so it turns into a row.",
 flag:"",
 down:"", up:"Pull-up", home:"Kneeling band lat pulldown",
 note:"Lets you train the vertical pull with real volume and real proximity to failure before your pull-ups can do that."},

{n:"Assisted pull-up", f:"vpull", kit:"Machine or band", lv:1,
 pri:["Lats","Upper back"], sec:["Biceps","Abs"],
 cues:["Take the least assistance that still allows a full range set.","Same technique as a pull-up, dead hang to chin over bar.","Reduce the assistance before you add reps."],
 fault:"Using so much assistance that the set never gets close to hard.",
 flag:"",
 down:"Lat pulldown", up:"Pull-up", home:"Band-assisted pull-up",
 note:"The honest route to a first pull-up: full range, gradually less help, rather than years of chin-height struggling."},

{n:"Straight-arm pulldown", acc:true, f:"vpull", kit:"Cable", lv:1,
 pri:["Lats"], sec:["Abs","Triceps"],
 cues:["Arms nearly straight, slight hinge at the hips.","Drive the hands down in an arc to the thighs.","Feel the lat lengthen fully as the arms return overhead."],
 fault:"Bending the elbows and turning it into a triceps pushdown.",
 flag:"",
 down:"", up:"", home:"Towel isometric lat pull",
 note:"Isolates the lat without the biceps as the weak link, useful when the elbows are already carrying a lot of pulling volume."},

/* ---------------- CORE ---------------- */
{n:"Plank", f:"core", kit:"Bodyweight", lv:1,
 pri:["Abs"], sec:["Obliques","Front delts","Glutes"],
 cues:["Elbows under shoulders, one straight line heel to head.","Tuck the pelvis slightly and squeeze the glutes.","Breathe normally, do not hold your breath."],
 fault:"Sagging the hips into the lower back and holding the position for time rather than tension.",
 flag:"",
 down:"", up:"Ab wheel rollout", home:"Long-lever plank",
 note:"Once you can hold 45 seconds properly, add difficulty by lengthening the lever rather than adding minutes."},

{n:"Dead bug", f:"core", kit:"Bodyweight", lv:1,
 pri:["Abs"], sec:["Obliques"],
 cues:["Lower back flat against the floor and kept there.","Extend one arm and the opposite leg slowly.","Return only when the back is about to lift."],
 fault:"Letting the lower back arch as the limbs extend, which is the exact thing the exercise is meant to prevent.",
 flag:"",
 down:"", up:"Hanging leg raise", home:"Dead bug",
 note:"Teaches the brace that protects the hinge, and it is nearly impossible to get hurt doing."},

{n:"Pallof press", f:"core", kit:"Cable or band", lv:1,
 pri:["Obliques","Abs"], sec:["Front delts"],
 cues:["Stand side on to the cable, hands at the sternum.","Press straight out and resist the pull toward the stack.","Hold at full extension where the rotational demand peaks."],
 fault:"Letting the torso rotate toward the cable, which is the load winning.",
 flag:"",
 down:"", up:"", home:"Band Pallof press",
 note:"The clearest anti-rotation exercise there is, and it transfers directly to carrying and single-leg work."},

{n:"Hanging leg raise", f:"core", kit:"Bar", lv:2,
 pri:["Abs"], sec:["Obliques","Lats","Forearms"],
 cues:["Hang with the shoulders active, not fully relaxed.","Curl the pelvis under as the legs rise, do not just lift the hips.","Lower slowly and stop the swing before the next rep."],
 fault:"Swinging the legs up with momentum and no pelvic tilt, which trains the hip flexors and not much else.",
 flag:"",
 down:"Dead bug", up:"", home:"Reverse crunch",
 note:"Bent knees first, straight legs later. The pelvic curl is the whole exercise."},

{n:"Ab wheel rollout", f:"core", kit:"Ab wheel", lv:3,
 pri:["Abs"], sec:["Obliques","Lats","Front delts"],
 cues:["Start from the knees, pelvis tucked, ribs down.","Roll out only as far as you can hold the lower back flat.","Pull back with the abs, not by hinging at the hips."],
 fault:"Rolling out past your control so the lower back arches and takes the load.",
 flag:"If you feel the rollout in the lower back rather than the abs, you have gone too far. Shorten the range immediately.",
 down:"Plank", up:"", home:"Sliding towel rollout",
 note:"The strongest anti-extension exercise available. Range is the progression, never speed."},

{n:"Suitcase carry", f:"core", kit:"Dumbbell or kettlebell", lv:1,
 pri:["Obliques","Forearms"], sec:["Abs","Upper back","Glutes"],
 cues:["One heavy bell, walk tall, shoulders level.","Resist the sideways lean the whole distance.","Switch sides and match the distance exactly."],
 fault:"Leaning away from the weight to counterbalance, which removes the anti-lateral-flexion work.",
 flag:"",
 down:"", up:"", home:"Suitcase carry with dumbbell",
 note:"Grip, obliques and posture in one, and it costs nothing to recover from. Excellent way to end a session."},

{n:"Cable crunch", f:"core", kit:"Cable", lv:1,
 pri:["Abs"], sec:["Obliques"],
 cues:["Kneel facing the stack, rope beside the head.","Flex the spine down toward the thighs, hips staying still.","Return under control to a light stretch."],
 fault:"Hinging at the hips instead of flexing the spine, so the abs never shorten.",
 flag:"",
 down:"", up:"", home:"Reverse crunch",
 note:"The one loadable spinal flexion exercise worth programming, because you can genuinely progress the weight."},

/* ---------------- ISOLATION ---------------- */
{n:"Lateral raise", f:"iso", kit:"Dumbbell or cable", lv:1,
 pri:["Side delts"], sec:["Upper back"],
 cues:["Slight forward lean, elbows very slightly bent and fixed.","Lead with the elbows out to shoulder height, no higher.","Lower slowly, the last third is where the side delt works hardest."],
 fault:"Swinging heavy dumbbells with the traps and calling the momentum a rep.",
 flag:"",
 down:"", up:"", home:"Band or dumbbell lateral raise",
 note:"Side delts get almost nothing from pressing. If you want shoulder width, this is where it comes from, and it wants high reps and light weight."},

{n:"Reverse pec deck or rear-delt fly", f:"iso", kit:"Machine or dumbbell", lv:1,
 pri:["Rear delts"], sec:["Upper back"],
 cues:["Arms nearly straight, moving in a wide arc.","Think of pulling the hands apart, not back.","Stop when the arms reach the line of the shoulders."],
 fault:"Bending the elbows and rowing, which hands the work to the mid-back.",
 flag:"",
 down:"", up:"", home:"Band face pull",
 note:"The rear delt is a small muscle with a big effect on how a back looks and how a shoulder feels. Cheap volume, take it."},

{n:"Dumbbell or EZ-bar curl", f:"iso", kit:"Dumbbell or barbell", lv:1,
 pri:["Biceps"], sec:["Forearms"],
 cues:["Elbows pinned at the sides, no swinging at the shoulder.","Curl to a hard squeeze, then lower all the way to straight.","Keep the wrists neutral, not curled back."],
 fault:"Using the lower back and hips to launch the weight, then dropping it back down.",
 flag:"",
 down:"", up:"", home:"Dumbbell or band curl",
 note:"Rows and pull-ups train the biceps, but not through their full range. Direct curls are how the gap gets filled."},

{n:"Incline or preacher curl", f:"iso", kit:"Dumbbell", lv:1,
 pri:["Biceps"], sec:["Forearms"],
 cues:["Chest on an incline bench, arms hanging behind the torso.","Curl from a full stretch, no shoulder movement.","Lower until the arm is completely straight."],
 fault:"Cutting the bottom range short, which is the whole reason to use this version.",
 flag:"Full stretch under load is demanding on the elbow. Start lighter than your standing curl.",
 down:"Dumbbell or EZ-bar curl", up:"", home:"Dumbbell or band curl",
 note:"Loads the biceps at long length, which the current evidence favours for growth. Painful in the good way."},

{n:"Overhead triceps extension", f:"iso", kit:"Cable or dumbbell", lv:1,
 pri:["Triceps"], sec:[],
 cues:["Upper arms beside the ears and staying there.","Lower until the triceps are fully stretched behind the head.","Extend to straight without letting the elbows drift out."],
 fault:"Letting the elbows travel forward so the shoulder does half the work.",
 flag:"If the elbows ache, reduce the range at the stretched end before reducing the load.",
 down:"Triceps pushdown", up:"", home:"Dumbbell or band overhead extension",
 note:"The overhead position trains the long head of the triceps at length, which pushdowns cannot reach."},

{n:"Triceps pushdown", f:"iso", kit:"Cable", lv:1,
 pri:["Triceps"], sec:[],
 cues:["Elbows at the sides, torso still.","Extend to straight and squeeze, then return to about 90 degrees.","No leaning into the bar to add body weight."],
 fault:"Turning it into a press by hinging the torso forward on every rep.",
 flag:"",
 down:"", up:"Overhead triceps extension", home:"Band pushdown",
 note:"Easy to load in small increments and easy to take close to failure. Good partner to an overhead version, not a replacement."},

{n:"Leg extension", f:"iso", kit:"Machine", lv:1,
 pri:["Quads"], sec:[],
 cues:["Knee joint lined up with the machine pivot.","Extend to straight and pause briefly.","Lower slowly through the full range."],
 fault:"Swinging the weight up with a hip thrust off the seat.",
 flag:"Heavy loading at full extension can irritate the kneecap. If it pinches, reduce load and stop just short of lockout.",
 down:"", up:"", home:"Sissy squat",
 note:"The only way to train the quads without the hips helping, and the rectus femoris in particular needs it."},

{n:"Standing calf raise", f:"iso", kit:"Machine or dumbbell", lv:1,
 pri:["Calves"], sec:[],
 cues:["Balls of the feet on the edge, heels free to drop.","Lower until the calf is fully stretched, pause there.","Rise to a full contraction, pause, then lower slowly."],
 fault:"Bouncing through short reps with the Achilles doing the work instead of the muscle.",
 flag:"",
 down:"", up:"", home:"Single-leg calf raise off a step",
 note:"Calves respond to full range and pauses far more than to load. Two seconds at the bottom changes the exercise."},

{n:"Seated calf raise", f:"iso", kit:"Machine", lv:1,
 pri:["Calves"], sec:[],
 cues:["Knees bent to roughly 90 degrees under the pad.","Full stretch at the bottom, full contraction at the top.","Slow tempo, no bouncing."],
 fault:"Partial reps with heavy weight, which is the default in most gyms.",
 flag:"",
 down:"", up:"", home:"Single-leg calf raise off a step",
 note:"The bent knee shortens the gastrocnemius, so this version biases the soleus, which standing work under-trains."}

];

/* tier: 0 nothing at all, 1 bands and small kit, 2 dumbbells or loadable weight */
const TIERS = [
  {t:0, name:"Nothing at all", mono:"floor, wall, chair", col:"var(--good)"},
  {t:1, name:"Bands and small kit", mono:"bands, bar, towel", col:"var(--steel)"},
  {t:2, name:"Dumbbells", mono:"loadable weight", col:"var(--ember)"}
];

const HOME = [

/* ---------------- SQUAT ---------------- */
{n:"Bodyweight squat", f:"squat", tier:0, kit:"Nothing", lv:1,
 pri:["Quads","Glutes"], sec:["Adductors","Abs"],
 cues:["Feet about shoulder width, toes turned out slightly.","Sit down between the feet, chest staying up.","Whole foot pressing, knees tracking over the toes."],
 fault:"Heels lifting and the torso folding forward, usually an ankle range problem rather than a strength one.",
 flag:"",
 easier:"Squat down to a chair and stand back up", harder:"Slow the descent to four seconds, then move to Cossack or sissy squats",
 forr:"Back squat"},

{n:"Tempo squat", f:"squat", tier:0, kit:"Nothing", lv:1,
 pri:["Quads","Glutes"], sec:["Adductors","Abs"],
 cues:["Four seconds down, one second pause at the bottom, normal speed up.","Hold the bottom without relaxing into the joints.","Count out loud so the tempo does not quietly shorten."],
 fault:"Speeding up the descent as fatigue arrives, which is exactly when the tempo matters most.",
 flag:"",
 easier:"Bodyweight squat", harder:"Cossack squat",
 forr:"Back squat"},

{n:"Cossack squat", f:"squat", tier:0, kit:"Nothing", lv:2,
 pri:["Quads","Adductors"], sec:["Glutes","Hamstrings"],
 cues:["Wide stance, shift the weight onto one bent leg.","Other leg stays straight with the toes up.","Keep the heel of the working leg down throughout."],
 fault:"Rising onto the toes of the working leg, which loses both depth and the adductor stretch.",
 flag:"Deep adductor stretch under load. Ease into the range over several sessions rather than dropping straight to the floor.",
 easier:"Hold a doorframe for balance and use a partial range", harder:"Hold a dumbbell or backpack at the chest",
 forr:"Front squat"},

{n:"Sissy squat", f:"squat", tier:0, kit:"Nothing", lv:3,
 pri:["Quads"], sec:["Abs"],
 cues:["Hold a doorframe, knees travel forward as the hips stay extended.","Lean back so hip and knee form one straight line.","Rise by extending the knees only."],
 fault:"Sitting the hips back, which turns it into a squat and takes the tension off the quads.",
 flag:"Very high load on the knee at full flexion. Build the range slowly and skip it entirely if you have current knee pain.",
 easier:"Reduce the lean and hold on more", harder:"Reduce hand support until it is unassisted",
 forr:"Leg extension"},

{n:"Banded squat", f:"squat", tier:1, kit:"Loop band", lv:1,
 pri:["Quads","Glutes"], sec:["Adductors"],
 cues:["Band under the feet and over the shoulders, or looped above the knees.","Tension increases as you stand, so drive hard through the top.","Keep the knees pushing out against a knee-level band."],
 fault:"Letting the band pull the knees inward on the way up.",
 flag:"",
 easier:"Bodyweight squat", harder:"Double the band or add a slow eccentric",
 forr:"Back squat"},

{n:"Goblet squat with dumbbell or backpack", f:"squat", tier:2, kit:"Dumbbell or loaded backpack", lv:1,
 pri:["Quads","Glutes"], sec:["Abs","Upper back"],
 cues:["Hold the weight at chest height, elbows under it.","Sit straight down, elbows travelling inside the knees.","Ribs stacked over the pelvis, no leaning back."],
 fault:"Letting the load drift away from the chest, which pulls the torso forward.",
 flag:"",
 easier:"Bodyweight squat", harder:"Elevate the heels on a book to increase depth and quad demand",
 forr:"Goblet squat"},

{n:"Heels-elevated goblet squat", f:"squat", tier:2, kit:"Dumbbell plus a book", lv:2,
 pri:["Quads"], sec:["Glutes","Abs"],
 cues:["Heels on a two to four centimetre riser.","Torso stays vertical, knees travel well forward.","Descend to full depth, pause, drive up."],
 fault:"Using the riser and still folding forward, which wastes the whole point of the setup.",
 flag:"",
 easier:"Goblet squat with dumbbell or backpack", harder:"Slow tempo and a pause at the bottom",
 forr:"Front squat"},

/* ---------------- HINGE ---------------- */
{n:"Glute bridge", f:"hinge", tier:0, kit:"Nothing", lv:1,
 pri:["Glutes"], sec:["Hamstrings"],
 cues:["Heels close to the hips, toes up if you want less hamstring.","Tuck the pelvis, then drive the hips to a straight line.","Pause at the top and squeeze hard, then lower slowly."],
 fault:"Finishing in a big lower back arch instead of a straight line.",
 flag:"",
 easier:"Shorter range and a longer pause", harder:"Single-leg glute bridge",
 forr:"Hip thrust"},

{n:"Single-leg glute bridge", f:"hinge", tier:0, kit:"Nothing", lv:2,
 pri:["Glutes"], sec:["Hamstrings","Abs"],
 cues:["One foot planted, the other knee pulled toward the chest.","Hips stay level, do not let the free side drop.","Drive to a straight line, pause, lower slowly."],
 fault:"Letting the pelvis rotate so the working glute does less than it looks like.",
 flag:"",
 easier:"Glute bridge", harder:"Elevate the shoulders on a couch",
 forr:"Hip thrust"},

{n:"Hip thrust on a couch or bench", f:"hinge", tier:0, kit:"Couch or bench", lv:2,
 pri:["Glutes"], sec:["Hamstrings","Quads"],
 cues:["Shoulder blades on the edge of the couch, feet flat.","Chin tucked, ribs down, drive through the heels.","Finish level, hold two seconds, lower with control."],
 fault:"Arching the lower back to reach a higher finish position.",
 flag:"",
 easier:"Glute bridge on the floor", harder:"One leg at a time, or a loaded backpack across the hips",
 forr:"Hip thrust"},

{n:"Sliding towel leg curl", f:"hinge", tier:0, kit:"Towel on a smooth floor", lv:2,
 pri:["Hamstrings"], sec:["Glutes"],
 cues:["Lie on your back, heels on towels, hips lifted.","Slide the heels out slowly, keeping the hips high.","Pull the heels back in using the hamstrings, not the hips."],
 fault:"Dropping the hips as the legs extend, which removes the hamstring load entirely.",
 flag:"Cramping is common in the first few sessions. Reduce range rather than fighting it.",
 easier:"Both legs and a short range", harder:"One leg at a time",
 forr:"Seated leg curl"},

{n:"Assisted Nordic curl", f:"hinge", tier:0, kit:"Couch or a partner", lv:3,
 pri:["Hamstrings"], sec:["Glutes","Calves"],
 cues:["Heels hooked under a couch, knees padded, hips straight.","Lower as slowly as you can control, hands ready to catch.","Push back up with the hands until the hamstrings can do it alone."],
 fault:"Breaking at the hips to shorten the lever, which is the body avoiding the exercise.",
 flag:"Expect severe soreness after the first session. Start with three or four very short reps and build over weeks.",
 easier:"Small range with hands taking most of the weight", harder:"Reduce hand assistance until the descent is unaided",
 forr:"Nordic hamstring curl"},

{n:"Band pull-through", f:"hinge", tier:1, kit:"Long band anchored low", lv:1,
 pri:["Glutes","Hamstrings"], sec:["Erectors"],
 cues:["Band anchored behind you, pulled through between the legs.","Hinge back, then stand up by driving the hips forward.","Finish standing tall, not leaning back."],
 fault:"Squatting instead of hinging so the glutes never fully shorten.",
 flag:"",
 easier:"Lighter band, shorter range", harder:"Step further from the anchor or stack two bands",
 forr:"Hip thrust"},

{n:"Dumbbell Romanian deadlift", f:"hinge", tier:2, kit:"Dumbbells", lv:1,
 pri:["Hamstrings","Glutes"], sec:["Erectors","Forearms"],
 cues:["Soft knees, push the hips straight back.","Weights stay close to the legs the whole way down.","Descend only as far as the back stays flat."],
 fault:"Bending the knees more as the weights drop, which turns it into a squat.",
 flag:"Range is limited by hamstring length, not by how low the dumbbells can reach. Rounding to get lower is how this lift hurts backs.",
 easier:"Reduce range and hold the end position", harder:"Slow four-second descent, or shift to one leg",
 forr:"Romanian deadlift"},

{n:"Backpack good morning", f:"hinge", tier:2, kit:"Loaded backpack", lv:2,
 pri:["Hamstrings","Erectors"], sec:["Glutes"],
 cues:["Backpack worn on the chest or held on the upper back.","Hips back, spine rigid, chest travelling forward.","Stop where the back would round."],
 fault:"Folding at the spine rather than the hips.",
 flag:"Long lever on the lower back. Keep the load modest and the reps moderate, and never take this near failure.",
 easier:"Dumbbell Romanian deadlift", harder:"Add load or slow the tempo",
 forr:"Good morning"},

/* ---------------- SINGLE LEG ---------------- */
{n:"Split squat", f:"single", tier:0, kit:"Nothing", lv:1,
 pri:["Quads","Glutes"], sec:["Adductors"],
 cues:["Long stance, both feet fixed, torso upright.","Drop the back knee straight down toward the floor.","Drive up through the front foot only."],
 fault:"Pushing off the back toe, which converts a single-leg exercise into a two-leg one.",
 flag:"",
 easier:"Hold a doorframe for balance", harder:"Elevate the rear foot for a Bulgarian split squat",
 forr:"Bulgarian split squat"},

{n:"Reverse lunge", f:"single", tier:0, kit:"Nothing", lv:1,
 pri:["Quads","Glutes"], sec:["Hamstrings","Abs"],
 cues:["Step back and lower the knee under control.","Front shin near vertical, weight in the front foot.","Push the floor away with the front leg to stand."],
 fault:"Falling backwards into the step so the front leg never controls the descent.",
 flag:"",
 easier:"Shorten the range or hold a wall", harder:"Add a loaded backpack, or pause two seconds at the bottom",
 forr:"Reverse lunge"},

{n:"Step-up on a chair", f:"single", tier:0, kit:"Sturdy chair or step", lv:1,
 pri:["Quads","Glutes"], sec:["Calves","Hamstrings"],
 cues:["Height where the working thigh starts roughly parallel.","Whole foot on the surface, nothing hanging off.","Stand up with the top leg only, lower slowly."],
 fault:"Bouncing off the trailing foot, the single most common way this exercise gets easier without you noticing.",
 flag:"Test the chair with your full weight before loading it. This is the most common home training accident.",
 easier:"Lower step", harder:"Higher step, or hold weight, or pause at the top on one leg",
 forr:"Step-up"},

{n:"Bulgarian split squat using a couch", f:"single", tier:0, kit:"Couch or chair", lv:2,
 pri:["Quads","Glutes"], sec:["Adductors","Hamstrings"],
 cues:["Rear foot on the couch, front foot far enough forward to sit straight down.","Back knee drops toward the floor, torso upright.","All the drive comes from the front foot."],
 fault:"Standing too close so the front knee jams forward and the depth disappears.",
 flag:"The soreness from the first few sessions is out of proportion to the effort. Start with two sets.",
 easier:"Split squat with both feet on the floor", harder:"Hold dumbbells or a loaded backpack, or slow the descent",
 forr:"Bulgarian split squat"},

{n:"Skater squat", f:"single", tier:0, kit:"Nothing", lv:3,
 pri:["Quads","Glutes"], sec:["Hamstrings","Abs"],
 cues:["Stand on one leg, rear leg bent behind you.","Reach the hips back and lower the rear knee toward a cushion.","Touch lightly, then drive up on the standing leg."],
 fault:"Turning it into a lunge by letting the rear foot take weight.",
 flag:"",
 easier:"Hold light counterweights out in front for balance", harder:"Remove the cushion and lower to the floor",
 forr:"Bulgarian split squat"},

{n:"Single-leg Romanian deadlift with dumbbell", f:"single", tier:2, kit:"Dumbbell", lv:2,
 pri:["Hamstrings","Glutes"], sec:["Erectors","Abs"],
 cues:["Free leg extends straight behind as the torso lowers.","Hips stay square, do not let the free hip open upward.","Go only as low as the standing hamstring stays loaded."],
 fault:"Rotating the pelvis open, which turns it into a balance exercise.",
 flag:"",
 easier:"Touch the free toes down behind you for balance", harder:"Slow the descent and pause at the bottom",
 forr:"Single-leg Romanian deadlift"},

/* ---------------- HORIZONTAL PUSH ---------------- */
{n:"Incline push-up", f:"hpush", tier:0, kit:"Table or counter", lv:1,
 pri:["Chest","Triceps"], sec:["Front delts","Abs"],
 cues:["Hands on a raised surface, body in one straight line.","Lower the chest to the surface with the elbows at 45 degrees.","Press away without letting the hips sag."],
 fault:"Piking the hips up so the line breaks and the range shortens.",
 flag:"",
 easier:"Higher surface", harder:"Lower surface, then the floor",
 forr:"Machine chest press"},

{n:"Push-up", f:"hpush", tier:0, kit:"Nothing", lv:1,
 pri:["Chest","Triceps"], sec:["Front delts","Abs"],
 cues:["Hands slightly wider than the shoulders, under the chest not the neck.","Ribs down and glutes tight so the body moves as one plank.","Elbows at roughly 45 degrees, chest to the floor, full lockout."],
 fault:"Head reaching down first while the hips stay high, which fakes the range.",
 flag:"",
 easier:"Incline push-up", harder:"Feet-elevated push-up, then deficit and archer versions",
 forr:"Bench press"},

{n:"Feet-elevated push-up", f:"hpush", tier:0, kit:"Chair or couch", lv:2,
 pri:["Chest","Front delts"], sec:["Triceps","Abs"],
 cues:["Feet on a chair, hands on the floor, body straight.","The higher the feet, the more upper chest and front delt.","Full range, chest to floor, no sagging."],
 fault:"Letting the lower back arch as the feet rise.",
 flag:"",
 easier:"Push-up", harder:"Raise the feet higher, then move toward pike push-ups",
 forr:"Incline dumbbell press"},

{n:"Deficit push-up", f:"hpush", tier:0, kit:"Two books or low blocks", lv:2,
 pri:["Chest"], sec:["Triceps","Front delts"],
 cues:["Hands on raised blocks so the chest can drop below them.","Lower slowly into the extra range and pause at the stretch.","Press out without collapsing the shoulder forward."],
 fault:"Bouncing out of the bottom, which wastes the added stretch.",
 flag:"The extra range loads the front of the shoulder. Add the deficit gradually.",
 easier:"Push-up", harder:"Add a two-second pause at full depth",
 forr:"Cable fly"},

{n:"Archer push-up", f:"hpush", tier:0, kit:"Nothing", lv:3,
 pri:["Chest","Triceps"], sec:["Front delts","Abs"],
 cues:["Wide hands, lower toward one hand while the other arm straightens.","The straight arm assists but does not press.","Alternate sides and keep the hips square."],
 fault:"Rotating the torso so the working side never takes most of the load.",
 flag:"",
 easier:"Feet-elevated push-up", harder:"Reduce the assisting arm's contribution, then one-arm push-up",
 forr:"Dumbbell bench press"},

{n:"One-arm push-up", f:"hpush", tier:0, kit:"Nothing", lv:3,
 pri:["Chest","Triceps"], sec:["Abs","Obliques","Front delts"],
 cues:["Feet wide for a stable base, free hand behind the back.","Keep the hips as square as you can manage.","Lower under control and press without twisting."],
 fault:"Turning the exercise into a rotation so the obliques do the work rather than the chest.",
 flag:"Very high demand on one shoulder and one wrist. Build through archer push-ups first.",
 easier:"Archer push-up", harder:"Reduce foot width and add a pause",
 forr:"Dumbbell bench press"},

{n:"Chair or parallette dip", f:"hpush", tier:0, kit:"Two sturdy chairs", lv:2,
 pri:["Triceps","Chest"], sec:["Front delts"],
 cues:["Hands on the supports, shoulders pressed down away from the ears.","Descend until the upper arms are level with the torso.","Press up to a full lockout."],
 fault:"Dropping too deep and letting the shoulders roll forward.",
 flag:"Test both supports under your full weight first. Stop the range where the front of the shoulder starts to pinch.",
 easier:"Bench dip with the feet on the floor", harder:"Elevate the feet or wear a loaded backpack",
 forr:"Weighted dip"},

{n:"Band chest press", f:"hpush", tier:1, kit:"Long band anchored behind", lv:1,
 pri:["Chest","Triceps"], sec:["Front delts"],
 cues:["Band anchored behind you at chest height, one end in each hand.","Press forward and slightly together, elbows following the band line.","Return slowly to a full stretch across the chest."],
 fault:"Standing too close to the anchor so tension disappears at the start of the rep.",
 flag:"",
 easier:"Step closer to the anchor", harder:"Step further away or add a band",
 forr:"Machine chest press"},

{n:"Band chest fly", acc:true, f:"hpush", tier:1, kit:"Long band anchored behind", lv:1,
 pri:["Chest"], sec:["Front delts"],
 cues:["Slight fixed elbow bend, movement happens at the shoulder.","Bring the hands together in front of the sternum and squeeze.","Open slowly to a full chest stretch."],
 fault:"Bending the elbows to press instead of holding the arc.",
 flag:"",
 easier:"Lighter band", harder:"Pause two seconds at the squeeze",
 forr:"Cable fly"},

{n:"Dumbbell floor press", f:"hpush", tier:2, kit:"Dumbbells", lv:1,
 pri:["Chest","Triceps"], sec:["Front delts"],
 cues:["Lie on the floor, upper arms resting lightly at the bottom.","Press up and slightly together to a full lockout.","Control the descent, do not drop the elbows onto the floor."],
 fault:"Using the floor as a bounce point rather than a light touch.",
 flag:"",
 easier:"Reduce load and slow the tempo", harder:"Elevate the torso on cushions or a step to restore full range",
 forr:"Dumbbell bench press"},

{n:"Dumbbell incline press on stairs", f:"hpush", tier:2, kit:"Dumbbells plus stairs or cushions", lv:1,
 pri:["Chest","Front delts"], sec:["Triceps"],
 cues:["Build a 30 to 45 degree slope with steps or firm cushions.","Elbows tucked slightly in from horizontal.","Lower to a real stretch across the upper chest."],
 fault:"Building a slope so steep it becomes a shoulder press.",
 flag:"Make sure the support cannot slide out from under you mid-set.",
 easier:"Dumbbell floor press", harder:"Slow the descent and pause at the bottom",
 forr:"Incline dumbbell press"},

/* ---------------- VERTICAL PUSH ---------------- */
{n:"Hands-elevated pike push-up", f:"vpush", tier:0, kit:"Chair or sofa edge", lv:1,
 pri:["Front delts","Triceps"], sec:["Chest","Abs"],
 cues:["Hands on a chair seat, feet on the floor, hips folded high.","Lower the head toward the seat between the hands.","Press back up with the torso staying steep."],
 fault:"Letting the hips drop so it becomes an incline push-up for the chest.",
 flag:"",
 easier:"Hands higher, on a counter rather than a chair", harder:"Hands on the floor for a full pike push-up",
 forr:"Machine shoulder press"},

{n:"Pike push-up", f:"vpush", tier:0, kit:"Nothing", lv:2,
 pri:["Front delts","Triceps"], sec:["Side delts","Abs"],
 cues:["Hips high, body in a V, hands shoulder width.","Lower the crown of the head toward the floor between the hands.","Press straight back up, keeping the hips high throughout."],
 fault:"Turning it into a push-up by letting the hips drop as you descend.",
 flag:"",
 easier:"Hands on a raised surface with the hips lower", harder:"Elevated pike push-up with the feet on a chair",
 forr:"Overhead press"},

{n:"Elevated pike push-up", f:"vpush", tier:0, kit:"Chair or couch", lv:3,
 pri:["Front delts","Triceps"], sec:["Side delts","Abs"],
 cues:["Feet on a chair, hips stacked over the shoulders.","Lower the head toward the floor with the elbows tracking forward.","Press to a full lockout with the torso nearly vertical."],
 fault:"Losing the vertical torso so the load shifts back to the chest.",
 flag:"Do not let the neck take the weight at the bottom. If the head touches down hard, reduce the range.",
 easier:"Pike push-up on the floor", harder:"Wall handstand push-up",
 forr:"Overhead press"},

{n:"Wall handstand hold", f:"vpush", tier:0, kit:"Wall", lv:3,
 pri:["Front delts"], sec:["Triceps","Abs","Upper back"],
 cues:["Walk the feet up the wall until the hips stack over the hands.","Push the floor away and keep the ribs down.","Hold for time, come down before the position degrades."],
 fault:"Holding in a big lower back arch, which is a hip position problem rather than a shoulder one.",
 flag:"Have a clear route down. Practise coming out of the position before you practise holding it.",
 easier:"Feet lower on the wall", harder:"Slow negatives toward a handstand push-up",
 forr:"Overhead press"},

{n:"Band overhead press", f:"vpush", tier:1, kit:"Long band under the feet", lv:1,
 pri:["Front delts","Triceps"], sec:["Side delts","Abs"],
 cues:["Stand on the band, handles at shoulder height.","Brace, ribs down, press straight overhead.","Resist the band on the way down, do not let it snap the arms."],
 fault:"Leaning back to get under the band as it gets heavy at the top.",
 flag:"",
 easier:"Lighter band or a shorter grip", harder:"Half kneeling to remove the leg drive, or stack a second band",
 forr:"Machine shoulder press"},

{n:"Dumbbell shoulder press", f:"vpush", tier:2, kit:"Dumbbells", lv:1,
 pri:["Front delts","Triceps"], sec:["Side delts","Abs"],
 cues:["Seated or standing, elbows slightly in front of the torso.","Press to straight arms, lower to about ear level.","Keep the ribs down, no arching to finish the rep."],
 fault:"Arching the lower back to complete reps the shoulders cannot make.",
 flag:"",
 easier:"Seated with the back supported", harder:"Standing, then single arm to add the anti-lean demand",
 forr:"Seated dumbbell shoulder press"},

/* ---------------- HORIZONTAL PULL ---------------- */
{n:"Table inverted row", f:"hpull", tier:0, kit:"Sturdy table or desk", lv:1,
 pri:["Upper back","Lats"], sec:["Biceps","Rear delts","Abs"],
 cues:["Lie under the table, grip the edge, body in one straight line.","Pull the chest to the underside, elbows back past the torso.","Lower to a full hang without letting the hips sag."],
 fault:"Bending at the hips so the range shortens and the back does less.",
 flag:"Test the table with your full weight before you get under it. A folding table is not a pull-up bar.",
 easier:"Bend the knees and plant the feet closer", harder:"Elevate the feet on a chair, or slow the descent",
 forr:"Barbell row"},

{n:"Towel door row", f:"hpull", tier:0, kit:"Towel and a closed door", lv:1,
 pri:["Upper back","Lats"], sec:["Biceps","Rear delts"],
 cues:["Towel around a sturdy door handle, both sides in your hands.","Sit back into a squat with straight arms, then pull yourself upright.","Squeeze the shoulder blades at the top of each pull."],
 fault:"Standing up with the legs instead of pulling with the arms and back.",
 flag:"Only on a door that opens away from you, latched shut, with the towel around the handle rather than the frame.",
 easier:"Sit back less", harder:"Sit back further, one arm at a time",
 forr:"Seated cable row"},

{n:"Prone Y-T-W raises", acc:true, f:"hpull", tier:0, kit:"Nothing", lv:1,
 pri:["Rear delts","Upper back"], sec:["Erectors"],
 cues:["Face down, forehead resting, arms out in a Y then a T then a W.","Lift only the arms, keeping the neck long and relaxed.","Hold each position two seconds at the top."],
 fault:"Lifting the chest and using the lower back instead of the mid-back.",
 flag:"",
 easier:"Fewer reps, shorter holds", harder:"Hold light weights or water bottles",
 forr:"Face pull"},

{n:"Band row", f:"hpull", tier:1, kit:"Long band anchored ahead", lv:1,
 pri:["Upper back","Lats"], sec:["Biceps","Rear delts"],
 cues:["Anchor at chest height, sit or stand tall.","Pull the elbows back past the torso and squeeze.","Let the arms extend fully and the shoulder blades travel forward."],
 fault:"Leaning the torso back to add range instead of pulling further.",
 flag:"Check the anchor. A band that releases under tension travels straight at your face.",
 easier:"Step closer to the anchor", harder:"Step back, stack bands, or pause at the squeeze",
 forr:"Seated cable row"},

{n:"Band face pull", acc:true, f:"hpull", tier:1, kit:"Band anchored at head height", lv:1,
 pri:["Rear delts","Upper back"], sec:[],
 cues:["Anchor at face height, arms straight to start.","Pull the band apart toward the forehead, elbows high.","Finish with the hands beside the ears."],
 fault:"Going too heavy so it becomes a row driven by the biceps.",
 flag:"",
 easier:"Lighter band", harder:"More reps rather than more tension",
 forr:"Face pull"},

{n:"Dumbbell single-arm row", f:"hpull", tier:2, kit:"Dumbbell plus a chair", lv:1,
 pri:["Lats","Upper back"], sec:["Biceps","Rear delts","Forearms"],
 cues:["Brace a hand on a chair, torso roughly parallel to the floor.","Let the arm hang and the shoulder blade travel forward at the bottom.","Pull to the hip, elbow close to the ribs."],
 fault:"Twisting the torso to throw the weight up.",
 flag:"",
 easier:"Reduce load and control the tempo", harder:"Pause at the top, or add a slow three-second lowering",
 forr:"Single-arm dumbbell row"},

{n:"Dumbbell chest-supported row", f:"hpull", tier:2, kit:"Dumbbells plus an incline surface", lv:2,
 pri:["Upper back","Lats"], sec:["Rear delts","Biceps"],
 cues:["Chest on an incline made from stairs or firm cushions.","Pull the elbows back and slightly down, blades together.","Full stretch at the bottom every rep."],
 fault:"Peeling the chest off the support to get extra range.",
 flag:"",
 easier:"Dumbbell single-arm row", harder:"Pause at the top and slow the descent",
 forr:"Chest-supported row"},

/* ---------------- VERTICAL PULL ---------------- */
{n:"Towel isometric lat pull", f:"vpull", tier:0, kit:"Towel", lv:1,
 pri:["Lats"], sec:["Upper back","Biceps"],
 cues:["Hold a towel overhead with both hands, arms wide.","Pull down and apart hard against your own resistance.","Hold ten seconds at each of three arm positions."],
 fault:"Holding your breath and bracing the whole body rather than driving the lats.",
 flag:"",
 easier:"Shorter holds", harder:"Move to a real pulling exercise as soon as a bar is available",
 forr:"Lat pulldown"},

{n:"Kneeling band lat pulldown", f:"vpull", tier:1, kit:"Band anchored high", lv:1,
 pri:["Lats","Upper back"], sec:["Biceps","Rear delts"],
 cues:["Anchor the band high, kneel below it, slight backward lean.","Pull the elbows down to the ribs, hands to the collarbone.","Let the arms extend fully and the shoulders rise at the top."],
 fault:"Leaning back further each rep so it becomes a row.",
 flag:"A high anchor point that fails under tension is genuinely dangerous. Use a fixed structure, never a curtain rail.",
 easier:"Lighter band", harder:"Stack bands, or move to band-assisted pull-ups",
 forr:"Lat pulldown"},

{n:"Band-assisted pull-up", f:"vpull", tier:1, kit:"Pull-up bar and loop band", lv:2,
 pri:["Lats","Upper back"], sec:["Biceps","Abs"],
 cues:["Band looped over the bar and under one knee or both feet.","Take the least assistance that still allows a full range set.","Dead hang to chin over bar, every rep."],
 fault:"Using so much band that the set never gets hard.",
 flag:"",
 easier:"Thicker band", harder:"Thinner band, then unassisted pull-ups",
 forr:"Assisted pull-up"},

{n:"Doorway bar chin-up", f:"vpull", tier:1, kit:"Pull-up bar", lv:2,
 pri:["Lats","Biceps"], sec:["Upper back","Abs","Forearms"],
 cues:["Palms facing you, hands about shoulder width.","Pull the chest toward the bar, not just the chin over it.","Full hang at the bottom of every rep."],
 fault:"Cutting the bottom range because the biceps run out first.",
 flag:"Check the bar's fitting and rating before you hang from it. Doorway bars come loose over months of use.",
 easier:"Band-assisted, or slow negatives from the top", harder:"Add a loaded backpack",
 forr:"Chin-up"},

/* ---------------- CORE ---------------- */
{n:"Side plank", f:"core", tier:0, kit:"Nothing", lv:1,
 pri:["Obliques"], sec:["Abs","Glutes"],
 cues:["Elbow under the shoulder, body in one straight line.","Push the hip up and hold it there.","Breathe normally through the hold."],
 fault:"Letting the hip sink so the position holds itself on the shoulder rather than the obliques.",
 flag:"",
 easier:"Knees bent, forearm and knee supporting", harder:"Top leg raised, or the Copenhagen version",
 forr:"Pallof press"},

{n:"Dead bug", f:"core", tier:0, kit:"Nothing", lv:1,
 pri:["Abs"], sec:["Obliques"],
 cues:["Lower back flat against the floor and kept there.","Extend one arm and the opposite leg slowly.","Return before the back can arch."],
 fault:"Arching the lower back as the limbs extend, which is exactly what the exercise trains against.",
 flag:"",
 easier:"Move only the legs", harder:"Slow the tempo and pause at full extension",
 forr:"Dead bug"},

{n:"Hollow body hold", f:"core", tier:0, kit:"Nothing", lv:2,
 pri:["Abs"], sec:["Obliques"],
 cues:["Lower back pressed flat, shoulders and legs lifted off the floor.","Arms overhead once the flat back is reliable.","Hold with the ribs pulled down toward the pelvis."],
 fault:"Letting the lower back arch off the floor, which converts it into a hip flexor hold.",
 flag:"",
 easier:"Tuck the knees and keep the arms by the hips", harder:"Extend arms and legs fully, then add small rocks",
 forr:"Plank"},

{n:"Long-lever plank", f:"core", tier:0, kit:"Nothing", lv:2,
 pri:["Abs"], sec:["Obliques","Front delts"],
 cues:["Elbows placed further forward than the shoulders.","Pelvis tucked, glutes squeezed, one straight line.","Hold for 20 to 40 seconds, not minutes."],
 fault:"Creeping the elbows back under the shoulders as it gets hard.",
 flag:"",
 easier:"Standard plank", harder:"Reach the elbows further forward, or lift one foot",
 forr:"Ab wheel rollout"},

{n:"Reverse crunch", f:"core", tier:0, kit:"Nothing", lv:1,
 pri:["Abs"], sec:["Obliques"],
 cues:["On your back, hands beside the hips, knees bent.","Curl the pelvis toward the ribs and lift the hips off the floor.","Lower slowly, do not let the legs swing."],
 fault:"Swinging the legs for momentum with no pelvic curl at all.",
 flag:"",
 easier:"Smaller range with a slow tempo", harder:"Straighten the legs, or move to hanging leg raises",
 forr:"Hanging leg raise"},

{n:"Copenhagen plank", f:"core", tier:0, kit:"Chair or couch", lv:3,
 pri:["Adductors","Obliques"], sec:["Abs","Glutes"],
 cues:["Side plank position with the top leg resting on a chair.","Lift the bottom leg to meet it and hold the line.","Start with the knee on the support, not the ankle."],
 fault:"Letting the hips drop and holding the position through the shoulder.",
 flag:"Very high adductor load. Start with short holds and the knee supported, and stop at the first sign of groin strain.",
 easier:"Knee on the support, short holds", harder:"Ankle on the support, longer holds",
 forr:"Pallof press"},

{n:"Sliding towel rollout", f:"core", tier:0, kit:"Towel on a smooth floor", lv:3,
 pri:["Abs"], sec:["Lats","Front delts"],
 cues:["Kneel with the hands on a towel, pelvis tucked, ribs down.","Slide the hands forward only as far as the back stays flat.","Pull back with the abs, not by hinging the hips."],
 fault:"Sliding out past your control so the lower back arches and takes over.",
 flag:"If you feel this in the lower back rather than the abs, the range is too long. Shorten it immediately.",
 easier:"Very short range", harder:"Extend the range, then add a pause at full reach",
 forr:"Ab wheel rollout"},

{n:"Band Pallof press", f:"core", tier:1, kit:"Band anchored at chest height", lv:1,
 pri:["Obliques","Abs"], sec:["Front delts"],
 cues:["Stand side on to the anchor, hands at the sternum.","Press straight out and refuse to rotate.","Hold at full extension where the demand peaks."],
 fault:"Letting the torso turn toward the anchor, which is the band winning.",
 flag:"",
 easier:"Step closer to the anchor", harder:"Step away, or hold at full extension for five seconds",
 forr:"Pallof press"},

{n:"Suitcase carry with dumbbell", f:"core", tier:2, kit:"One dumbbell", lv:1,
 pri:["Obliques","Forearms"], sec:["Abs","Upper back","Glutes"],
 cues:["One heavy weight in one hand, walk tall.","Shoulders level, resist the sideways lean.","Match the distance exactly on both sides."],
 fault:"Leaning away from the weight, which cancels the entire point.",
 flag:"",
 easier:"Lighter weight, shorter distance", harder:"Heavier weight, or hold it overhead",
 forr:"Suitcase carry"},

/* ---------------- ISOLATION ---------------- */
{n:"Single-leg calf raise off a step", f:"iso", tier:0, kit:"Step or stair", lv:1,
 pri:["Calves"], sec:[],
 cues:["Ball of one foot on the edge, heel free to drop.","Lower until the calf is fully stretched, pause two seconds.","Rise to a full contraction and pause again."],
 fault:"Fast bouncy reps where the tendon does the work instead of the muscle.",
 flag:"",
 easier:"Both legs, flat floor", harder:"Hold a weight, or add a longer pause at the stretch",
 forr:"Standing calf raise"},

{n:"Band or dumbbell lateral raise", f:"iso", tier:1, kit:"Band or dumbbells", lv:1,
 pri:["Side delts"], sec:["Upper back"],
 cues:["Slight forward lean, elbows slightly bent and fixed.","Lead with the elbows out to shoulder height, no higher.","Lower slowly, the last third matters most."],
 fault:"Swinging the load up with the traps and calling the momentum a rep.",
 flag:"",
 easier:"Lighter band, one arm at a time", harder:"Pause at the top, or add reps rather than load",
 forr:"Lateral raise"},

{n:"Band pushdown", f:"iso", tier:1, kit:"Band anchored high", lv:1,
 pri:["Triceps"], sec:[],
 cues:["Elbows at the sides, torso still.","Extend to straight and squeeze.","Return to about 90 degrees under control."],
 fault:"Leaning forward into the band to add body weight.",
 flag:"",
 easier:"Step closer to the anchor", harder:"Step away, or pause at full extension",
 forr:"Triceps pushdown"},

{n:"Dumbbell or band curl", f:"iso", tier:1, kit:"Band or dumbbells", lv:1,
 pri:["Biceps"], sec:["Forearms"],
 cues:["Elbows pinned at the sides, no swinging at the shoulder.","Curl to a hard squeeze, lower all the way to straight.","Wrists neutral, not curled back."],
 fault:"Using the hips to launch the weight and then dropping it.",
 flag:"",
 easier:"One arm at a time", harder:"Slow the lowering to three seconds, or work from an incline for extra stretch",
 forr:"Dumbbell or EZ-bar curl"},

{n:"Dumbbell or band overhead extension", f:"iso", tier:1, kit:"Band or one dumbbell", lv:1,
 pri:["Triceps"], sec:[],
 cues:["Upper arms beside the ears and staying there.","Lower until the triceps are fully stretched behind the head.","Extend to straight without the elbows flaring out."],
 fault:"Letting the elbows travel forward so the shoulders do half the work.",
 flag:"If the elbows ache, reduce the stretched range before reducing the load.",
 easier:"Two hands on one weight", harder:"One arm at a time, or pause at the stretch",
 forr:"Overhead triceps extension"}

];

/* ---------------- goal presets ----------------
   Numbers follow the 2026 ACSM position stand where it takes a position,
   and the volume, failure-proximity and rest meta-analyses where it does not. */
const GOALS = [
{id:"newbie", name:"First twelve weeks", mono:"learn the patterns",
 load:"Light enough that the last rep looks like the first",
 repRange:"8-12", accRange:"10-15", reps:"8-12", accReps:"10-15", setsMain:2, setsAcc:2,
 rest:"About 2 minutes", rir:"3-4 reps in reserve", freq:"2 to 3 full body sessions",
 target:6, targetLabel:"6 to 10 sets per muscle per week is plenty at this stage",
 why:"Almost all early progress is your nervous system learning the movement, not new muscle. That means the useful currency is clean repetitions, not hard ones.",
 rules:["Add reps before you add load. When every set hits the top of the range, add the smallest increment available.","Two sets that look identical beat four that degrade.","Expect the weight to climb weekly for a couple of months, then stop climbing weekly. That is normal, not a plateau."],
 caveat:"If you are new and something hurts in a joint rather than a muscle, stop the exercise and pick a different one from the same family. There is no exercise you must do."},

{id:"strength", name:"Maximal strength", mono:"move heavier things",
 load:"80 percent of your one-rep max and above",
 repRange:"3-6", accRange:"6-12", reps:"3-6", accReps:"6-12", setsMain:4, setsAcc:3,
 rest:"3 to 5 minutes on the main lift, 2 on the rest",
 rir:"1-3 reps in reserve", freq:"Each main pattern twice a week",
 target:6, targetLabel:"4 to 10 hard sets per lift per week, quality over quantity",
 why:"Strength is a skill expressed against load, so it responds to heavy practice more than to accumulated volume. The returns from extra sets diminish faster for strength than they do for size.",
 rules:["Put the lift you care about first in the session, while you are fresh.","Full range of motion. This is the one variable the evidence backs specifically for strength.","Long rests are not laziness. Cutting rest below two minutes measurably costs you strength.","Training to absolute failure does not improve strength outcomes and costs you the next session."],
 caveat:"Heavy singles and doubles are where technique breakdowns become injuries. If your form changes, the set is finished, whatever the plan said."},

{id:"size", name:"Muscle size", mono:"more of you",
 load:"Anything from 30 to 85 percent of max, provided the set finishes close to failure",
 repRange:"6-15", accRange:"10-20", reps:"6-15 as the practical band", accReps:"10-20", setsMain:3, setsAcc:3,
 rest:"90 seconds to 3 minutes",
 rir:"0-2 reps in reserve", freq:"Each muscle twice a week",
 target:10, targetLabel:"10 or more direct sets per muscle per week, and more still works",
 why:"Growth tracks weekly hard sets with no clear ceiling found yet, and it tracks how close each set gets to failure. Load itself matters much less than either, which is why bands and bodyweight work.",
 rules:["Count sets per muscle, not per session. A set that directly trains a muscle counts once, a set where it assists counts half.","Emphasise the stretched position. Full range, or partials biased to the long end, both beat partials at the short end.","One to two reps short of failure gives the same growth as failure with much less fatigue. Take the discount.","When more volume stops producing more results, you have found your ceiling, not a rule."],
 caveat:"Volume is the variable most likely to outrun your recovery. Joint aches, sleep disruption and dread of the gym are all signals to cut sets before you cut effort."},

{id:"power", name:"Power and speed", mono:"move fast",
 load:"30 to 70 percent of max, moved as fast as you can",
 repRange:"3-5", accRange:"5-8", reps:"3-5", accReps:"5-8", setsMain:4, setsAcc:2,
 rest:"2 to 3 minutes, always fully recovered",
 rir:"4-5 reps in reserve, never near failure", freq:"Twice a week, early in the session",
 target:4, targetLabel:"Low volume by design, every rep at full speed",
 why:"Rate of force development responds to intent, not to fatigue. The moment bar speed drops the training effect you came for has already gone.",
 rules:["Stop the set when the speed drops, not when the reps run out.","Do this first in the session, before anything that fatigues you.","Full range of motion has the clearest advantage here of any goal.","Never chase failure. Power work and fatigue are opposites."],
 caveat:"Explosive work asks a lot of tendons and connective tissue, which adapt slower than muscle. Build the volume up over months rather than weeks."},

{id:"health", name:"Health and function", mono:"the version that lasts",
 load:"Comfortably challenging, nothing heroic",
 repRange:"8-15", accRange:"10-15", reps:"8-15", accReps:"10-15", setsMain:2, setsAcc:2,
 rest:"1 to 2 minutes",
 rir:"2-3 reps in reserve", freq:"2 full body sessions a week",
 target:4, targetLabel:"Every major muscle group trained at least twice a week",
 why:"The largest single jump in every outcome is from no resistance training to some. After that the specifics matter far less than whether you keep showing up.",
 rules:["Two sessions a week covering every major muscle group is the whole prescription.","Two to three sets per exercise is enough.","Bands, bodyweight and machines all work. Equipment type does not change the outcome.","The best programme is the one you will still be doing in two years."],
 caveat:"If you have a cardiovascular condition, uncontrolled blood pressure, or you are returning from surgery or a long layoff, get cleared by a doctor before you start and ask specifically about breath holding under load."},

{id:"retain", name:"Keep muscle while losing fat", mono:"defend what you have",
 load:"Keep the load, cut the sets",
 repRange:"5-12", accRange:"10-15", reps:"5-12", accReps:"10-15", setsMain:3, setsAcc:2,
 rest:"2 to 3 minutes",
 rir:"1-3 reps in reserve", freq:"Each muscle twice a week",
 target:6, targetLabel:"6 to 10 sets per muscle per week, maintenance rather than growth",
 why:"In a deficit your recovery capacity drops but the signal that protects muscle is heavy load. So you keep the intensity that carries the signal and trim the volume your recovery can no longer pay for.",
 rules:["Hold the weights on the bar. Dropping load while dieting is how people lose strength they blame on the diet.","Protein around 1.6 to 2.2 grams per kilogram of body weight, drifting toward the upper end the leaner and the more aggressive the deficit gets.","Expect lifts to stall rather than climb. Maintaining a lift in a deficit is a win, not a plateau.","Cut accessory volume first, keep the compounds."],
 caveat:"This is general information about training, not a diet plan. Aggressive deficits, rapid weight loss and very low body fat targets have real health costs and belong in a conversation with a doctor or a registered dietitian."}
];

const SPLITS = {
2:[{name:"Full body A", slots:["squat","hpush","hpull","core"]},
   {name:"Full body B", slots:["hinge","vpush","vpull","core"]}],
3:[{name:"Full body A", slots:["squat","hpush","hpull","iso"]},
   {name:"Full body B", slots:["hinge","vpush","vpull","core"]},
   {name:"Full body C", slots:["single","hpush","hpull","iso"]}],
4:[{name:"Lower A", slots:["squat","hinge","iso","core"]},
   {name:"Upper A", slots:["hpush","hpull","vpush","iso"]},
   {name:"Lower B", slots:["hinge","single","iso","core"]},
   {name:"Upper B", slots:["vpull","vpush","hpull","iso"]}],
5:[{name:"Lower A", slots:["squat","single","iso","core"]},
   {name:"Push", slots:["hpush","vpush","iso","iso"]},
   {name:"Pull", slots:["vpull","hpull","iso","core"]},
   {name:"Lower B", slots:["hinge","single","iso","core"]},
   {name:"Upper mix", slots:["hpush","hpull","iso","core"]}]
};

/* ---------------- shared maths ---------------- */

/* Weekly sets per muscle, using the fractional method: a set counts as 1 for a
   muscle it directly trains and 0.5 for one it only assists. */
function fractionalVolume(items){
  const out = {};
  items.forEach(function(it){
    const s = Number(it.sets) || 0;
    (it.pri || []).forEach(function(m){ out[m] = (out[m] || 0) + s; });
    (it.sec || []).forEach(function(m){ out[m] = (out[m] || 0) + s * 0.5; });
  });
  return out;
}

/* Estimated one-rep max from a set taken to a known proximity to failure.
   Epley, with reps in reserve folded in as reps you could have done. */
function e1rm(weight, reps, rir){
  const w = Number(weight), r = Number(reps), i = Number(rir) || 0;
  if(!w || !r) return null;
  const total = r + i;
  return { value: w * (1 + total / 30), total: total, shaky: total > 12 };
}

/* Percentage of one-rep max you would expect to handle for a given rep target. */
function loadForReps(oneRM, reps){
  const r = Number(reps);
  if(!oneRM || !r) return null;
  return oneRM / (1 + r / 30);
}

function byId(list, id){ return list.filter(function(x){ return x.f === id; }); }
function levelName(lv){ const l = LEVELS.filter(function(x){return x.lv===lv;}); return l.length ? l[0].name : ""; }
function levelCol(lv){ const l = LEVELS.filter(function(x){return x.lv===lv;}); return l.length ? l[0].col : "var(--dim)"; }
function famName(id){ const f = FAMILIES.filter(function(x){return x.id===id;}); return f.length ? f[0].name : id; }

/* =========================================================================
   FOCUS GROUPS: body-part language mapped onto the muscle vocabulary above.
   reg is used to choose warm-up and cool-down items.
   ========================================================================= */
const FOCUS = [
  {id:"full",  name:"Full body", reg:"all",
   mus:[], tmpl:["legs","push","pull","core"],
   note:"One movement from each pattern, so nothing is left out."},
  {id:"back",  name:"Back",      reg:"upper",
   mus:["Lats","Upper back","Rear delts","Erectors","Biceps"],
   note:"Vertical and horizontal pulling, plus the upper back work most people skip."},
  {id:"chest", name:"Chest",     reg:"upper",
   mus:["Chest","Front delts","Triceps"],
   note:"Pressing at two angles so the whole chest gets loaded, not just the middle."},
  {id:"shoul", name:"Shoulders", reg:"upper",
   mus:["Front delts","Side delts","Rear delts","Upper back"],
   note:"All three heads. Side and rear delts respond to volume more than to load."},
  {id:"arms",  name:"Arms",      reg:"upper",
   mus:["Biceps","Triceps","Forearms"],
   note:"Small muscles, short recovery. This is the one focus where high reps and short rest cost you nothing."},
  {id:"legs",  name:"Legs",      reg:"lower",
   mus:["Quads","Glutes","Hamstrings","Adductors","Calves"],
   note:"Knee-dominant and hip-dominant both, because one without the other builds a gap."},
  {id:"core",  name:"Core",      reg:"core",
   mus:["Abs","Obliques","Erectors"],
   note:"Anti-extension, anti-rotation and bracing rather than endless crunches."},
  {id:"upper", name:"Upper body",reg:"upper",
   mus:["Chest","Lats","Upper back","Front delts","Side delts","Rear delts","Biceps","Triceps"],
   tmpl:["push","pull","push","pull"],
   note:"Push and pull alternating, which is also what lets you rest one while working the other."},
  {id:"lower", name:"Lower body",reg:"lower",
   mus:["Quads","Glutes","Hamstrings","Adductors","Calves","Erectors"],
   note:"Squat pattern, hinge pattern, and one single-leg movement for the side-to-side difference."}
];

/* Which families count as which slot, for the full body and upper body templates. */
const SLOTFAM = {
  legs:["squat","hinge","single"],
  push:["hpush","vpush"],
  pull:["hpull","vpull"],
  core:["core"]
};

/* =========================================================================
   WARM-UP LIBRARY
   reg: which body regions the item prepares. all = always eligible.
   kind: pulse raises temperature, mob opens a range, act wakes a muscle up.
   need: 0 nothing, 1 a band, 2 dumbbells, 9 a pull-up bar, 8 a wall or floor space
   ========================================================================= */
const WARMUP = [
  {n:"March or jog on the spot", kind:"pulse", reg:"all", need:0, secs:60,
   cue:"Arms driving, breathing through the nose. Warm, not out of breath."},
  {n:"Skipping or shadow skipping", kind:"pulse", reg:"all", need:0, secs:60,
   cue:"Small quiet bounces off the front of the foot, knees soft."},
  {n:"Jumping jacks", kind:"pulse", reg:"all", need:0, secs:45,
   cue:"Land softly. If knees or ankles object, step it out one side at a time instead."},
  {n:"Arm and leg swings", kind:"pulse", reg:"all", need:0, secs:45,
   cue:"Swing through the range you have, letting it grow rep by rep. Never force the end."},

  {n:"Bodyweight squat, slow", kind:"mob", reg:"lower", need:0, secs:40,
   cue:"Sit as deep as you can control, pause a beat, stand. Each rep a little lower."},
  {n:"Hip hinge with hands on the wall", kind:"mob", reg:"lower", need:8, secs:35,
   cue:"Push the hips back to touch the wall, knees soft, back flat. Feel the hamstrings load."},
  {n:"Leg swings, front and back", kind:"mob", reg:"lower", need:8, secs:35,
   cue:"Hold something. Relaxed leg, small at first, letting the range open."},
  {n:"Leg swings, side to side", kind:"mob", reg:"lower", need:8, secs:30,
   cue:"Hips square, the leg crossing in front. This is the one that opens the groin."},
  {n:"Ankle rock at the wall", kind:"mob", reg:"lower", need:8, secs:30,
   cue:"Knee travels forward over the toes, heel glued down. Ankle range decides squat depth."},
  {n:"Walking lunge with a reach", kind:"mob", reg:"lower", need:0, secs:40,
   cue:"Step out, back knee toward the floor, then reach the arms overhead and rotate."},
  {n:"Glute bridge", kind:"act", reg:"lower", need:0, secs:35,
   cue:"Ribs down, squeeze at the top for a full second. This is the wake-up call, not a set."},
  {n:"Cossack squat", kind:"mob", reg:"lower", need:0, secs:40,
   cue:"Shift side to side, one knee bending, the other leg straight and toes up."},

  {n:"Arm circles, small to large", kind:"mob", reg:"upper", need:0, secs:35,
   cue:"Both directions. Start tiny and let the circle grow as the shoulder loosens."},
  {n:"Band pull-apart", kind:"act", reg:"upper", need:1, secs:40,
   cue:"Straight arms, pull the band to the chest, shoulder blades together, slow return."},
  {n:"Wall slide", kind:"mob", reg:"upper", need:8, secs:40,
   cue:"Back of the hands and forearms on the wall, slide up without the lower back arching."},
  {n:"Scapular push-up", kind:"act", reg:"upper", need:0, secs:35,
   cue:"Arms locked straight throughout. Only the shoulder blades move, together then apart."},
  {n:"Open book rotation", kind:"mob", reg:"upper", need:0, secs:40,
   cue:"On your side, knees stacked, top arm opening across to the floor. Follow the hand with the eyes."},
  {n:"Shoulder pass-through with a towel", kind:"mob", reg:"upper", need:0, secs:35,
   cue:"Wide grip on a towel or a stick, take it overhead and behind. Widen the grip if it pinches."},
  {n:"Scapular hang or scap pull", kind:"act", reg:"upper", need:9, secs:30,
   cue:"Hang, then pull the shoulders down away from the ears without bending the elbows."},
  {n:"Incline push-up, slow", kind:"act", reg:"upper", need:0, secs:35,
   cue:"Hands on a bench or a wall. Slow down, touch, press. Blood into the chest and triceps."},
  {n:"Band external rotation", kind:"act", reg:"upper", need:1, secs:35,
   cue:"Elbow pinned to the side, forearm rotating out. Light. The rotator cuff is not a mirror muscle."},
  {n:"Prone Y and T", kind:"act", reg:"upper", need:0, secs:40,
   cue:"Face down, thumbs up, lift the arms into a Y then a T. Tiny movements, big effort."},

  {n:"Dead bug", kind:"act", reg:"core", need:0, secs:40,
   cue:"Lower back pressed flat the whole time. If it lifts, shorten the reach."},
  {n:"Bird dog", kind:"act", reg:"core", need:0, secs:40,
   cue:"Opposite arm and leg, hips level, no twisting. Slow is the point."},
  {n:"Plank", kind:"act", reg:"core", need:0, secs:30,
   cue:"Ribs down, glutes on, straight line. Thirty honest seconds beats two loose minutes."},
  {n:"Side plank", kind:"act", reg:"core", need:0, secs:30,
   cue:"Hips stacked and lifted, both sides. Drop to the knee if the top hip sags."},
  {n:"Cat and cow", kind:"mob", reg:"core", need:0, secs:35,
   cue:"Move one vertebra at a time, breathing with it. Spine remembering it can bend."}
];

/* =========================================================================
   COOL-DOWN LIBRARY
   ========================================================================= */
const FINISH = [
  {n:"Walk it down and breathe", reg:"all", secs:60,
   cue:"Keep moving gently until the breathing settles. Do not sit down straight after the last hard set."},
  {n:"Box breathing", reg:"all", secs:60,
   cue:"In for four, hold four, out for four, hold four. This is the switch from training back to your day."},
  {n:"Quad and hip flexor stretch", reg:"lower", secs:50,
   cue:"Back knee down, squeeze the glute of that side, tuck the pelvis. Both sides."},
  {n:"Hamstring stretch", reg:"lower", secs:45,
   cue:"Heel on a low step, hinge at the hip with a flat back. Both sides. No bouncing."},
  {n:"Figure four glute stretch", reg:"lower", secs:45,
   cue:"Ankle across the opposite knee, draw the legs in. Both sides."},
  {n:"Calf stretch at the wall", reg:"lower", secs:40,
   cue:"Back leg straight and heel down, then a version with the knee bent for the lower calf."},
  {n:"Doorway chest stretch", reg:"upper", secs:45,
   cue:"Forearm on the frame, elbow at shoulder height, step through slowly. Both sides."},
  {n:"Overhead triceps and lat stretch", reg:"upper", secs:45,
   cue:"Hand behind the neck, gently pull the elbow. Feel it down the side of the ribs too."},
  {n:"Cross-body shoulder stretch", reg:"upper", secs:40,
   cue:"Arm across the chest, pulled in at the upper arm rather than the elbow joint."},
  {n:"Child's pose", reg:"core", secs:50,
   cue:"Hips back to the heels, arms long, breathing into the back of the ribs."},
  {n:"Supine spinal twist", reg:"core", secs:45,
   cue:"Knees falling to one side, shoulders staying down. Both sides."},
  {n:"Hang from the bar", reg:"upper", secs:35,
   cue:"Relaxed hang if the shoulders are happy with it. Decompresses everything you just loaded."}
];

/* Small deterministic pseudo-random source, so a plan can be reproduced or reshuffled. */
function rng(seed){
  let a = seed >>> 0;
  return function(){
    a += 0x6D2B79F5; let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* How well an exercise serves a focus. Primary muscles count double. */
function focusScore(ex, foc){
  if(foc.id === "full") return 1;
  let s = 0;
  (ex.pri || []).forEach(function(m){ if(foc.mus.indexOf(m) > -1) s += 2; });
  (ex.sec || []).forEach(function(m){ if(foc.mus.indexOf(m) > -1) s += 1; });
  return s;
}

function focusById(id){ const f = FOCUS.filter(function(x){return x.id===id;}); return f.length ? f[0] : FOCUS[0]; }
function mmss(sec){
  if(!isFinite(sec) || sec < 0) sec = 0;
  const m = Math.floor(sec / 60), s = Math.round(sec % 60);
  return m + ":" + (s < 10 ? "0" : "") + s;
}

/* =========================================================================
   Plain-language definitions of the experience levels, so nobody has to guess
   which one is theirs.
   ========================================================================= */
const LEVELDEF = {
  1:"Still adding weight or reps to most lifts most weeks. Under roughly six months of consistent training.",
  2:"Progress now arrives month to month rather than session to session. Roughly six months to two years in.",
  3:"Progress comes in blocks and has to be planned for. Several years of consistent training."
};

/* Shared logbook access. The planner writes this; other pages read it so you
   do not have to remember last week's numbers yourself. */
const LOGKEY = "arjun-strength-log-v1";
const PENDKEY = "arjun-strength-pending-v1";

function readLog(){
  try{
    const raw = window.localStorage.getItem(LOGKEY);
    if(!raw) return [];
    const d = JSON.parse(raw);
    return (d && d.sets) ? d.sets : [];
  }catch(e){ return []; }
}

/* The most recent logged set for a named exercise, or null. */
function lastFor(name){
  const sets = readLog().filter(function(s){ return s.n === name; });
  if(!sets.length) return null;
  sets.sort(function(a, b){ return a.d < b.d ? 1 : a.d > b.d ? -1 : 0; });
  const day = sets[0].d;
  const sameDay = sets.filter(function(s){ return s.d === day; });
  let best = sameDay[0];
  sameDay.forEach(function(s){ if(s.w > best.w) best = s; });
  return {d:day, w:best.w, r:best.r, rir:best.rir};
}

function lastLine(name){
  const l = lastFor(name);
  if(!l) return "";
  return l.w > 0 ? ("Last time: " + l.w + "kg x " + l.r) : ("Last time: " + l.r + " reps");
}

/* A marked link out to a video search. Text cues cannot teach a movement to
   somebody who has never seen it. */
function videoUrl(name){
  return "https://www.youtube.com/results?search_query=" +
         encodeURIComponent("how to " + name + " proper form");
}
