# Ashen Depths — v1.1: Lanternlight
An original, offline-capable top-down action roguelite. No external asset requests, accounts, frameworks, runtime dependencies, or servers required. Original local sprite atlases ship with the game. The gameplay, lore, names, sprites, and levels are original.

## v1.1 visual and input update
- New original pixel-art atlases: 1,024 character/companion/guardian frames, 160 regional floor/wall tiles, 28 prop tiles and class portraits.
- Cached dungeon geometry, animated torches, shadows, two lighting modes, camera zoom options, smoother fog edges, hit particles and remnant markings.
- Added full-height mobile gameplay, dedicated touch pointer ownership, long-press text-selection/context-menu/callout prevention, independent movement/attack release and cancellation handling.
- Existing v1.0 profile and suspended expedition keys remain compatible. Export a backup before uploading anyway.
- The update-only archive contains the replaced/new files at ZIP root, including all art PNGs. Keep existing data.js and icon/manifest files.

## Play and publish
1. Extract the ZIP. Keep all files together.
2. Open index.html in a desktop browser to try the game, or upload every extracted file to the root of a new GitHub repository.
3. In the repository Settings → Pages, deploy from a branch (usually main, /root).
4. Open the GitHub Pages URL once while online. The service worker then caches the game for offline playback when supported. On a phone, use your browser's Add to Home Screen or Install command if available.
5. Export your save from the menu regularly. Data is stored in localStorage for the current browser/origin, not on GitHub. Moving from file:// to your Pages URL or another device requires a backup import.

## Getting started
- Select any of the 16 classes. Your class determines starting damage, health, armor, speed, basic attack style, and two active skills.
- Enter the Candlecrypt, explore rooms, fight enemies, collect loose loot and open containers. Walk to a pickup or press E near an object.
- Defeat 60% of the floor's initial monster population (rounded up), and any guardian on a boss floor, to open the stairs.
- Bosses appear on every fifth floor. Defeating one unlocks the next starting region. Continuing deeper advances to another region after each fifth floor; all eight cycle in endless progression.
- The green return beacon near your starting room lets you safely extract. You keep collected gear and currency, subject to shared stash capacity, and earn permanent hero mastery XP. Death keeps a fraction of unbanked rewards rather than resetting everything.
- Spend gold and embers at the Keep, equip or forge gear in Armory, buy companions, claim contracts and achievements, and train class-specific mastery paths.
- Temporary expedition talents are offered each time you level up or use a shrine. Permanent class mastery has 100 levels and three 33-rank paths per class.

## Controls
Desktop: WASD or arrow keys to move; mouse click/hold to aim and attack; F to auto-aim and attack; Q/R for class skills; Space to dodge; H for healing flask; E to interact; I for pack; Escape to pause.
Mobile: Left virtual stick to move, sword button to attack nearest visible foe, arrow button to dodge, star button to interact. Skills and flasks are also on the action bar. Touch the world directly to attack toward that point.
The game pauses when its tab loses focus or an inventory/settings/talent menu opens.

## Contents
- 16 classes: Vanguard, Ranger, Shadowblade, Ember Mage, Monkey-Fist Monk, Dawn Templar, Blood Reaver, Gravecaller, Frost Weaver, Briar Warden, Iron Lancer, Runesmith, Blade Dancer, Storm Herald, Beastmaster, Veil Oracle.
- 32 class skill assignments using 16 underlying combat effects; 48 permanent mastery paths, 12 run talent choices.
- 8 regions, 51 base enemy definitions, 3 elite modifiers, 8 regional guardians and differentiated attack patterns.
- Procedurally connected rooms, fog of war, minimap, traps, chests, supply crates, merchants, shrines, treasure caches, occasional healing fountains and return beacons.
- 7 loot tiers: Common, Uncommon, Rare, Epic, Legendary, Mythic, Ascendant. Six equipment slots. Random names, quality and stat affixes; rare gear unlocks crafting recipes.
- 12 permanent Keep buildings (20 upgrade ranks each), 5 recruitable companions, 3 difficulties, 4 daily contracts, 12 lifetime achievements, gear upgrades, crafting, shared stash, class mastery, expedition history.
- Automatic profile and suspended-run save, portable JSON export/import, optional synthesized sound effects.

## Testing and limitations
The supplied smoke test script exercises dungeon generation, map connectivity, class statistics, each class skill, gear, level-up, mastery paths, boss unlocks, floor progression, extraction, death, and save/restore using a lightweight DOM/canvas mock. The additional render-input test uses the optional @napi-rs/canvas Node package to decode and render the actual bundled sprite/texture assets across all eight regions, and exercise simulated independent touch pointers. Both automated tests passed. This execution environment lacks a working Chromium binary, so no full browser DOM layout test, real-device iOS Safari touch test or long-play balance test was performed.
This is a first playable release, not a feature-for-feature recreation of any existing game. All visuals are lightweight original procedural pixel-style art, now generated into bundled sprite atlases. Multiplayer/co-op, custom level editor, cloud synchronization, hireable mercenaries (beyond companion spirits), more active-skill loadouts, and expanded hand-crafted encounter variety are not implemented.
