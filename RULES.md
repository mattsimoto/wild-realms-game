# Wild Realms — Rules and gameplay
Playtest edition 0.1

## Goal
Win two rounds in a best-of-three match. Each round is decided by total effective power across front, middle and back rows. Card advantage is often more important than winning the first round.

## Setup
Each player selects one of six factions and one of its four level-4 leaders. Each starter deck has 30 cards: 12 unique faction combat units, 4 faction effects, 8 neutral effects, and 6 additional level-1/2 unit copies (prioritizing Swarm and Bond). The leader is separate. Shuffle and draw ten cards. Player 1 starts. The app supports solo versus a local heuristic computer or two people sharing a device; no internet opponent is required.

## Turns
Choose exactly one action: deploy a unit to its printed row, play an effect, activate your leader (once per round), or pass. A card's ability may specify additional actions or different rows. Level is a rank used by card abilities, not a resource cost. Follow the target prompts. If no target exists, the applicable part of an effect does nothing. Leader abilities consume the turn. On-deploy effects resolve before end-of-turn effects. After your action, your Growth units gain power and poisoned enemy units lose one. At the start of your turn, active Toxic Swamp Miasma you created reduces the opposing affected row.

Passing ends participation in that round; the other player may continue. Passing does not tick Growth or Poison. A player with no cards can use an unused leader or pass.

## Round resolution
When both players pass, total the effective power of revealed combat units on each side. Higher score wins. Ties give both sides a round win. If one or both players have two wins, end the match (equal round wins means a draw). Otherwise, discard all board units to their owners' graveyards, clear row effects and other round-only states, reset both leaders and passes, and draw two cards each. The loser starts; after a tie, the other player from the last action starts. At most three rounds. The app stores the hand and deck across rounds.

## Card types
- Leaders: 24, four for each faction. Once-per-round abilities; no scoring power.
- Units: 72, twelve per faction. Level 1–4, base power, combat row and sometimes an ability. Italic flavor is not a rule.
- Effects: 24 faction-specific and 8 neutral. Resolve immediately unless they specify a continuing effect or trap, then discard.

## Factions
| Realm | Signature tactics | Leaders |
| --- | --- | --- |
| Wings | Scouting, moving rows, flock synergy | Bald Eagle Matriarch; Peregrine Storm Marshal; Snow Goose Flock Commander; California Condor Horizon Oracle |
| Fur | Strong front row, pack bonuses, guards | Yellowstone Alpha Wolf; Timber Wolf War Pack; Grizzly Den Matriarch; Rocky Mountain Elk King |
| Scales | Poison, shells, traps and selective removal | Everglades Alligator Sovereign; Bayou Cottonmouth Tyrant; Sonoran Desert Gila Oracle; Painted Turtle Shell Regent |
| Forest | Growth, recovery, protection, row control | Ancient Redwood Heart; Old-Growth Canopy Overmind; Mycorrhizal Root Nexus; Prairie Bloom Emissary |
| Myths | Dramatic high-power units, magical protection, resurrection | Dragon Sovereign; Phoenix Regent; Starfield Oracle; Colossus King |
| Monsters | Cryptid folklore, concealed threats and hand disruption | Bigfoot of the Cascades; Mothman of Point Pleasant; Michigan Dogman; Jersey Devil of the Pine Barrens |

## Keyword reference
- **On deploy:** Resolve the ability when openly played from hand or deck. A summoned/resurrected quiet copy does not repeat deploy abilities.
- **Swarm:** Play all remaining copies of the same card from your deck onto its row.
- **Bond:** Each other revealed matching copy on the row adds one effective power.
- **Scout:** Draw one, then discard one from hand.
- **Guard:** Prevent the first instance of power damage to the protected unit; then remove Guard.
- **Weatherproof:** Ignore active weather score reduction and miasma damage.
- **Inspire:** Grant the stated bonus to the specified allies.
- **Ambush:** A hidden unit scores zero; reveal it when the enemy deploys on the corresponding row, then resolve its ability. Traps and Grainy Footage wait for their printed triggers.
- **Resurrect:** Choose an eligible graveyard unit, reset it to base power plus or minus the stated modifier (minimum one), and place on the specified or default row. Do not retrigger deploy.
- **Poison:** At the end of the poison inflictor's subsequent actions (including the one that applied it), lose one power; does not stack.
- **Growth:** Gain one power after each of your actions up to the printed cumulative cap; default granted cap is +4.
- **Lock:** Cannot move or receive positive boosts this round.
- **Hex:** Reduce a unit's current underlying power to one, subject to Guard and power floors.
- **Weather:** Sudden Storm (back), Deep Freeze (front), Heavy Shroud (middle) set the effective power of non-Weatherproof units on both sides to one without modifying underlying power. Sky Break removes all row effects, including miasma.
- **Destroyed:** A unit at zero power is removed to graveyard (Phoenix Herald can return once). A damage floor prevents reductions below the stated value.
- **Return to hand:** Remove from battlefield; replay at base power unless stated otherwise.

## Digital edition decisions / known limitations
Card catalogue is the source of all individual rules; the in-app Cards reader can filter all 128 cards by faction, type and keyword. Select a card to inspect it. Optional “up to” effects currently choose the available number of eligible targets up to the limit; the interface uses numbered prompts and defaults to the first choice if canceled. Deck construction uses fixed starter recipes; no deck editor or online matchmaking in this edition. Ambushes that never trigger contribute no points. The engine uses underlying power for damage and boosts, effective power for scoring. The original catalog's undefined default Growth cap, timing, draw schedule and tie handling are playtest conventions, not previously established rules. Balance has not yet been validated with human playtesting.
