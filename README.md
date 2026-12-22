# Ashen Depths — v2.0: Emberreach

An original, solo top-down action roguelite and open-world fantasy RPG. Runs on static GitHub Pages; no external asset requests, accounts, frameworks, runtime dependencies, or servers. All art, names, quests and geography are original.

## What's new in v2.0

- Explore Emberreach, an interconnected 240 × 176 tile province (42,240 tiles). Travel on foot from Lantern Keep to 12 settlements in 8 regions with different landscapes and danger ratings. Roads, bridges, rivers, mountain passes and wilderness connect the map.
- 12 quest givers, 12 local merchants, 12 innkeepers and 12 bankers; 32 persistent quests, 32 respawning enemy camps, 8 landmarks and 8 entrances to endless procedural dungeons.
- Accept quests at a settlement, follow the map's gold quest-target rings, hunt or explore, and return to the giver to claim rewards. Buy/sell local equipment, rest at an inn, or secure carried valuables with a banker. Gear still worn by your hero remains at risk until the journey ends.
- Enter a dungeon from an overworld portal and use its return beacon to reach the exact entrance again with carried loot intact. A new dungeon begins at floor 1 on each entry. Alternatively, use Quick Dungeon for the classic standalone dungeon experience.
- Reworked difficulty: stronger enemies, more dangerous deep floors, 72% clear requirement, reduced healing and energy regeneration, lower early loot supply, more demanding dodges, and readable close-range attack tells. Four difficulty modes: Adventurer, Veteran, Nightmare and Abyssal. Veteran is recommended for a new player seeking a challenge.
- 14 rarity tiers; seven of them new. Common, Uncommon, Rare, Epic, Legendary, Mythic, Ascendant, Ethereal, Celestial, Primordial, Eclipse, Sovereign, Transcendent and Eternal. High-tier drops require effective depth milestones and become progressively rarer even with luck bonuses. An in-game rarity codex explains the odds. Epic/Legendary forging now requires progress; higher rarities are exploration loot.
- Original new art: 448 surface tiles, 180 surface prop frames (regional vegetation, terrain features, buildings, towers, camps and portals), 160 redesigned dungeon material tiles, 40 new architectural prop frames. Existing animated hero/enemy art, combat particles, local torch light, shadows and camera zoom remain. Surface decoration is spatially indexed and ground chunks are cached; only nearby enemies are simulated.
- Existing classes, basic controls, save database keys and mobile screen-selection protections remain. Long-press, drag selection and independent touch ownership are handled on the game surface.

## Install/update

1. Extract the full archive for a new repository, or the update-only archive when upgrading v1.1. Upload every extracted file (including PNGs) to the root of the existing GitHub Pages repository. The tests directory is optional for hosting. If using v1.0 or an uncertain version, use the full archive.
2. Confirm overwrite of existing game files. Do not delete old files that you personally added.
3. In repository Settings → Pages, deploy from main / root. Once deployment finishes, reload your site. The updated service-worker cache will replace the older game assets. If the old interface persists, close open game tabs and reopen/refresh; keep a backup before clearing any browser data.
4. Existing local saves remain on the same browser and origin. Export a JSON backup from Settings first. Older saves retain their previous difficulty selection; choose Veteran or higher for a tougher new expedition. A suspended pre-v2 dungeon retains its generated enemies and clear count until you descend to a new floor.
5. Open the Pages URL once while online to cache the game for offline playback. You may add it to your home screen when supported.

## How to play

Choose any of 16 classes and select a difficulty. **Explore Emberreach** starts in Lantern Keep (or the last discovered settlement). Speak to Warden Elric and accept quests; open Map to see roads, settlements, dungeons, landmarks, camps and quest destinations. Approach an NPC or other interactive object and use Interact. Leave safe settlements and fight enemy camps, then visit new settlements. Use banks to secure loot and currency, and inns or flasks to recover. The map shows regional danger levels. Do not rush straight to the farthest region without improving your gear.

**Quick Dungeon** launches the classic dungeon directly. Defeat 72% of the floor's starting enemies and the guardian on boss floors to open the stairs. Guardians appear every fifth floor; deeper floors eventually cycle through all eight dungeon types. Extract at the green return beacon. Use the Keep menu for permanent class mastery, stash and equipment, crafting, buildings, companions, achievements and contracts. In an overworld-linked dungeon, extraction takes you back to its surface portal rather than ending the journey; end the journey safely using a settlement banker.

### Controls

Desktop: WASD or arrows to move; hold mouse click to aim/attack, F for auto-aim; Q/R for skills; Space to dodge; H for healing flask; E to interact; I for pack; M for world map and quest journal; Esc to pause.

Mobile: movement stick, hold sword to attack nearest enemy, arrow for dodge, star for interact; use the skill/flask/action bar. Touch world directly to aim/attack. Use Map and Pause buttons. Automatic pause on lost focus/menu opens.

### Loot progression

The upper seven rarities unlock at effective depths 18, 25, 35, 45, 60, 75 and 95 respectively. Effective dungeon depth = floor + 4 × starting-region index (0–7); surface depth = 1 + 3 × current region index. Higher dungeon depths, boss and treasure sources, difficulty and luck improve odds, but never remove the depth gate. High tiers have increasingly strong base stats and additional randomized affixes. Very high tiers are intentionally long-term finds. Loot odds are per eligible item roll, not per kill.

## Existing content retained

- 16 classes, including Monkey-Fist Monk; 32 class-specific active skill assignments; 48 permanent class mastery paths; 100 mastery levels per class, 12 temporary expedition talents.
- 8 dungeon regions, 51 base enemy definitions, three elite modifiers, eight guardians, procedural connected floors, fog, minimap, traps, chests, merchants, shrines and treasure caches.
- Six gear slots; shared stash; item upgrades and crafting; 12 permanent Keep buildings; five recruitable companions; daily contracts, lifetime achievements and expedition history.
- Automatic local saves, portable backup import/export, optional synthesized sound.

## Validation

Three automated suites:
- `node tests/smoke.cjs`: 100 randomly generated connected dungeon floors, all 16 classes and 32 skill assignments, combat, item equip, mastering, boss unlock, extraction/death, and save/restore.
- `node tests/render-input.cjs`: optional @napi-rs/canvas dependency; actual pixel atlas decoding and Canvas rendering across all eight dungeon regions, simulated independent touch pointer handling, selection and context-menu suppression.
- `node tests/world.cjs`: optional @napi-rs/canvas dependency; all world objectives reachable from the starting settlement, weighted rarity ordering and depth gates, local spawning, hunt/survey progress and quest reward, buying, banking, dungeon return, map rendering and saved-world restoration.

All three suites passed in the execution environment. A live desktop browser / iOS device and long-duration balance and performance testing were not available; the game is not guaranteed to achieve a particular FPS on every device. This is an original first open-world expansion, not a recreation of an existing commercial game. World geography is fixed; wilderness decoration is deterministically generated, and dungeons are procedural. No multiplayer, mount system, fast travel, building interiors, online economy or cross-device cloud sync yet. Your progress is local, so keep backup files.
