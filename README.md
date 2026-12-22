# Ashen Depths — v3.0: Realms of Emberreach

An original solo top-down action roguelite and open-world fantasy RPG for static GitHub Pages. No runtime dependencies, server, accounts, or external asset requests. All game art, maps, names, quests and characters are original.

## Install or upgrade
1. Export a backup from the game's settings before replacing files.
2. Extract the full release for a new repository, or the update-only ZIP over **v2.0**. Upload the extracted contents to the repository's published root, not the ZIP or a containing folder. Replace matching files, retain unchanged v2.0 assets. Every file is at the root (no subfolders). The test-*.cjs files and build_realm_*.py art generator scripts are optional for hosting.
3. Wait for GitHub Pages to finish deploying. Reload the page; the v3.0 footer and Crown Saga title confirm the new version. The service worker refreshes its cache.
4. Keep the same site URL and browser to preserve local progress. Existing equipment is retained; old suspended dungeons are rescaled on resume. The expanded surface terrain may relocate a hero whose old position is now blocked to their last settlement. Back up regularly.

## World and visual overhaul
Emberreach retains its interconnected 240 × 176 (42,240 tile) map, now with warped biome borders, 15 terrain types, eight regional landscapes, differentiated settlement layouts, and thousands of deterministic scenery objects. The original eight dungeon types have added room geometry, architectural details, and colored lighting. New original pixel-art atlases provide 480 terrain variants, 400 landscape/architecture frames, and 256 larger creature frames, plus a title landscape. Regional weather, shadows, ambient effects, and a new cartographic map help make destinations recognizable.

| Landscape | Visual identity |
|---|---|
| Goldleaf Farms | Fields, orchards, timber villages, stone walls |
| Mirrorwater Fen | Wetlands, pools, boardwalks, stilt structures |
| Rustwind Escarpment | Ochre mesas, quarries, brick smithies |
| Moonmirror Wood | Blue forest, luminous crystals, observatories |
| Glacierfall Basin | Snowfields, ice, steep roofs and fortifications |
| Elderroot Sanctuary | Old forest, mossy stone, abbeys |
| Sableglass Barrens | Basalt, lava, dark towers and bastions |
| Starfall Wastes | Violet dunes, craters, obelisks and tent markets |

Design approach: settlement-centered exploration and regional cartography, dangerous wilderness around safe service hubs, and distinctive zone terrain, architecture, landmarks, and activities. Inspired by broad fantasy world-design principles, not by copying any commercial game map or artwork.

## Expansion systems
- 12 settlements with 48 service NPCs; 44 ordinary quests, 32 monster camps, eight landmarks and eight dungeon entrances.
- Four factions, five reputation standings, region-specific reputation rewards.
- Four unlockable mounts, with surface travel speed bonuses of 48–72%; automatically dismount in combat.
- Eight traveling merchants with road routes and limited stock.
- Mining, herbalism, fishing and blacksmithing, 50 levels per profession, 96 gathering nodes, and materials for smelting, brewing, cooking and set forging.
- Eight regional world bosses, eight rare roaming monsters, eight discoverable secret locations and eight repeatable regional incidents. World bosses and rare monsters respawn on timers.
- Eight chapters of the legendary Crown Saga: begin at Lantern Keep and progress across the eight regions.
- Sixteen distinct combat passives and sixteen redesigned signature skills, supplementing existing class abilities.
- Sixteen specialization trees with nine three-rank nodes each (144 unique nodes), mastery requirements and prerequisites.
- Six class-bound equipment pieces per class (96 unique pieces), with two-, four- and six-piece set bonuses. Some advanced bosses, high-level blacksmithing and the final Saga reward can yield class sets.
- Realm progress is persistent between expeditions. Loot still follows the original extraction and banking rules.

## Play
Choose a class and difficulty on the Expedition tab. Explore Emberreach begins in Lantern Keep or your last discovered settlement. Start the Crown Saga with the quest giver or **Emberreach ledger**, and use the map to track objectives, caravan routes and bosses. Approach visible objects/NPCs to interact; secret sites appear on the map after discovery. Gather from ore, plants and fishing sites, then use the ledger for profession recipes, faction reputation, mounts, set collection, specialization and Saga progress.
Quick Dungeon starts an independent procedural dungeon. Defeat 80% of the floor's starting enemies and its guardian (if present) to open the stairs. Extract through the return beacon; in world-linked dungeons, this returns you to the surface portal, where you can travel to a banker to secure loot.

Desktop: WASD/arrows move; mouse hold or F attack; Q/R skills; Space dodge; H flask; E interact; I pack; M map; V mount; L ledger; Esc pause. Mobile: joystick, sword attack, arrow dodge, star interact, touch-to-aim, action bar, Map/Mount/Pause, and ledger accessible via Map or Pause. Pointer handling suppresses accidental gameplay text selection and retains independent mobile controls.

## Challenge and rarity
Enemies are substantially stronger, with more dangerous bosses, fewer gear drops, fewer recovery opportunities, a single starting flask, a 30% flask heal, a five-flask cap, and reduced energy recovery. Retreating from a world boss into a safe settlement lets it reset/heal. Adventure, Veteran, Nightmare and Abyssal difficulty modes scale enemy health and damage. Veteran is recommended as a challenging starting mode, or Nightmare for a well-equipped returning hero.

| Random item rarity | Minimum effective depth |
|---|---:|
| Common / Uncommon | 1 |
| Rare | 5 |
| Epic | 13 |
| Legendary | 23 |
| Mythic | 34 |
| Ascendant | 46 |
| Ethereal | 58 |
| Celestial | 72 |
| Primordial | 88 |
| Eclipse | 105 |
| Sovereign | 125 |
| Transcendent | 150 |
| Eternal | 180 |

Effective dungeon depth = floor + 4 × starting-region index (0–7); surface effective depth = 1 + 3 × region index. Above the depth gates, each higher rarity is progressively less likely, even with luck and boss/treasure bonuses. Ordinary enemy gear-drop probability is further reduced. Depth gates apply to random loot; deliberate special set rewards and advanced crafting have separate requirements. Existing gear is not retroactively deleted or downgraded.

## Existing systems retained
Sixteen classes including Monkey-Fist Monk, 100 mastery levels per class, original mastery paths, temporary expedition talents, procedural dungeons, six equipment slots, shared stash, upgrading/crafting, twelve Keep buildings, companions, contracts, achievements, history, local saves, portable backup export/import, and optional synthesized sound.

## Validation
Run Node.js: `node test-smoke.cjs`, `node test-render-input.cjs`, `node test-world.cjs`, and `node test-realm.cjs`. Rendering tests require `@napi-rs/canvas` installed in the test environment (not needed to play). They validate procedural connectivity, mechanics, actual canvas rendering, input, reachable objectives, rarity gates, world/dungeon saves, and expansion systems. Automated testing is not a full playthrough or a substitute for testing performance on the target phone/browser. The graphics remain original lightweight pixel art, not AAA 3D. No multiplayer, cloud save synchronization, or explorable building interiors. Long-session difficulty and economy may need further tuning from playtesting. 
