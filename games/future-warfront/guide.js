// What Aurora knows about Future Warfront. The guide herself is ../../aurora/aurora.js, the same one in every game.
// What's going on in the battle comes from the game (src/bridge.gd) as window.WARFRONT.
(() => {
'use strict';
const TEST = window.top === window;      // set to false for launch, then she's only the guide
if (!window.AURORA) return;
const now = () => window.WARFRONT || { screen: 'loading' }, tell = q => (window.WARFRONT_DO = window.WARFRONT_DO || []).push(q);
const FACTS = `Future Warfront. A near-future battle, 20 against 20, blue against red, with robots on top. This is Hova's game and an early test build. All the other fighters are played by the computer.
The three games. Pick one on the start screen: Conquest, Bomb or Hostage. Then pick the map under it. Conquest has New City and Red Mesa, a desert pass. Bomb has The Carriers, the Foundry and the City Streets. Hostage has The Carriers, the Research Lab and the City Streets. A new map takes a few seconds to build. Under each side are its main color and second color; tap one to change it, and it stays saved.
Bomb. Eight against eight, one life a round, first side to win four rounds. The right side plants the bomb at site A or B: stand there, tap PLANT and hold still for 3 seconds. It goes off after 40 seconds. The left side guards both sites, or taps DEFUSE next to the bomb and holds still for 5 seconds. If you go down you watch a teammate until the next round.
Hostage. Eight against eight, one life a round. The left side reaches three people, scientists and medics, (at the market in the city, in the two far rooms of the lab), taps FOLLOW ME and leads them to the green mark. The right side stops them until time runs out.
The Carriers. Twelve against twelve. Two warships have landed at the two ends of a broken city, with three wide lanes between them and a ramp up each ship at the end of every lane. In Bomb the right side carries the bomb up onto the blue ship and plants it on the deck at A or B. In Hostage the people are on the deck of the right side's ship, and the left side leads them across to its own deck. Each ship has two gunships, two gliders, a mech, a walker and two bikes, fresh every round. The sides of the ships can be shot open to get into the hangar, two hangar doors stand open, and the walls marked with stripes between the buildings can be blown up to open a new way through.
The Foundry and the Research Lab are small stages with lanes and rooms: crates and barriers for cover, glass you can shoot out, a normal jump, and no hovering, hook or machines there.
Winning Conquest. Each side starts with 250 tickets. Every soldier or humanoid robot that goes down costs their side one ticket. A side that holds more flags, and at least three, makes the other side lose tickets over time. The first side with no tickets loses.
Flags. There are five: A Transit, B Gardens, C Plaza, D Market and E Power Yard. Stand near the mast to take one. More friends nearby makes it faster, enemies nearby slow it or take it back.
Moving on a phone. Left thumb moves; push all the way up to run. Drag on the right side to look around.
Moving on a computer. W A S D to move, the mouse to look, Shift to run, left click to fire, right click to aim, R to reload, 1 to 6 for weapons.
Map. Tap the small round map in the corner, or press M, to open the big one. It says where you are, shows the flags, the buildings, what has come down, your side, and enemies who just fired. Tap a place on it to mark it, and tap the X to close it.
Exosuit. Jump is high, about four and a half meters. Hold jump in the air to hover on the backpack. When the ring round the jump button runs out you glide down. It fills up again on the ground.
Auto shoot. On a phone, the rifle fires by itself while the crosshair is on an enemy and turns red. The AUTO button turns it off and on, F on a computer. You can also hold FIRE and drag the same thumb to look while you shoot. Rockets never fire by themselves.
Weapons. You carry six. Tap the yellow weapon name at the bottom, or press 1 to 6, to pick from the cards. The swap button goes back to the last one you held. Standing in your base or at a flag you hold fills your ammo.
Sniper rifle. Five shots and very strong; one hit takes out a soldier. Tap AIM for the scope. Stand still for a steady shot. Auto shoot works with it only while you look through the scope.
Heavy gun. 120 shots, very fast, but you walk slower.
Grenades. Ten of them. They go off when they land.
Binoculars. Number 6 or B. They show the distance, and every enemy you point at gets a red mark for twelve seconds, on the map too.
Seeing enemies. An enemy in plain sight within about 90 meters gets a small red mark over the head. Blue armor and red armor show the sides.
Seeing at night. Three small buttons under the map: flashlight (L), night vision (N) and laser pointer (G). Tap again to turn one off.
Aiming. AIM brings the holographic sight up to your eye on the rifle and the heavy gun, and the full scope on the sniper rifle. The crosshair turns red and closes in when it is on an enemy.
Rifle. 30 shots, then it reloads. A hit on a soldier's head hurts about twice as much. Aim makes it steadier.
Rockets. Four loaded and 28 spare, and they fill up at your base or a flag you hold. Good against buildings, groups and robots. Don't fire one right in front of you.
Health. It comes back by itself after about five seconds without being hit. When you go down you're back in five seconds.
Vehicles. Walk up to one and tap the DRIVE, RIDE, FLY or CLIMB IN button, or press E. Tap EXIT to get out. Every car, van and tanker on the street can be driven, and you can shoot your rifle from it. Each base also has two bikes, two gliders, a tank walker, a mech and a gunship, and more bikes and gliders wait in the city. Yellow squares on both maps show them. You can take the other side's too. They come back about half a minute after they're destroyed. Only the player drives for now.
Bike. The fastest thing on the ground, with light guns. You sit in the open, so you can be hit.
Glider. A flying board you stand on. It goes where you look when you push forward, UP climbs. It has guns and drops bombs.
Walker. A tank on four legs with heavy armor. It steps over cars and barriers. Machine gun, a big cannon, and ROCKETS (3 on a computer) sends eight at once.
Mech. Minigun and a salvo of six rockets. SWORD, or V on a computer, draws a blade: tap again for the second and third cut. It hits people, machines and walls.
Gunship. It flies on thrust. It has guns and missiles. Don't hit a building.
Thrust, for the gunship and the mech. Hold THRUST, or space on a computer. With the stick left alone you go straight up. Push the stick forward, back or sideways while you hold it and you thrust that way. Let go and you slowly float down. The mech's thrust runs out; the ring on the button shows how much is left and it refills on the ground.
Driving. Cars and bikes steer with the left stick and the view follows by itself. The big weapon is the button that shows its name, or 2 on a computer.
Going inside. The square four-floor office blocks can be entered. The front doors slide open when you walk up, and the OPEN button, or E on a computer, works the doors inside. Take the stairs or the lift, shoot from the windows, and go up to the roof. There are ten of them, near the flags and the plaza. You can break the windows and climb in too.
Broken buildings. The other buildings are closed until you blast them. The first big hit opens a way in at street level and the floors, stairs and rooms inside show. Keep hitting it and it collapses into rubble that stays.
Hook. HOOK, or Q, fires a line at whatever is under the crosshair up to 70 meters away and reels you in. It lifts you over a roof edge. Press again to let go. It also goes through windows.
Bringing buildings down. Every building in the city can come down after a few rockets. Tall towers tip over, wide ones cave in. The rubble stays, and you can climb it and hide behind it. The buildings inside the two bases can't be broken.
Skyway. The high road over the plaza can be shot down in pieces. Ramps at both ends go up to it, or hover up.
Cars and tanks of the power yard. They blow up when shot enough, so don't stand next to them.
Robots. Humanoid robots lose arms and legs as they get hurt. There are also robot dogs and drones.
Music. Every map has its own song.
Day and night. A whole day takes about eight minutes. At night everyone sees less far.
Not in the game yet. Playing against other people online, and computer players driving vehicles.
Talking to Aurora. Tap her icon and it turns red: she is listening, and the game goes on while you talk. Tap it again to stop. Hold it down, or say open the big chat, to bring her up full size. You can drag the icon anywhere, and you can ask her about anything, not only the game.
Slow or choppy. The game makes its picture simpler by itself when a phone can't keep up. Closing other apps helps too. Hold the phone sideways.`;
function state() {
  const g = now(); if (g.screen === 'battle' && g.mode && g.mode !== 'conquest') return 'In a ' + g.mode + ' round on the ' + g.team + ' side. Rounds won ' + g.names[0] + ' and ' + g.names[1] + ': ' + g.round + '. ' + (g.up ? 'Health ' + g.health + ', holding the ' + g.weapon + '.' : 'The player is out until the next round.'); if (g.screen === 'loading') return 'waiting for the game to load.'; if (g.screen === 'menu') return 'On the start screen, picking blue or red.';
  return (g.screen === 'over' ? 'The battle is over, the player ' + (g.won ? 'won. ' : 'lost. ') : 'In the battle on the ' + g.team + ' side. ') + 'Tickets: ' + g.names[0] + ' ' + g.tickets[0] + ', ' + g.names[1] + ' ' + g.tickets[1] + '. Flags: ' + g.flags.map(f => f.n + ' held by ' + f.who + ', ' + f.m + ' meters away').join('; ') + '. Clock ' + g.hour + (g.night ? ', night' : ', day') + '. ' + (g.riding ? 'In a ' + g.riding + ' at ' + g.machine + ' percent. ' : '') + (g.up ? 'Health ' + g.health + ', holding the ' + g.weapon + ' with ' + g.ammo + ' loaded and ' + g.spare + ' spare. ' : 'The player is down and coming back in a moment. ') + g.kills + ' kills, ' + g.deaths + ' times down. ' + g.down + ' buildings or skyway pieces have come down. ' + g.fps + ' frames a second at ' + Math.round(g.scale * 100) + '% picture size.';
}
let did = {}, since = 0, last = '';
function step() {
  const g = now(); if (g.screen === 'loading') return undefined; if (g.screen === 'menu') { did = {}; return ['menu', 'Pick a game at the top, then tap your side and it starts.']; } if (g.screen === 'over') return null; if (!g.up) return undefined; if (g.mode && g.mode !== 'conquest') return null;
  const open = g.flags.filter(f => f.who !== g.team).sort((a, b) => a.m - b.m)[0];
  if (!did.go) { if (g.flags.some(f => f.m < 20)) did.go = 1; else if (open) return ['go' + open.n, 'Follow the letters on your screen. Flag ' + open.n + ' is ' + Math.round(open.m / 10) * 10 + ' meters away. Push the stick all the way up to run.']; }
  if (!did.fly) { if (g.height > 3) did.fly = 1; else return ['fly', 'Try your suit: jump, and keep holding jump in the air. You hover, then glide.']; }
  if (!did.ride) { if (g.riding) did.ride = 1; else if (g.use && /DRIVE|RIDE|FLY|CLIMB/.test(g.use)) return ['ride', 'You can take that one. Tap ' + g.use + ' and go.']; }
  if (!did.boom) { if (g.down > 0) did.boom = 1; else return ['boom', 'Switch to the rocket and shoot a tower a few times. It comes down, and the rubble is new cover.']; }
  if (!did.hook) { if (g.hooked) did.hook = 1; else return ['hook', 'Try the hook: point at a roof edge and tap HOOK. It pulls you up.']; }
  return null;
}
function coach() { const s = step(); if (!s) return s; if (s[0] !== last) { last = s[0]; since = Date.now(); } if (s[0] !== 'menu' && Date.now() - since > 14000) return null; return { id: s[0], text: s[1], sel: '' }; }
function finish() { const g = now(); return g.screen === 'over' ? (g.won ? 'We won! Tap to play again. Tap me any time.' : 'We lost this one. Hold three flags and their tickets run down. Tap me any time.') : did.boom ? 'You’ve got it. Hold three flags or more and we win. Tap me any time.' : null; }
const code = () => fetch('code.json').then(r => r.json()).catch(() => ({}));
const ready = setInterval(() => {
  if (document.getElementById('load') || now().screen === 'loading') return; clearInterval(ready);
  window.AURORA.start({ id: 'future-warfront', game: 'Future Warfront', version: now().version, test: TEST, persona: 'In this battle you are the soldier’s eyes in the sky. You are warm, calm and quick, with a little humor.', spot: () => innerHeight > innerWidth ? [.98, .2] : [.27, .02],
    welcome: 'Hi, I’m Aurora. Want me to teach you to play?', hello: 'Hi, I’m Aurora. Ask me anything, about the game or not.', live: () => { const c = document.getElementById('canvas'); if (c) c.focus({ preventScroll: true }); }, facts: () => FACTS, state, coach, finish, code, ask: ['How do I win?', 'How do I hover?'],
    extra: () => ['Battle data: ' + JSON.stringify(now()).slice(0, 2000)], opened: () => tell('pause'), closed: () => { tell('resume'); document.getElementById('canvas').focus(); } });
}, 300);
})();
