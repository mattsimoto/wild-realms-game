# Wild Realms visual standard — v0.2

## Creative direction
An original fantasy naturalist's bestiary, drawing inspiration from the in-game Gwent cards of The Witcher 3: Wild Hunt (2015), rather than the standalone Gwent game. Borrow broad design principles only: a dominant portrait, easy-to-find power, a narrow colored heraldic accent, and an understated readable parchment text panel. All characters, compositions, artwork, emblems, typography, game names and card identities must be original to Wild Realms. Do not reproduce Witcher artwork, faction crests, game logos, card templates, or flavor text.

The tone is epic, painterly and family-friendly: natural history rendered as myth. Rich oil-painted textures, believable anatomy, controlled dramatic lighting, layered atmospheric habitats, and a clear focal silhouette. Mystery without gore. Avoid flat cartoon vectors, generic clip art, neon outlines, photorealistic snapshots, and excessively ornate UI elements.

## Digital card anatomy
- Art first: square art window fills most of the card's upper half; portrait-oriented card as a whole. Keep art separate from live text. Square image crops must read at hand and battlefield size.
- Upper-left circular brass and ivory seal: prominent bold power number for units; distinct non-numeric mark for leaders and effects. A narrow faction-colored ribbon hangs below the seal. Reserve upper-left space for these overlays.
- Lower-right of art: compact bold faction name in a darkened faction color. This supplements color identification.
- Below art: regular-weight serif card name, centered. Rules use dark sans-serif type on warm parchment. Wrap across the full safe text width without clipping or truncating. Flavor is smaller italic serif, 10 CSS px below the rules block. Footer shows row, level and stable card ID.
- Card artwork uses a subtle brass frame, not a copy of the original Gwent border. Keep visual ornament subordinate to the creature.
- All cards use the same component and typography. Long instructions may grow the digital card vertically. The printed 2.5 × 3.5 inch edition is a separate layout and requires a physical print proof before changing its existing power position.
- Uniform card backs across factions. No clues about the card or faction.

## Faction art direction

| Realm | Primary | Accent | Palette and subject |
| --- | --- | --- | --- |
| Wings | #4CA3FF | #D3EDFF | Cold slate-blue sky, silver cloud, mountain distance, golden feather edge; recognizable North American birds and dynamic flight. |
| Fur | #A35A2C | #F5C78C | Rust, amber, umber, autumn woods and prairies; weighty mammals, distinct antlers, coats, paws and expressions. |
| Scales | #1C9A4B | #B4DF8E | Emerald, moss, muted olive and warm sun; wetland reflections or desert stone, tactile reptile scales and shells. |
| Forest | #4CAF50 | #E4DC82 | Deep canopy green, luminous golden shafts, bark, leaves and roots; monumental plants and fungi within believable habitats. |
| Myths | #6A1B9A | #F6D57C | Royal purple, ivory, gold, indigo skies; luminous magic and storybook creatures. No borrowed fantasy characters. |
| Monsters | #263238 | #C9FA77 | Blue-black, charcoal and restrained lime/silver highlights; eerie moonlit forests, rural Americana, fog and folklore silhouettes. Cryptids are legendary, not proven animals. |
| Neutral | #687582 | #D4DCE6 | Slate, parchment, natural light; elemental forces and tactical objects without faction-specific emblems. |

## Six reference illustrations
The first painterly art set is a six-panel original concept study, cropped to six square 512×512 reference assets. Final production art should be rendered individually at 1024×1024 or larger, with no added type, frames or logos. Avoid upscaling a concept crop and calling it final artwork.

| Stable ID | Reference card | Composition brief |
| --- | --- | --- |
| LW-12 | Golden Eagle Tempest Avatar | Golden eagle in powerful flight over storm-lit alpine mountains; warm light on feathers against cold clouds. |
| LF-12 | Great Moose Colossus | Massive bull moose in amber autumn woodland; readable broad antlers and believable anatomy. |
| LS-9 | Ancient Alligator Snapjaw | Low-angle American alligator in a cypress wetland, reflected sunlight, realistic armored scales. |
| LG-9 | Ancient Grovekeeper Cedar | Immense ancient cedar with twisting roots, moss, ferns and light through the canopy. |
| LM-9 | Arcane Unicorn | Ivory unicorn on a rocky rise, flowing mane, star-filled violet twilight and a gold-lit horn. |
| LC-3 | Michigan Dogman Scout | Canine-headed biped in a moonlit Michigan forest; eerie posture, no gore or violence. |

See the app's **Art guide** page to compare the six reference cards. The application has registered their expected asset paths; the legacy vectors remain visible until the corresponding files are installed.

## Asset production and acceptance
1. Select the card by permanent ID from cards.js. Read the card's ability, flavor and faction before writing its illustration brief.
2. Use the reference card for that faction as the art-direction anchor, not as a pose or scene to copy. Each creature deserves a unique composition, recognizable silhouette and appropriate habitat.
3. Compose the subject primarily in the central and right areas, leaving room in the upper-left for the live seal and ribbon. Keep important features within a 5% inset. No text inside artwork.
4. Create square master art at 1024×1024 minimum; retain original source separately if available. Export a compressed WebP for the game. A 512×512 reference is acceptable for the first prototype.
5. Store at assets/art/<stable-id>.webp and register the ID in ART_OVERRIDES in art.js. Keep the filename case exact. No external runtime image URLs.
6. Review at full-size, 145px hand-card width and 77px battlefield width. Verify species anatomy, faction identity, family-friendly treatment, strong contrast and no clipped copy. Test desktop and mobile.
7. Never change power, card rules or card IDs as part of an artwork-only commit. Record source, authorship and license for any third-party assets. Original generated images are used for this prototype.

## Maintenance
style.css owns shared geometry, type and spacing; app.js owns card markup and the reference gallery; art.js owns artwork registration and the vector fallback; cards.js is the canonical gameplay catalog. SVG fallbacks may still use the older 240×165 viewBox. Do not create per-card layout hacks. Keep rules and flavor legible at all sizes. Check the repository smoke test after any change.
