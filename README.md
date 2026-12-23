# v5.7.0 — World Streaming

Painted illustrations decode near the viewport and release distant image references and feather canvases. Artwork remains embedded for offline compatibility; global collision and map data remain continuous. No new painted geography in this release.

# Ashen Depths — v5.6.0: The Connected Realm

An original solo top-down action roguelite and open-world fantasy RPG for static GitHub Pages. No runtime dependencies, server, accounts, or external asset requests. All game art, maps, names, quests and characters are original.

## Install or upgrade
1. Export a backup from the game's settings before replacing files.
2. Extract the full release for a new repository, or the two-file update-only ZIP over **v5.0.1, v5.1, v5.1.1 or v5.2**. Upload the extracted contents to the repository's published root, not the ZIP or a containing folder. Replace matching files, retain all existing assets. Every file is at the root (no subfolders). The test-*.cjs files, build-landscape-materials.cjs and build_*.py art generator scripts are optional for hosting.
3. Wait for GitHub Pages to finish deploying. Reload the page; the v5.6.0 footer or in-game art status confirms the new version. The service worker refreshes its cache.
4. Keep the same site URL and browser to preserve local progress. Existing equipment and profile progress are retained. A suspended dungeon retains its existing map, position and rewards; an ordinary legacy floor gains its missing guardian on resume. Earlier surface saves relocate to the last known settlement on the remade continent. Returning from a suspended world-linked dungeon brings you to the relocated entrance. Equipment, inventory, currency, discovered settlements, quest progress and other persistent realm systems are retained. Dropped surface loot is moved to the relocation point or entrance; active enemies respawn. Surface exploration fog is recomputed around previously discovered settlements (the old terrain no longer exists). Back up regularly.

## v5.6.0 — The Connected Realm (foundation)

- Stable logical zone identifiers for painted districts and 32×32-tile wilderness sectors; crossing boundaries updates the active zone without teleporting or altering global coordinates. Existing terrain chunk streaming remains in place. This is not yet a separate-map loader.
- Living camp groups suspend together outside the active radius and restore when approached, retaining health and surviving members across travel, saves and dungeon visits. Other roaming enemies retain their existing respawn behavior.
- Painted occluders become translucent when overlapping a character behind them; normal depth ordering remains intact. Physical-device visual testing is pending.
- Existing save keys, world geometry and art retained. No new painted wilderness in this release.

## v5.5.0 — The Painted Vale

- Two original continuous illustrated gameplay districts: Hearthguard Refuge (starting settlement) and Lantern Keep (nearby capital). These are complete environmental paintings, not replacement tile sprites.
- Dedicated sub-tile navigation for the painted road, stone and wooden bridges, building footprints, yards, waterfalls, and terrain boundaries; depth-sorted roof and canopy masks allow actors to pass behind scenery.
- Simulated waterfall flow and river glints, and a new Scenic camera zoom in Pause → Settings. Existing heroes, sprites, loot, quests, vendors, professions, dungeon systems, save keys and the larger world remain intact.
- Existing saved coordinates are preserved wherever valid; if a remodeled obstacle now occupies a saved location, the hero or ground loot is relocated to nearby traversable land.
- The two painted districts transition into the older wilderness with a feathered edge; other towns and dungeons retain the v5.4 graphics. This is the first stage of the painted-world conversion.
- For an existing deployment replace only index.html and sw.js from the flat update ZIP. Both paintings are embedded; no subfolders or extra downloads needed.

## v5.4.0 — The Living Realm

- Original richly textured 3/4-view town, nature, and environment illustrations; seamless terrain, mossy rocks, shore details, region-specific buildings, and updated dungeon surfaces. Existing character and enemy sprites are unchanged.
- Four rotating floor objectives with mandatory guardians; meaningful extraction credit, local quest hunts, road ambushes, boss final phases, and tighter gold rewards.
- Protected recovery overflow, persistent temporary drafts, saved combat entities, bounded safe summoning, continuous projectile collision, and daily baseline fixes.
- Inventory locks, slot filtering and sorting; Monk Flow, Frost shatter, tiered set effects, eight additional permanent Ascension passives.
- Update only index.html and sw.js from the flat update archive. The newer scenery and materials are embedded. Keep all previous files and character save data.
- The environment overhaul is original artwork, not a reproduction of any external reference.

## v5.3.0 — The Hollow Crown

- **19 playable classes.** The Wraith is a spectral reaper, wielding a scythe and hovering without walking legs. Original front/profile/rear illustrations (mirrored west profile), distinct sweeping strike and spellcasting paintings, flowing cloth and drifting soul embers; all previous actor art is retained. Basic hits store up to five Souls. Grave Passage glides forward with short invulnerability and a spectral strike; Soul Requiem consumes stored Souls for increased damage, chill, marks and healing only when it hits a target. Includes three mastery paths, specialization tree, six-piece Regalia of the Hollow Crown and 12 exclusive Ascension passives (312 total).
- **63 enemy types**, 12 newly illustrated, with independent directional art, animated attacks and idles and regional distribution: Chain Gaoler, Sporebound Corpse, Blackwater Leech, Furnace Automaton, Amethyst Widow, Veil Banshee, Rime Tusk, Bramble Ancient, Winged Gargoyle, Ash Hierophant, Crimson Carrion Crawler and Voidblade Knight. The leech restores health from successful bites; other new enemies combine the established charge, ranged, healing, splitting, ambush, tank and volatile behaviors.
- **A guardian on every dungeon floor.** Four lesser encounters per region use four monster silhouettes and rotating attack patterns; the existing major guardian appears on every fifth floor with its original rewards, unlock and regional quest credit. Lesser guardians are required to descend, have scaled health/damage, reward 20 extra permanent mastery XP (instead of 60), one guaranteed normal loot roll and one bonus ember. Existing suspended ordinary floors gain their guardian when resumed without replacing the map.
- **Scarcer gold:** normal enemy gold drops use 40% of the previous formula, with a minimum of one coin; equipment resale uses 35% of the former value, rounded down with a minimum of one coin. Camp-clearing and world-boss/rare gold bonuses are halved. Shop purchase prices and quest rewards are unchanged.
- **Mobile pause:** highlighted header pause plus a large tap target inside the canvas, beneath the minimap. 
- **Restart progress:** select a class at the title and open Settings & save data. Reset one class to level 1 (its equipped gear, class sets, talents, Ascension, screen-skill preference and matching suspended expedition are erased; shared currency, generic stash, world and other heroes stay). Reset the entire game to erase all its saves and restore the original starting state. Both require typed confirmation, and no reset is permitted during an active expedition. Export a backup first.
- The two-file update embeds the new actor and portrait atlases alongside the existing environment art and application code; the worker verifies the v5.3.0 shell. No new external files are required for players upgrading from v5.0.1 through v5.2.

## v5.2.0 — Living Ascension

- **Permanent mastery now grows in real time.** The existing 8 permanent mastery XP per kill and 60 additional XP per dungeon guardian are applied upon defeat, rather than banked at the end. Overworld and dungeon combat both qualify. Original floor-based completion reward and quest/story mastery values are unchanged; no extra combat XP is paid when the expedition ends.
- A permanent mastery milestone (5, 10, 15, ... 100) automatically opens the three-option Paths of Ascension selection, including during combat, exploration and quest turn-ins. Gameplay pauses; incoming attacks cannot damage the hero during the modal. If a temporary expedition talent is earned at the same time, it is offered after Ascension. After choosing, the game resumes automatically when no further choices are waiting. Multiple pending milestones are presented sequentially. Choose later remains available; deferred choices stay fixed and automatically reappear at the next milestone or upon resuming a saved journey.
- Added a purple permanent mastery progress meter, separate from the gold temporary expedition XP meter. Existing milestone intervals, passive catalog, rarity gates, class restrictions, retirement rules and prestige rules remain.
- Existing suspended journeys receive their previously uncredited combat mastery when resumed. Each journey has a persisted profile-linked combat XP receipt to prevent a stale run snapshot from re-awarding credit. Permanent mastery is retained on death and extraction. Saved gear, class stats, worlds and all environment/actor art are untouched.
- Ending an expedition with newly earned Ascension shows the choice first and returns to the normal loot summary afterward.
- The v5.2.0 update-only archive contains two root files, index.html and sw.js, which replace the existing bundled shell and worker. Keep the remaining repository files. Native Canvas and automated gameplay tests passed; physical iPhone testing still pending.

## v5.1.1 — Reliable art delivery

- A fresh session at the deployed GitHub Pages URL displayed the new v5.1 scenery, while a phone screenshot still displayed older surroundings. Stale or mixed cached runtime files are therefore the likely explanation; the phone cache could not be inspected directly.
- index.html is now a standalone shell with all JavaScript, CSS and five new environment atlases (terrain, dungeon tile art, illustrated buildings, details and dungeon props) embedded. Existing character/monster artwork is still loaded from the unchanged original image files. **For an existing v5.0.1/v5.1 installation, only replace index.html and sw.js, and retain all existing files.** No asset directories, extra downloads or new separate images required.
- Version-specific service worker verifies the new shell, uses fresh navigation requests, retains verified shell for offline play, and removes only this game's obsolete cache entries without touching localStorage. The new gameplay badge shows v5.1.1 and Art ready, Loading art, or Art load error. Settings contains Reload latest artwork (keep save).
- Export a save backup before updating. After Pages deploys, close and reopen the game or visit the same website with ?v=5.1.1 appended. Do not clear Safari website data: this can delete saved heroes and items. Installed home-screen apps may maintain separate storage from Safari.
- Source maintenance: edit the individual JS/CSS and artwork files in this full release, then run node build-bundle.cjs before deployment to regenerate the combined index.html. Update the version marker and service worker together for future releases.
- Automated tests: native Canvas render using the embedded shell with the v5.0.1 asset directory, Lantern Keep and dungeon rendering, save round-trip, mobile flicker regression, smoke suite and mocked service-worker upgrade/offline behavior. A physical iPhone/Safari test of the new build and actual GitHub deployment of v5.1.1 are still pending.

## v5.1 — The Painted Realm

- Original environment art inspired by the supplied medieval village reference: steep slate roofs, timber-framed buildings, masonry, sheltered storefronts, gardens, tree canopies, furniture, fences, wells and crates. Eighteen building illustrations, twenty landscape props and twelve dungeon furnishing illustrations are packed into three transparent WebP atlases. Regional variants give the settlements distinct silhouettes.
- New 480-piece terrain atlas (eight regions, fifteen surfaces, four variations) with shaded grass, stone paving, timber, snow, water and uneven trail edges. The 160-piece dungeon tile atlas uses broad stone floor slabs, raised masonry walls, cutaway faces and regional palettes. Crypts, libraries, armories, altars, cisterns and other room types receive new decorative furnishings.
- Improved depth sorting, directional shadows and foreground transparency when the hero walks behind scenery. Brighter surface colors and more readable dungeon materials retain the existing lighting settings. Decorative scenery does not change collision or quest routes.
- All hero, NPC, creature and enemy sprite sheets, direction paintings and animation code remain intact. No changes to class mechanics, loot, difficulty, travel, existing collision, controls or save schema. The prior mobile canvas-resize fix remains; dungeon chunk caching is now bounded as well. The new art is original and does not copy the reference image or any game's assets.
- Mobile device performance and exact visual experience still require playtesting on a physical phone.

## v5.0.1 — Mobile rendering hotfix

- Fixed a reproduced canvas-clearing bug: variable-length location/distance/quest labels changed the mobile HUD height, triggering canvas resizing outside the render frame. The mobile header now has stable rows and a full-width, two-line quest/objective display; the viewport uses the stable small viewport height on supported mobile browsers. Resize events are queued to the rendering loop, and a resize repaints synchronously even while paused.
- Reduced graphics memory pressure: mobile overworld terrain cache now recycles at most 12 chunk canvases (previously 30); animation caches are tighter and release evicted canvas backing stores. Renderer context recovery clears these caches before repainting.
- Optimized recurring world saves by reusing the immutable collision bitmap encoding and avoiding large intermediate exploration arrays on modern browsers. No save schema changes, world redesign or balance changes.
- Verified that the old resize callback clears the actual Canvas backing store; the new regression test verifies 12 repeated viewport changes, 90 moving frames, 36 streamed terrain chunks, simulated context recovery and world save round-trip. These are automated Canvas tests, not a direct Safari/iPhone test.

## v5.0 — Roads of Emberreach

- **A fixed, originally designed 768 × 512-tile continent** (393,216 tiles, 2.33 times v4.5's surface). Eight contiguous regions share a connected road network organized around valleys, bridges, mountain passes, gates, major trade roads and secondary village lanes. Terrain is arranged in mountain ridges, rocky escarpments, irregular forests, rivers, lakes, coastal flats, fields and regional wilderness, rather than uniformly spaced objectives.
- **32 settlements and 128 service NPCs.** New characters begin at Hearthguard Refuge, a sheltered starter settlement, then travel to Willowcross, Lantern Keep or Goldmeadow. Capitals have 31 × 23-tile plans, defensive walls, gates, central plazas, separate market/inn/bank districts, and service NPCs near their buildings. Smaller hamlets, mining and fishing communities, and frontier forts have distinctive footprints.
- **128 named monster camps, 16 landmarks, 8 dungeon entrances and 8 roadside signs.** Wilderness sites branch off the road network. There are 110 quests, including 14 route handoffs that must be turned in at the destination, and 12 additional local requests. Existing quest, settlement and camp IDs are stable so world progress remains compatible.
- **278 profession gathering nodes** are distributed according to terrain: mining close to rock, herbs in green areas, fishing on actual shores. Merchants travel between regional settlements along the available road network; regional world bosses, rare creatures, incidents and secret sites have deliberate new locations.
- **World atlas:** whole-continent and selectable regional maps, terrain relief, named settlements, dungeon entrances, local camps, discovered secrets and active quest markers. Select Track in the map journal for compass and tile distance. Settlement HUD gives directions to services; local minimap shows color-coded NPCs.
- Retains all 18 classes, existing character art and animations, Paths of Ascension, prestige, spell effects, rarity gates, difficulty modes and all previous dungeon mechanics. World details are generated once, with chunk-based scenery and map caching to keep the static-browser game practical. Large dungeon floors remain 104 × 80 tiles.

Design research: use general settlement and quest-hub principles found in MMORPG starting areas: sheltered beginnings, a nearby village and gathering sites, connected roads, terrain-defined region boundaries and progressively dangerous travel. These are original geography, names and assets, not a reproduction of Warcraft maps.

Validation: comprehensive world connectivity, road quest handoffs, shore placement, merchant routes, regional map rendering, and v4.5 world/dungeon save migration tests. Long-term balance and device-specific performance need player testing.

## v4.5 — Paths of Ascension

- **300 original permanent passive options:** 84 shared and 12 unique to each of the 18 classes. Each hero independently drafts three new choices every five permanent mastery levels (5–100); choose one. The other two and the chosen card cannot ever appear again in that hero's current prestige. Pending choices are saved; leaving, reloading or declining to choose does not reroll them. Existing high-mastery heroes receive all previously earned milestone choices in sequence.
- Six passive rarities, with Rare unlocking at mastery 15, Epic at 35, Legendary at 60 and Mythic at 85. The draft favors lower rarities. At least one class-exclusive option is offered every tenth mastery level when an eligible unused one remains. Stats, procs and stacking are capped; class-exclusive options support distinct playstyles rather than giving every class the same abilities.
- The Paths of Ascension button is in the hero's Keep panel and expedition pause menu; it also appears after expedition returns when choices are pending and opens after a quest crosses a milestone. This uses permanent mastery, not temporary dungeon-run levels. At mastery 100, after choosing all 20, optional prestige resets mastery XP, mastery paths, specialization and passives (fresh seed and draft pool), while preserving gear, world progress and currencies. Prestige only when no expedition is active or suspended. Old passive bonuses never stack across prestige.
- Canvas spell overhaul: layered fire, storm, holy, frost, blood, nature, poison, void, arcane, steel, rune and arrow projectiles; differentiated cast glyphs, sweeping weapons, arcs, runes, sparks, impacts and blast rings. Hostile projectiles have a warm warning rim. The original character art, controls and projectile collision remain. No external assets are required.
- **Astral Reliquaries:** 0.2% chance per newly generated dungeon floor (one roll per generation, independent, roughly 1 in 500; not guaranteed in 500). An original animated gilded coffer is placed in a reachable room. The chest grants three gear drops, one at the highest tier unlocked by effective depth up to Legendary, plus gold and embers. The other two use normal treasure roll weights; depth gates still apply. Opening is saved and counted once in Chronicle. Existing generated dungeon floors aren't retroactively rerolled.
- **Floating skill button:** Settings → On-screen ability. Choose Q, R or Off per hero, default Q. Independent touch input allows movement and attack to stay held while casting. It shows cooldown and cost; the original bottom bar still works. No additional cooldown or cost bypass.

Validation: dependency-free smoke tests, procedural map and save tests, world/realm tests, real Canvas rendering and multitouch simulation, animation audit, and new Ascension checks covering all 18 class pools across 100 seeds, milestone persistence, prestige, chest odds/loot, and floating ability. Device-specific iPhone gameplay and long-run balance still need player testing.

## v4.4 scale and locomotion overhaul

Heroes use a 60-unit illustration cell instead of 94, a 36% reduction in rendered dimensions; a normal standing character is approximately one and a half 32-unit dungeon tiles tall. Common enemies, NPCs, followers and mounts were resized to match; elites, guardians and world bosses remain larger. Collision, world geometry, camera settings, movement speed, gear, save data and combat timing are unchanged.

All 18 classes now have two additional original gait paintings in each painted direction (108 additional poses). The eight-phase walking cycle uses the existing stride contact, a visibly bent-knee passing pose, alternate contact, and separately articulated weight-transfer frames. Phase advances with distance moved rather than elapsed time. The gait stays active while performing moving attacks, with a separate upper-body gesture and existing combat effects; full painted attack poses are retained when standing still. During movement the sprite faces the actual travel direction; the hit and projectile aim remains unchanged. Winged, spectral, quadruped and humanoid creatures retain anatomy-dependent mesh animation. The locomotion is original illustrated 2D sprite animation with locally articulated mesh transitions, not a true physical skeletal rig; a small amount of stylized foot slip may remain, especially at oblique headings. The new 144-pixel gait assets are optimized WebP atlases with bounded runtime frame caching.

## v4.3 living character animation

All 18 classes now have 108 additional original painted movement poses: a walking stride and class-specific attack/casting gesture in each of the three painted headings. The west view mirrors east. Each hero has locally articulated breathing, cloth/armor sway, alternating leg and shoulder motion linked to traveled distance, and a time-based attack sequence with wind-up, distinct weapon/magic gesture, and recovery. North-facing figures retain their painted rear views while walking or attacking. Humanoids, quadrupeds, flying/spectral creatures, slimes, bosses, mounts and companions have anatomy-specific local texture-mesh motion rather than whole-image rotation. Creature animations are generated from the existing painted poses; hero action key poses are separate illustrations. The system is a lightweight 2D texture mesh, not a full skeletal 3D rig or independently illustrated frame-by-frame animation. A bounded frame cache and per-render build budget reduce repeated mesh work; lower-priority actors can reuse a nearby cached frame in crowded scenes. Combat timing, damage, movement, world size, controls and save format are unchanged. Device performance should be checked on the target phone.

## v4.2 directional character artwork

All class figures use matching painted front three-quarter, east-side and north-facing rear views. West uses the east profile mirrored horizontally; this is a practical sprite technique, not a separate left-handed painting. Directional views preserve each figure’s apparent height and planted foot anchor. Movement selects the actual compass direction, with slight diagonal hysteresis; attacks and aimed skills turn toward their targets, and idle figures retain their most recent heading. Enemies and followers can face north, NPCs turn toward nearby adventurers, and traveling merchant figures follow their routes. The legacy actor atlases are now decoded only on fallback, to offset the extra directional sprites' memory footprint. No combat stats, controls or world layout are changed. This release introduced the directional paintings; v4.3 adds the new motion system above.

## v4.1 character art overhaul

Original painted dark-fantasy art replaces the procedural pixel-art hero and monster renderer. All 18 classes have individually illustrated full-body silhouettes, realistic armor and materials, transparent high-resolution WebP atlases, and matching class-selection portraits. Combat uses subtle movement, mirroring, attack lean and contact shadows; these are 2D illustrated poses, not a rigged 3D model or a fully hand-painted directional animation set. Creature families reuse and vary 18 painted ordinary-enemy archetypes; the eight dungeon guardians and eight world bosses use regional variations of eight painted boss designs. Eight rare monsters have distinct paintings. Mounts use painted horse or stag art with a layered rider; the fox and raven companions now have matching painted directional art. Near zoom makes the new illustrations larger. The renderer uses high-density displays up to a 2× scale with a 1.35-million-pixel canvas budget, maintaining the logical view and touch coordinates. Existing terrain, collision sizes, movement, mechanics, save format, and world geography are unchanged.

## World and visual overhaul
**New in v4.0:** The overworld is 480 × 352 tiles (168,960 total), four times the original tile area. Existing regional identities remain, but roads, topographic features, towns, landmarks and dungeons are spaced farther apart. Eight new frontier settlements and their local landmark quests, 64 new camps and 96 extra gathering nodes fill the expanded world. The larger dungeon floor is 104 × 80 (8,320 tiles), four times the previous 52 × 40 area. New floors feature 30 chambers, extra looping and wide corridors, varied shapes, and library, cistern and armory themes. Open the Map button underground for a fog-limited full floor map; the world map remains available.

Reworked building details include carved windows, stairs, doors, dormers, turrets, masonry, observatory features, forge hearths and banners. Original terrain, weather/lighting, flora and world architecture are enhanced. The renderer caches visible world and dungeon chunks rather than requiring a giant dungeon canvas; compact autosaves omit temporary navigation paths.

**Cleric:** ranged healer, Faith stacks from successful basic hits, recovery via Merciful Light, six-second Consecration circle. **Paladin:** slower armored sword-and-shield class, Seal of Judgment, Shield of Vows and Hammer of Judgment. Both have their own three mastery paths, nine specialization talents and six-piece equipment sets. They are available immediately, without deleting the Dawn Templar or Veil Oracle.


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
- 32 settlements with 128 service NPCs; 110 quests, 128 monster camps, 16 landmarks and eight dungeon entrances.
- Four factions, five reputation standings, region-specific reputation rewards.
- Four unlockable mounts, with surface travel speed bonuses of 48–72%; automatically dismount in combat.
- Eight traveling merchants with road routes and limited stock.
- Mining, herbalism, fishing and blacksmithing, 50 levels per profession, 278 gathering nodes, and materials for smelting, brewing, cooking and set forging.
- Eight regional world bosses, eight rare roaming monsters, eight discoverable secret locations and eight repeatable regional incidents. World bosses and rare monsters respawn on timers.
- Eight chapters of the legendary Crown Saga: begin at Lantern Keep and progress across the eight regions.
- Eighteen distinct combat passives and eighteen signature skills, supplementing existing class abilities.
- Eighteen specialization trees with nine three-rank nodes each (162 unique nodes), mastery requirements and prerequisites.
- Six class-bound equipment pieces per class (108 unique pieces), with two-, four- and six-piece set bonuses. Some advanced bosses, high-level blacksmithing and the final Saga reward can yield class sets.
- Realm progress is persistent between expeditions. Loot still follows the original extraction and banking rules.

## Play
Choose a class and difficulty on the Expedition tab. Explore Emberreach begins in Hearthguard Refuge or your last discovered settlement. Start the Crown Saga with the quest giver or **Emberreach ledger**, and use the map to track objectives, caravan routes and bosses. Approach visible objects/NPCs to interact; secret sites appear on the map after discovery. Gather from ore, plants and fishing sites, then use the ledger for profession recipes, faction reputation, mounts, set collection, specialization and Saga progress.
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
Eighteen classes including Monkey-Fist Monk, Cleric and Paladin, 100 mastery levels per class, original mastery paths, temporary expedition talents, procedural dungeons, six equipment slots, shared stash, upgrading/crafting, twelve Keep buildings, companions, contracts, achievements, history, local saves, portable backup export/import, and optional synthesized sound.

## Validation
Run Node.js: `node test-smoke.cjs`, `node test-render-input.cjs`, `node test-world.cjs`, and `node test-realm.cjs`. Also run node test-animation.cjs for checks of 72 class-direction combinations, idle breathing, gait, attacks, creature motion and bounded caches. Rendering tests require `@napi-rs/canvas` installed in the test environment (not needed to play). They validate 100 procedural floors, all 36 class skills, new Cleric and Paladin combat mechanics, actual canvas rendering, input, reachable world objectives, rarity gates, compact saves, migration from original-sized v3 surface/dungeon saves, and expansion systems. Automated testing is not a full playthrough or a substitute for testing performance on the target phone/browser. The graphics are original lightweight 2D painted sprite artwork and texture-mesh animation, not AAA 3D. No multiplayer, cloud save synchronization, or explorable building interiors. Long-session difficulty and economy may need further tuning from playtesting. 

## v5.8.0 — The Wildlands
Adds Old Granary Wildlands, a 32×32-tile painted wilderness around the existing Old Granary camp (81,382). Original generated illustration and matching paths, clearings, ruined walls, tree occlusion, four exits and hostile-zone identity. Artwork is embedded and uses v5.7 streaming. Global terrain and save coordinates remain unchanged in format; this is not yet a separately loaded collision-map instance. Artwork is a procedural first pass, not final hand-painted art. Device rendering requires playtesting. Rebuild illustration with `python build-wildlands.py` (Pillow); layout is included in painted-realm.js. Run `node test-wildlands.cjs` for navigation checks.

## v5.9.0 — Living Wilderness preview
Three contiguous 32×32 painted wilderness sections, using existing detailed scenery and material atlases. Shared east-west exits and continuous camera. Global world data remains unchanged in architecture; independent instances and 256×256 region remain future work.

## v5.9.1
Exterior road connectors and river crossing repair; no map expansion. Mobile visual verification pending.
