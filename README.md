# Wild Realms

**A Card Game of Nature, Myths, and Monsters**

An original, illustrated tactical card game for solo play against a computer or two players sharing a device. Inspired by three-row, best-of-three card battles. Built with plain HTML, CSS, JavaScript and original SVG illustrations; no backend, dependencies, API keys or build step.

## Play

Open [the GitHub Pages edition](https://mattsimoto.github.io/wild-realms-game/) once Pages is enabled. Alternatively, clone or download this repository and open `index.html` in a modern browser.

### GitHub Pages setup
1. Open this repository's Settings → Pages.
2. Under Build and deployment, select Deploy from a branch.
3. Select `main` and `/ (root)`, then Save.
4. After GitHub publishes the site, use the Pages URL above.

## Game at a glance
Choose one of six factions and one of its four leaders. Each player has a 30-card starter deck and draws ten cards at the start. Play a unit to its printed front, middle or back row, play an effect, activate a leader, or pass. A leader can act once per round. When both pass, the higher total effective power wins the round. Carry your remaining hand into the next round and draw two additional cards. First to two round wins takes the match; ties count for both players.

| Faction | Strength | Visual identity |
| --- | --- | --- |
| Wings | Mobility, scouting and flock synergy | Sky blue, feathers and open skies |
| Fur | Pack bonuses, raw strength and defense | Rust, fur and woodland |
| Scales | Poison, traps and armor | Emerald, wetlands and shell patterns |
| Forest | Growth and rebirth | Leaf green, vines and sunlight |
| Myths | Legendary power and magical protection | Purple and gold |
| Monsters | Ambushes and disruption | Charcoal and lime, twilight Americana |

The Art guide tab presents the six reference cards in the new portrait-first layout. See [artwork setup](assets/art/README.md) to install the first painterly asset pack. Missing assets retain their original vector illustrations.

The 128-card library contains 24 leaders, 72 units and 32 effects. The Cards reader in the app provides full rules for individual cards, illustrations and flavor text. The Rules reader explains the match, faction mechanics and keywords.

## Documentation
- [Full rules and keyword reference](RULES.md)
- [Overarching visual standard and faction art direction](STYLE_GUIDE.md)
- [Artwork replacement instructions](assets/art/README.md)

## Repository architecture
| File | Responsibility |
| --- | --- |
| index.html | App shell and navigation |
| cards.js | Single canonical 128-card catalog; stable card IDs |
| engine.js | Match state, turn order, card interactions and computer tactics |
| art.js | Faction-specific original vector art and overrides |
| style.css | Shared card and app layout, design tokens and mobile styles |
| app.js | Setup, battle UI, card reader and rules reader |
| tests/smoke.cjs | Dependency-free automated smoke test |

Run `node tests/smoke.cjs` to check catalog counts, starter deck construction, every illustration, JavaScript syntax and simulated faction matchups.

## Art and balance status
This is a playable prototype, not a finished commercial release. All cards have original vector fallback illustrations. Version 0.2 establishes a painterly, Gwent-inspired card layout and six faction references; the first painterly files are supplied separately and must be installed in assets/art. Use the style guide and asset overrides for bespoke final art. The local AI is heuristic, not a remote language model. Two-player is hot-seat, not online multiplayer. Starter deck construction, tie handling, optional targets, resurrection and timing conventions are documented in RULES.md and remain open to human balance testing.

## v0.3 release candidate
The app has a Statuses reader with 19 reference cards and live status markers on the battlefield. These are reference aids, not playable cards. The 128-card catalog and engine are unchanged. A separate 56-asset painterly art package is registered, but its binary files must be installed under assets/art before the new art is visible. See [installation](assets/art/README.md) and the [release checklist](RELEASE_CHECKLIST.md). This is not yet the complete illustrated release.
