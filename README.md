## v8.1 Pixel Combat
Four directions; two idle, six walk, four attack and four cast frame slots. Procedural pixel artwork, not the approved concept sheet itself. Visual gameplay verification pending.

# v7.12 Painted Stride (experimental)
Apply over v7.11. Uses lower-body contact/passing artwork from original class atlases, adapted to new heroes; upper bodies remain their own. Four frame selections per direction; side views reuse contact/passing poses. Arms use existing cutout rig. Browser screenshot test timed out; visual asset composites reviewed, not live gameplay.

# v7.10 Encounter Stability
Preserve living cavern enemies and their HP across population ticks and cavern travel. Prevent invalid special spawns. Character artwork and gait unchanged; matching contact/passing artwork remains outstanding.

# v7.9 Foundation & Stability

Connected edge passages only; unique gate triggers; secret detection retries after 60 seconds; adjacent destination streaming; 1280×768 cavern artwork; migration and pre-import/reset backup, recovery export and blocked autosave on invalid profile; current release labels. Existing character animation assets unchanged. Back up externally before installing. Visual/mobile testing and broader balance work remain outstanding.

## v7.8 Shared Gait
Grounded underground heroes use the existing distance-driven motion engine, with stronger stride and lift for static source poses. Dark Elf south retains painted frames. Cerebral Devourer uses spectral hover. Original heroes have separate contact/passing artwork; the other new directions still lack those paintings. Visual validation is outstanding. Requires v7.7.

# v7.5 Painted Heroes
Four independent directional paintings per underground class; south/east/north/west. Existing movement bob, no new attack frames. Update over v7.4.

## 7.2 Deepways
64 persistent caverns, 80 x 48 tiles each, 15 chambers and 27 tunnel segments per cavern. Existing character art unchanged. Back up saves; old positions may relocate.

# Ashen Depths — The World Below (integrated development build 1)
This is based on v6 Alpha 3, not the standalone v7 prototype. Original combat, inventory, progression, professions, talents, ascension, UI and save keys remain. Surface geography is replaced by 64 isolated cavern instances (32 outposts, 32 hostile caverns), 63 normal links and 8 secret links. Four new classes reuse existing sprite and specialization templates. Cavern images are six recolors of one painting; collision and artwork alignment require live testing. Legacy quests and story text are not fully adapted; some objectives may not work. Old active surface runs relocate to an underground outpost; backup saves before use. Town portal is in the atlas. Use a separate GitHub Pages repository for testing. Original dungeon expeditions remain available.
Tests: node test-foundation.cjs and node test-underground.cjs. No real browser or iPhone test performed.

## 7.1 Winding Delves
All 64 underground areas, including Hearthguard Below, use distinct deterministic winding layouts. The same path and chamber geometry generates both collision and the WebP backgrounds. Layouts are seeded by instance index, not rerolled on every visit, to preserve navigation. Existing class art is unchanged. Some tunnel ends are dead ends; only labeled gates (or discovered secrets) lead to another instance. Back up saves before upgrading. Browser gameplay has not been tested. Deploy all files at the repository root; the delve WebP files are required.

## 7.3 Organic caverns
Replaces the regular grid with scattered chambers, curved variable-width passages, irregular outlines and eight layout/palette profiles. Water, chasms and biome-specific props are not implemented. Artwork is rendered at quarter scale and enlarged by the game. Existing classes and RPG systems unchanged. Back up saves before upgrading.

### v7.11 Articulated Heroes
Update over v7.10. Three grounded underground heroes use rigid cutout layers with independent leg and arm/weapon transforms, preserving the torso. Psion retains levitation. Existing 19 classes and encounter persistence unchanged. Automated rigid routing, foundation and encounter tests passed; live visual acceptance remains outstanding. Cutouts are derived from existing paintings, not new painted animation frames.

## v8.0 pixel actors
Install over v7.12. Pixel atlas replaces combat actor rendering; original portraits and environment retained. Generated artwork uses shared archetypes, not bespoke hand-drawn art.

## v8.2 illustrated idle preview
Replaces only south-facing idle frames for all 23 heroes with extracted illustrated artwork. All other frames and enemies remain v8.1. Experimental, not final animation overhaul.
