# Wild Realms v0.3 — release candidate checklist

The 128-card catalog is unchanged. The artwork registry now lists 56 selected square painterly assets (22 leaders and 34 combat units), supplied in a separate repository-ready ZIP. The registry is not evidence that the binary assets have been installed. Missing assets continue to display the SVG fallback.

## Art inventory

| Faction | Selected leaders / 4 | Selected units / 12 | Effects awaiting dedicated art |
| --- | ---: | ---: | ---: |
| Wings | 4 | 12 | 4 |
| Fur | 4 | 7 | 4 |
| Scales | 4 | 3 | 4 |
| Forest | 2 | 4 | 4 |
| Myths | 4 | 5 | 4 |
| Monsters | 4 | 3 | 4 |
| Neutral | — | — | 8 |
| Total | 22 / 24 | 34 / 72 | 32 |

Scales LS-L2–L4 and Forest LG-L1–L2 need further leader-distinction review. The existing reference art for LF-12 and LG-9 is a 512px concept crop. Other selected images were resized to at most 1024px. Incorrect species, duplicated scenes, card mockups and unrelated fantasy monsters were excluded from the package. Artwork selection does not change card IDs, rules or power.

## Remaining artwork

- [ ] LW-S1 — Migratory Crosswinds
- [ ] LW-S2 — Aerial Barrage
- [ ] LW-S3 — Thermal Updraft
- [ ] LW-S4 — Blinding Murmuration
- [ ] LF-7 — Bison Stampede Charger
- [ ] LF-8 — Badger Burrow Sentinel
- [ ] LF-9 — Boar Tusks Champion
- [ ] LF-10 — Lynx Night Prowler
- [ ] LF-11 — Bison Herd Elder
- [ ] LF-S1 — Pack Rallying Howl
- [ ] LF-S2 — Territorial Roar of the Wild
- [ ] LF-S3 — Adrenaline Rush
- [ ] LF-S4 — Predator’s Mark
- [ ] LS-1 — Swamp Rattlesnake Stalker
- [ ] LS-4 — Rock Cliff Skink
- [ ] LS-5 — Copperhead Venom Fang
- [ ] LS-6 — Desert Tortoise Shellback
- [ ] LS-7 — Sidewinder Dune Runner
- [ ] LS-8 — River Slider Sentinel
- [ ] LS-10 — Bayou Turtle Oracle
- [ ] LS-11 — Obsidian Collared Lizard
- [ ] LS-12 — Great Serpent of the Glades
- [ ] LS-S1 — Toxic Swamp Miasma
- [ ] LS-S2 — Fresh Shedding
- [ ] LS-S3 — Stone-Cold Stare
- [ ] LS-S4 — Buried Pit Trap
- [ ] LG-L3 — Mycorrhizal Root Nexus
- [ ] LG-L4 — Prairie Bloom Emissary
- [ ] LG-1 — Maple Seedling
- [ ] LG-3 — Virginia Creeper Vine Snare
- [ ] LG-5 — Douglas-Fir Canopy Guardian
- [ ] LG-7 — Mycelium Root Channeler
- [ ] LG-8 — Oak Barkwall Sentinel
- [ ] LG-10 — Sunbound Saguaro Colossus
- [ ] LG-11 — Wildflower Bloom Herald
- [ ] LG-12 — Worldroot Aspen Grove
- [ ] LG-S1 — Rapid Spring Growth
- [ ] LG-S2 — Entangling Forest Vines
- [ ] LG-S3 — Seasonal Rebirth Cycle
- [ ] LG-S4 — Photosurge Sunburst
- [ ] LM-3 — Stonebound Familiar
- [ ] LM-4 — Echoing Spirit
- [ ] LM-5 — Sky Drake
- [ ] LM-7 — Chimera Stalker
- [ ] LM-8 — River Leviathan
- [ ] LM-10 — Titanbound Giant
- [ ] LM-12 — World-Forge Dragon
- [ ] LM-S1 — Mythic Convergence
- [ ] LM-S2 — Omen of Flame
- [ ] LM-S3 — Veil of Legends
- [ ] LM-S4 — Ancestral Call
- [ ] LC-4 — Momo the Missouri Monster
- [ ] LC-5 — Skunk Ape of the Glades
- [ ] LC-6 — Fouke Monster
- [ ] LC-7 — Vanishing Hitchhiker
- [ ] LC-8 — Loveland Frogman
- [ ] LC-9 — Thunderbird of the Plains
- [ ] LC-10 — Wendigo of the Northwoods
- [ ] LC-11 — Flatwoods Monster
- [ ] LC-12 — Hopkinsville Goblin Chief
- [ ] LC-S1 — Campfire Rumors
- [ ] LC-S2 — Unexplained Footprints
- [ ] LC-S3 — Mass Hysteria
- [ ] LC-S4 — Grainy Footage
- [ ] N-1 — Sudden Storm
- [ ] N-2 — Deep Freeze
- [ ] N-3 — Heavy Shroud
- [ ] N-4 — Battle Standards
- [ ] N-5 — Sky Break
- [ ] N-6 — Tactical Retreat
- [ ] N-7 — Reinforcements
- [ ] N-8 — Last Stand

## Status and reference aids

The Statuses reader includes 19 reference tiles; battlefield markers show active unit, row and public player states. They are not deck cards. Secret traps remain concealed. Markers have short text labels and descriptive tooltips. Physical edition should use small reusable markers or reference cards for Poison, Growth, Guard, Weatherproof, Lock, Fixed, Anchored, power floors, Bond, Ambush, weather, miasma, vines, movement lock, Veil, leader-used and pass. Include generic +1/-1 or a power dial and round win markers; no new playable effects are necessary for this release.

## Before publishing a release

- [ ] Install the 56 WebP assets under assets/art and manifest.json; verify all registered image URLs resolve.
- [ ] Finish the two unillustrated leaders, 38 unillustrated combat units and 32 effect illustrations, plus provisional artwork review, for the complete illustrated edition.
- [ ] Test the game on desktop and mobile; check card copy wrapping, portrait crops, status readability, card inspection, target selection and hot-seat hand privacy.
- [ ] Validate every card's rules with targeted tests, not just simulated games. Resolve known playtest conventions (deck size, mulligans, leader action timing, ties, optional targets, resurrection, weather and round draw).
- [ ] Add a round-end score recap, explicit card targeting, save/resume and AI difficulty only after mechanics are agreed; these are proposed improvements, not currently implemented.
- [ ] Human playtest all factions and review balance.
- [ ] Confirm GitHub Pages publishes successfully; tag and publish release only after acceptance.

A playable preview can ship sooner with vector fallbacks, provided it is explicitly labeled as a mixed-art playtest. Do not label it a fully illustrated release yet.
