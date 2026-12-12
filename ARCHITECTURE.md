# Night Escape: code map

Plain HTML + Three.js r128, no build step. `game/index.html` loads `game/css/style.css` and the scripts in `game/js/` **in this order**. They are classic scripts that share one global scope (top-level `const`/`let`/`function` in one file can be used from another), so file order matters only for code that runs at load time.

| File | What is in it |
|---|---|
| `core.js` | renderer, scene, camera, lights, `rnd`, `el`, `isTouch`, canvas textures |
| `config.js` | `DIFF` (Easy/Medium/Hard), `FOES` tick-box list, `setDiff`, `drawFoes` |
| `city.js` | merged building mesh, `addBox`/`flush`, wall boxes `W`, outside stairs `ST` |
| `cars.js` | car model, `CARS`, `mkCar`, headlight cones, `enterCar`/`leaveCar`/`carUpdate` |
| `world.js` | road markings, river, bridge, water, ground plane |
| `physics.js` | collision grid (`nbx`), `push`, `bound`, `rayBox`, `blocked`, `gnd` (ground height), `stairFor` |
| `forest.js` | pine forest border |
| `sky.js` | moon, stars, sun, `sky()` day/night cycle |
| `helicopter.js` | helicopter and beam at the east exit (scenery only) |
| `monsters.js` | SCP model `mk`, `place`, `pose`, `hitMon`, `monstersUpdate` (AI) |
| `yaris.js` | bouncing Yaris enemy: model, `yarSpawn`, `hitYar`, `yarUpdate` |
| `audio.js` | `initAudio` and all `sfx*` sounds |
| `weapons.js` | `WS` weapon stats, gun models, `selW`, `shoot` |
| `state.js` | player object `P` and shared flags (`state`, `hurt`, `keys`, ...) |
| `input.js` | touch controls, keyboard, mouse; car state `dc`/`near`/`cyaw` also lives here |
| `game.js` | `reset`, `begin`, `finish`, `update` (player), `loop` |
| `main.js` | startup calls, must stay last |

## Where to change things
- New enemy: add to `FOES` in `config.js`, then add its model/AI file, load it before `audio.js`, and hook it into `reset`/`update` in `game.js`.
- Weapon stats: `WS` in `weapons.js` (gun models are right below it).
- Difficulty numbers: `DIFF` in `config.js`.
- Menu or HUD look: `css/style.css`; menu and HUD elements are in `index.html`.

## Rules
- A new file needs a `<script>` tag in `index.html` at the right place in the order.
- Do not declare the same top-level name in two files.
- Code that runs when the file loads may only use things from files above it. Code inside functions may use anything.
- After an update, hard-refresh the page if the game looks broken (cached old files).
