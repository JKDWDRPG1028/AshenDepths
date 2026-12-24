## v8.1 Pixel Combat
Four directions; two idle, six walk, four attack and four cast frame slots. Procedural pixel artwork, not the approved concept sheet itself. Visual gameplay verification pending.

# Ashen Depths — permanent regression checklist
- Preserve all 23 classes, original RPG mechanics, talent trees, ascension, equipment, crafting, professions and dungeon expeditions.
- Preserve 64 underground caverns, four connected starting exits, hidden passages, traps, outposts and exact portal return.
- Use consistent realistic painted dark fantasy art; unique portraits and four independent directions for the four underground classes.
- All grounded heroes must visibly articulate their legs while walking, with distance-driven gait, stable ground anchor and correct facing. No whole-sprite bobbing as a substitute. Idle and attack must remain distinct. Test every class in all four directions; inspect live gameplay before claiming visual verification.
- Preserve collision/art agreement, structural depth layering, mobile performance and existing saves.
- Deliver update-only ZIP against the previous release; version cache and rebuild bundled HTML. Report untested items explicitly.
- Current limitation: new heroes use procedural mesh articulation, not separately painted contact/passing frames; robes and overlapping side-view legs may need dedicated paintings.

- Cerebral Devourer is an explicit exception to grounded gait: intentional levitation using spectral animation, with four directional views.

- Every edge opening must correspond to a unique bidirectional gate. Preserve backup before import/reset/migration; never autosave over an unreadable profile. Test current cache version.

- Living enemy identity and HP must survive population updates and cavern round trips. Special enemies must not be truncated by ordinary population caps.
- New grounded classes require matching original contact/passing pose assets; shared timing alone is not acceptance. Psion intentionally levitates.

## v7.11 animation regression requirement
Grounded underground heroes use rigid separated limb layers; torso remains fixed during gait and attacks. Arms and weapons articulate with gait and attack phase. Psion intentionally levitates. No whole-body mesh stretching for grounded underground heroes. Cutout seams, hidden limb reconstruction and weapon motion require visual acceptance in all four directions; routing tests alone are not acceptance.

## v7.12 animation regression
Grounded heroes use distinct painted leg contact/passing frames, with fixed torso and independent weapon gestures. No full-body stretching. Mind flayer levitates. Visual approval remains required; code routing tests alone do not establish natural movement.

## v8.0 pixel actors
Four directional fixed pixel frames; Wraith and Psion hover. No mesh deformation. Original portraits retained. Visual mobile validation pending.
