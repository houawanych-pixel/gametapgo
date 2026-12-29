// What Aurora knows about Rage Impact. The guide herself is /aurora/aurora.js, the same one in every game on Hova Matrix.
// What's going on in the game comes from systems/aurora_link.gd as window.RAGE.
(() => {
'use strict';
const TEST = window.top === window, VER = 'v0.7';                              // guide only for players inside GameTapGo. Set TEST to false for launch, then she's only the guide everywhere
if (!window.AURORA) return;
const now = () => window.RAGE || { screen: 'loading', buttons: [] }, tell = q => (window.RAGE_DO = window.RAGE_DO || []).push(q);
const FACTS = `Rage Impact. A 3D martial arts game where one fighter walks into a base and beats everyone inside. This is Hova's game, part of Hova Matrix, and an early test build that is still growing.
Winning. Fight through every area of the stage and beat the boss at the end. The gates open when an area is clear.
Stages. Stage 1 is Blackgate Installation, a military base, and the boss is Drakus. Stage 2 is Blackline Terminal: a rainy street, a subway station, a fight inside a moving train, the train depot, and then the boss, the Conductor. Stage 3 is Crimson Peak: a mountain trail, a monastery, a bridge over a gorge, a garden, a library, and the summit, where the boss is Abbot Inkwell. Stage 4 is Neon Heights: up a hill street, a lobby, a night club with a raised dance floor, the kitchen, a car ramp and the roof, where the boss is Neon Fang. Stage 5 is Iron Depths: a loading dock, a chute down to the furnaces, a control room, the gear hall and the crucible, where the boss is the Furnace King. Stage 6 is the Jade Palace: grand steps, a gallery, a garden, a long stair, a treasury and the throne terrace, where the boss is Drakus Unbound.
Ramps and stairs. Stages 4, 5 and 6 go up and down with ramps and stairs.
Breaking things. Knock, throw or push an enemy into a crate, barrel, table, vase, statue or glass panel and it breaks and hurts them. You can hit these things yourself too, and sometimes food drops out.
Windows. Some rooms end in a big window instead of a gate. Throw an enemy at it and he crashes into the next room, and the fight carries on in there. When the area is clear, hit the window or run at it to go through. Some have a drop behind them, so you can't climb back.
Versus. One on one, best of three rounds, 60 seconds each, seen from the side. Pick your fighter, then your opponent, then one of three arenas: Neon Roof, Crimson Court or Iron Foundry. In Versus the stick works differently: left and right are towards and away from the opponent, up sidesteps and down ducks. Down and towards together, then a punch, is the rising uppercut.
Chain throws. Granite and Tether are the grapplers. After a throw lands, press two attack buttons together again during the throw and they go straight into the next throw.
Losing. You go down when your health is empty or the clock hits zero. You can continue a limited number of times, and each one costs some score. After that it's game over.
The clock. It only runs during a fight. Every enemy you beat adds seconds, tougher enemies add more, and new waves add ten.
Opening screen. The roster. Tap a fighter, then the big green START. Force Mode, Versus and Training are the three tabs above the fighters. In Versus the green button says NEXT, then you pick the opponent. The button above START shows the stage and lets you change it and the difficulty.
Buttons on a phone. The stick on the left moves you. On the right are two straight rows. Top row: Light, Medium and Hard punch, then Grab. Bottom row: Light, Medium and Hard kick, then Guard. Light is blue and fast, Medium is yellow, Hard is red, slower and hurts most. In move lists LP and MP are light and medium punch, LK and MK are light and medium kick. Hold Guard and press an attack for its ducking version: Guard and Hard punch is the rising uppercut for most fighters, Guard and Hard kick is a sweep. Duck and Jump buttons show in Training, for the lessons that need them.
Buttons on a keyboard. W A S D moves. U, I and P are light, medium and hard punch. J, K and semicolon are light, medium and hard kick. L guards, O grabs, Space ducks, F jumps, Shift runs, Tab swaps target and Escape pauses. You can change them in Options.
Buttons on a gamepad. X left punch, Y right punch, A left kick, B right kick. LB ducks, RB jumps, LT guards, RT runs, press the left stick to grab, press the right stick to swap target.
Moving in a fight. Stick up goes towards the enemy, down goes away, left and right sidestep around their attacks.
Guard and parry. Hold Guard to block. With easy combos on, one Guard button stops high and low hits from every side, and it cuts a dash or sidestep short. Throws still get through. Press it at the very last moment and you parry, which leaves the enemy open.
Easy combos. Keep tapping one attack button and the fighter does a whole string by itself: 3, 5 or 10 hits. The Medium punch button is the 10-hit combo. Hold a direction when you start and you get a different string: towards the enemy, away, or ducking. Duck and hold towards, then punch, starts with the rising uppercut that launches the enemy. If the first hit misses, the string stops. You can turn easy combos off in Options.
Grab with two buttons. Light punch and Light kick together is a throw, Medium punch and Medium kick together is the other throw. The Grab button does the first one.
Throws. Get close and press Grab. A blocking enemy can still be thrown. Throwing one enemy into the others knocks them over too.
Juggles. Some moves launch the enemy into the air. Keep hitting them before they land. The combo lessons in Training show you how.
Counters. Hit an enemy while they're attacking and it's a counter: it does more damage.
Swapping target. Push the stick at another enemy and attack. When you guard, you turn to whoever is swinging at you. On a keyboard, Tab swaps.
Food and items. Rice balls, noodles and full meals give health back. The charge drink makes your next hit count as a counter. The medal gives score. They disappear after a while. Break crates to find more.
Fighters. Mambo Knuckles does karate and kung fu and is balanced. Jin Hua does taekwondo: fast kicks and long chains, but the least health. Thunderclap Rhee is a boxer with punch combinations and body shots. Brick Sunday is a slow, huge wrestler with five throws. Granite is the biggest, with seven throws and the most health. Tether is a fast lucha and judo grappler with six throws.
Enemies. Gate Trainees are the weakest, then Gate Troopers, then the red Gate Experts. Gate Crushers are big and tough. Drakus is the boss, and he gets harder in his second phase.
Enemies in Stage 2. Line Raiders are the weakest, the reddish Line Enforcers hit harder, Night Duelists in dark armor kick fast, and the Iron Railbreaker is a big machine in the depot. The Conductor wears a long purple coat, kicks fast and can catch your attack and throw you, so mix in grabs and low kicks.
Enemies in Stages 4 to 6. Neon Punks, Stokers and Jade Guards are the weakest. Bouncers, Neon Blades, Slag Runners, Welders, Jade Dancers and Palace Monks are quicker. The Doorman, Slag Crusher and Jade Golem are huge and throw you.
Enemies in Stage 3. Mountain Brawlers are the weakest, Temple Guards block a lot so throw them, Crimson Adepts kick fast, and the Stone Warden is huge and throws you. Abbot Inkwell can catch your punches and turn them into a throw.
Difficulty. Easy, Normal or Hard, on the stage screen, behind the button above START. It changes how hard enemies hit, their health, and how many attack at once.
Rank. At the end you get D, C, B, A or S from your score. Throws, big combos and health left over all add up.
Training. Pick a move and it shows you the buttons, plays it for you, and tells you when you got it right. There are combo lessons too.
Move Editor. Load a motion file, BVH, GLB or FBX, for example from Hova clip2motion, set when it hits and how hard, and use it as a move in the game. Your moves are saved in this browser.
Move list. Press the pause button at the top right to see all your fighter's moves.
Slow or choppy. In Options, turn 3D sharpness down and shadows off. Hold the phone sideways.
Not made yet. Music, voices, playing against a friend, more fighters are still coming.`;
function state() {
  const g = now(); if (g.screen === 'loading') return 'waiting for the game to load.';
  const who = 'Fighter: ' + g.fighter + ' (' + g.style + '). Difficulty: ' + g.difficulty + '. Playing with ' + (g.touch ? 'on-screen buttons' : 'a keyboard or gamepad') + '. ', list = g.moves ? 'Some of the moves, with their command (1 LP, 2 MP, 3 LK, 4 MK, f towards, b away, d duck): ' + g.moves.slice(0, 14).map(m => m[0] + ' ' + m[1]).join('; ') + '. ' : '';
  if (g.screen === 'versus') return 'In a one on one match in ' + g.stage + '. ' + who + 'Opponent: ' + g.foe + '. Health ' + g.hp + '%, opponent ' + g.foe_hp + '%. Rounds won ' + g.wins + '. ' + list;
  if (g.screen === 'force') return 'In a fight stage, ' + g.stage + '. ' + who + 'Health ' + g.hp + '%. Continues left ' + g.lives + '. Area ' + Math.min(g.area + 1, g.areas) + ' of ' + g.areas + '. Score ' + g.score + '. ' + (g.clock >= 0 ? 'Clock ' + g.clock + ' seconds. ' : 'No fight right now, walk on. ') + (g.foes && g.foes.length ? 'Enemies: ' + g.foes.map(f => f[0] + ' ' + f[1] + '%').join('; ') + '. ' : '') + (g.charge ? 'The charge drink is active. ' : '') + list;
  return 'On the ' + ({ select: 'roster (fighter select)', stages: 'stage select', arenas: 'arena select', training: 'training mode', editor: 'Move Editor', results: 'results' }[g.screen] || g.screen) + ' screen. ' + who + (g.lesson ? 'Practising ' + g.lesson + '. ' : '') + list;
}
/* the light on the game's own buttons */
const spot = document.createElement('i'); spot.id = 'rage-spot'; spot.style.cssText = 'position:fixed;z-index:2;pointer-events:none;display:none'; document.body.append(spot);
const button = t => (now().buttons || []).find(b => !b.off && b.t.toUpperCase().startsWith(t)); let lit = null;
function aim() { const b = lit && button(lit); spot.style.display = b ? 'block' : 'none'; if (b) { const [x, y, w, h] = b.r; Object.assign(spot.style, { left: x * innerWidth + 'px', top: y * innerHeight + 'px', width: w * innerWidth + 'px', height: h * innerHeight + 'px' }); } } setInterval(aim, 200);
/* the next step: the tutorial, and "What do I do next?" */
function step() {
  const g = now(), S = (id, text, on) => ({ id, text, on }), T = g.touch;
  switch (g.screen) {
    case 'loading': return null;
    case 'select': return S('select', 'Pick a fighter, then hit the green button. Mambo Knuckles is a good first one.', button('START') ? 'START' : 'NEXT');
    case 'arenas': return S('arenas', 'Pick an arena to start the match.', 'NEON');
    case 'versus': return S('versus', T ? 'Push the stick towards them, then keep tapping MEDIUM punch.' : 'Walk towards them, then keep pressing I.');
    case 'stages': return S('stages', 'Set Easy if it’s your first time, then tap Blackgate Installation.', '1 ');
    case 'training': return S('training', 'Tap a move in the list. I’ll show it to you, then you try it.');
    case 'force': {
      if (g.state !== 'play') return null;
      if (g.clock < 0) return S(g.area ? 'on' : 'walk', g.area ? 'Clear! Keep walking. Break crates and pick up food if you’re hurt.' : 'Walk forward ' + (T ? 'with the stick on the left.' : 'with W A S D.') + ' The guards are up ahead.');
      if (g.hp < 35) return S('hurt', 'You’re hurt. Hold Guard, sidestep, and look for food.');
      const s = g.stats || {};
      if (!s.hits) return S('hit', T ? 'Fight! Keep tapping MEDIUM punch for a ten-hit combo.' : 'Fight! Keep pressing I for a ten-hit combo.');
      if (!s.throws) return S('throw', 'If they block, get close and ' + (T ? 'tap Grab.' : 'press O.') + ' Throws beat blocking.');
      return S('fight', 'Hold Guard when they swing, then hit back. Beat them before the clock runs out.');
    }
  }
  return null;
}
function coach() { const s = step(); if (!s) { lit = null; return null; } lit = s.on || null; aim(); return { id: s.id, text: s.text, sel: s.on ? '#rage-spot' : '' }; }
const finish = () => now().screen === 'results' ? 'Nice fighting. Try another fighter, they all play differently. Tap me any time.' : null;
/* for reports and code questions: the page carries a copy of the scripts */
let src; const code = () => src = src || fetch('code.json?' + VER).then(r => r.ok ? r.json() : {}).catch(() => ({}));
const extra = () => [ 'Game data: ' + JSON.stringify({ ...now(), buttons: undefined, moves: undefined }).slice(0, 2000), 'Game buttons: ' + (now().buttons || []).map(b => b.t + (b.off ? ' (off)' : '')).join(' | ') ];
let was = ''; setInterval(() => { const s = now().screen; if (s !== was) { was = s; AURORA.log('screen: ' + s); AURORA.ui && AURORA.ui.place(); } }, 500);
if (!window.SOUND) window.SOUND = { duck: on => tell({ do: 'duck', on }) };
const ready = setInterval(() => {                                               // she comes in once the game is on the screen
  if (document.getElementById('l') || now().screen === 'loading') return; clearInterval(ready);
  AURORA.start({ id: 'rage-impact', game: 'Rage Impact', version: VER, test: TEST, persona: 'You are the fighter’s corner coach. You are warm, calm and quick, with a little humor.', spot: () => /force|versus|training/.test(now().screen) ? [0, .32] : [.98, .2],
    welcome: 'Hi, I’m Aurora. Want me to teach you to fight?', hello: 'Hi, I’m Aurora. The fight waits while we talk. Ask me anything, about the game or not.', facts: () => FACTS, state, coach, finish, extra, code, ask: ['How do I block?', 'Who should I pick?'],
    opened: () => tell({ do: 'pause', on: true }), closed: () => { tell({ do: 'pause', on: false }); document.getElementById('canvas').focus(); } });
}, 300);
})();
