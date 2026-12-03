# Wild Realms visual standard

## Identity
Wild Realms — A Card Game of Nature, Myths, and Monsters. An illustrated naturalist's field guide crossed with a fairytale bestiary. Target audience: families and older children. Adventure and mystery rather than gore. Use bold silhouettes, legible expressions and warm, layered light. No borrowed Witcher/Gwent imagery, logos, fonts or characters.

## Universal card anatomy
Portrait 5:7 ratio (physical card 2.5 × 3.5 inches). Keep text in a 10px-equivalent inset; keep the art separate from text. Titles use regular-weight serif type, faction labels are smaller and bold, rules are dark readable sans serif, and flavor is italic with a visible gap below the rules. The bottom line identifies row and level; combat units have a bold value in a white outlined energy circle. Leader and effect cards have no energy circle. In the digital layout, cards can grow vertically rather than clipping text. Use the same component everywhere.

Illustration window: 240 × 165 SVG viewBox (roughly 1.45:1). Design a clear focal subject against a layered habitat, with foreground/middle/background depth. Fill the entire art window; no captions, logos, card borders or rules text inside art. Keep important subject details inside an inset of 5% on all sides. Avoid thin hairline details at card size. At full print resolution, raster originals should be at least 1000 × 688 px; SVG is preferred for the vector edition.

## Faction subthemes
| Faction | Primary | Accent | Art direction |
| --- | --- | --- | --- |
| Wings | #4CA3FF | #D3EDFF | Airy blue skies, silver clouds, feather shapes, flight silhouettes, cliff and wetland habitats. Show real North American birds with recognizable plumage and beaks. |
| Fur | #A35A2C | #F5C78C | Woodland amber, rust, bark and fur textures, earthy ridges and prairies. Real North American mammals, distinct antlers, ears, tails and coats. |
| Scales | #1C9A4B | #B4DF8E | Emerald wetlands and sunlit deserts, scale and shell geometry, reflective water. Accurate reptile silhouettes; no invented species for real animals. |
| Forest | #4CAF50 | #E4DC82 | Canopy green, root networks, leaf veins, spores, sunlight, moss and flowers. Native North American plant and fungal subjects where defined. |
| Myths | #6A1B9A | #F6D57C | Royal purple, gilded stars, enchanted skies, mountain citadels. Friendly fantasy dragons, unicorns, sprites, phoenixes and griffins; luminous magic. |
| Monsters | #263238 | #C9FA77 | Charcoal indigo, lime glints, moonlit American woods, swamp fog, roadside mysteries. Refer to US folklore; depict reported legends as folklore, not proven animals. |
| Neutral | #687582 | #D4DCE6 | Silver slate, simple elemental shapes and tactical objects. No faction-specific markings. |

## Shared visual vocabulary
Use a single lighting direction, layered silhouettes, restrained outlines, and a recurring gold/cream detail. The card back is identical across factions to prevent revealing which card is drawn; use dark teal, gold type and repeating textures. Use the game title and tagline without extra labels. Never vary the back by faction or card type.

## Art maintenance
The catalog's immutable ID is the asset key (for example LM-9 = Arcane Unicorn). The `subject` field in cards.js selects the initial vector illustration. art.js contains the shared palette and illustration functions, with stable seeded scene variation for each ID. The playtest art is stylized vector art, not final bespoke species portraits. Add final artwork in `assets/art/<card-id>.svg` or .webp and set `ART_OVERRIDES["LM-9"]="assets/art/LM-9.svg"` in art.js. No change to rules or power is necessary.

Before merging an asset: check small card-size readability, species/folklore fit, no words inside the artwork, appropriate family-friendly treatment, and consistent palette. Record credits and licensing for any external artwork. Prefer original assets. Never use a random external image URL at runtime. Keep all assets in the repository.

## Layout maintenance
style.css is the source of shared typography, spacing, card anatomy and responsive layout. Do not use per-card text-position hacks. Wrap long titles and rules; let cards grow rather than truncate abilities or overlap flavor. Ensure high-contrast labels, keyboard focus, and touch targets. Check mobile and desktop sizes, and print proofs when maintaining the physical edition.
