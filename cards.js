// Stable IDs: L = leader, S = effect; numbers = units. Do not recycle IDs.
const FACTIONS = {
 LW:{name:"Wings",color:"#4ca3ff",accent:"#d3edff",symbol:"wing",theme:"Open skies • mobility"},
 LF:{name:"Fur",color:"#a35a2c",accent:"#f5c78c",symbol:"paw",theme:"Woodlands • pack strength"},
 LS:{name:"Scales",color:"#1c9a4b",accent:"#b4df8e",symbol:"lizard",theme:"Wetlands • poison"},
 LG:{name:"Forest",color:"#4caf50",accent:"#e4dc82",symbol:"leaf",theme:"Ancient groves • growth"},
 LM:{name:"Myths",color:"#6a1b9a",accent:"#f6d57c",symbol:"unicorn",theme:"Enchanted skies • legendary power"},
 LC:{name:"Monsters",color:"#263238",accent:"#c9fa77",symbol:"foot",theme:"Twilight Americana • surprises"},
 N:{name:"Neutral",color:"#687582",accent:"#d4dce6",symbol:"star",theme:"Shared tactics"}
};
// name|row|level|power|art subject|rules|flavor
const RAW = {
LW:`Bald Eagle Matriarch|leader|4|0|eagle|Once per round: Move an ally to another row and boost it by 2.
Peregrine Storm Marshal|leader|4|0|falcon|Once per round: All enemies on a chosen row lose 1.
Snow Goose Flock Commander|leader|4|0|goose|Once per round: Your level 1 units on a chosen row gain 1.
California Condor Horizon Oracle|leader|4|0|condor|Once per round: Scout; boost the drawn unit by 1 if kept.
Red-Wing Swarm|front|1|3|blackbird|SWARM: Play all other copies from your deck here.|Wings flash red over the reeds.
Cliff Swallow Sentinel|back|1|4|swallow|WEATHERPROOF: Immune to row effects.|She waits where the river carves stone.
Gannet Storm Diver|front|1|4|gannet|No ability.|He dives without a ripple of fear.
Turkey Vulture Sky Scout|middle|1|2|vulture|SCOUT: Draw 1, then discard 1.|Circling high, nothing escapes her gaze.
Northern Harrier Wing Pair|front|2|5|harrier|BOND: +1 for each other copy on this row.|They hunt in perfect icy silence.
Bald Eagle Horizon Watcher|back|2|5|eagle|INSPIRE: On deploy, other allies here gain 1.|A shadow on the wind, judging all below.
Swainson’s Sun Soarer|middle|2|6|hawk|On deploy: May move to another row and gain 1.|Riding warm currents toward far horizons.
Osprey Gale Striker|front|2|6|osprey|AMBUSH: Next enemy played here loses 2.|Talons tuck, storm eyes fixed on prey.
Canada Goose Phalanx Captain|front|3|8|goose|On deploy: Your level 1 units here gain 1.|No one marches like a goose on duty.
Raven Storm Herald|back|3|7|raven|RESURRECT a level 1 unit here at −1.|A single croak calls the storm.
Snowy Owl Cloud Commander|middle|3|7|owl|On deploy: Move an enemy to another row; it loses 1.|Snowlight clings to every feather.
Golden Eagle Tempest Avatar|middle|4|11|gold eagle|WEATHERPROOF. On deploy: All your units gain 1.|Gold and thunder crown the open sky.
Migratory Crosswinds|effect|0|0|wind|Move up to 3 allies; each gains 1.
Aerial Barrage|effect|0|0|storm|Choose a row; deal 3 damage to up to 2 enemies there.
Thermal Updraft|effect|0|0|wind|RESURRECT an ally to your back row at −2.
Blinding Murmuration|effect|0|0|flock|Opponent cannot move units this round.`,
LF:`Yellowstone Alpha Wolf|leader|4|0|wolf|Once per round: Boost your weakest unit by 3.
Timber Wolf War Pack|leader|4|0|wolf|Once per round: Play a level 1 Fur unit from deck to front.
Grizzly Den Matriarch|leader|4|0|grizzly|Once per round: RESURRECT a level 1 unit to back at −1.
Rocky Mountain Elk King|leader|4|0|elk|Once per round: An ally gains GUARD and 1.
Wolf Pack Forager|front|1|4|wolf|BOND: +1 for each other copy here.|The pack lives where trails cross.
Canyon Ridge Cougar|middle|1|3|cougar|On deploy: If alone on this row, gain 2.|She owns every ledge in this canyon.
Black Bear Den Guardian|front|1|5|bear|GUARD your strongest ally.|Nothing reaches the den without his leave.
Coyote Trail Howler|back|1|2|coyote|On deploy: Boost a Fur unit by 2.|Songs of dusk carry on his howl.
Prairie Lion Hunter|front|2|6|cougar|On deploy: Strongest enemy here loses 2.|Grass bends before her silent charge.
Caribou Herd Scout|middle|2|3|caribou|SCOUT: Draw 1, then discard 1.|Antlers catch the northern starlight.
Bison Stampede Charger|front|2|6|bison|SWARM if another Fur ally is already on front.|When they run, the earth remembers.
Badger Burrow Sentinel|back|2|5|badger|WEATHERPROOF.|Short legs, sharp teeth, endless patience.
Boar Tusks Champion|front|3|9|boar|On deploy: Gain 1 if another level 3+ ally exists.|Tusks first, questions never.
Lynx Night Prowler|middle|3|7|lynx|AMBUSH: Next enemy played here loses 3.|Yellow eyes draw maps in the dark.
Bison Herd Elder|back|3|6|bison|RESURRECT a level 1 Fur unit at −1.|She has seen a hundred winters.
Great Moose Colossus|front|4|12|moose|Card effects cannot reduce this below 6.|The forest parts for his antlers.
Pack Rallying Howl|effect|0|0|wolf|All allies on a chosen row gain 2.
Territorial Roar of the Wild|effect|0|0|bear|Front-row enemies lose 1; front-row allies gain 1.
Adrenaline Rush|effect|0|0|spark|An ally cannot fall below base power this round.
Predator’s Mark|effect|0|0|claw|HEX: Set an enemy to 1 power.`,
LS:`Everglades Alligator Sovereign|leader|4|0|alligator|Once per round: POISON up to 3 enemies.
Bayou Cottonmouth Tyrant|leader|4|0|snake|Once per round: A poisoned enemy loses 2.
Sonoran Desert Gila Oracle|leader|4|0|gila|Once per round: Look at top 3; draw 1, order the rest.
Painted Turtle Shell Regent|leader|4|0|turtle|Once per round: Up to 2 allies gain WEATHERPROOF and 1.
Swamp Rattlesnake Stalker|front|1|3|rattlesnake|On deploy: POISON an enemy here.|A warning shakes in every rattle.
Bog Snapping Turtle|back|1|4|snapper|WEATHERPROOF.|Old shell, older wisdom.
Desert Horned Lizard Ambusher|middle|1|3|horned lizard|AMBUSH: Next enemy played here is set to 1.|Still as stone until it strikes.
Rock Cliff Skink|back|1|2|skink|SWARM: Play other copies from deck here.|Tiny feet, quick as falling sand.
Copperhead Venom Fang|front|2|5|copperhead|On deploy: POISON an enemy.|Steps between roots taste of venom.
Desert Tortoise Shellback|front|2|6|tortoise|GUARD itself against the first damage.|Slow shell, sudden bite.
Sidewinder Dune Runner|middle|2|5|sidewinder|On deploy: May move to another row and gain 1.|He writes zigzags across the dunes.
River Slider Sentinel|back|2|4|slider|On deploy: Remove row effects here.|River sun warms every scale.
Ancient Alligator Snapjaw|front|3|8|alligator|On deploy: Strongest enemy loses 3.|The swamp keeps his secrets well.
Bayou Turtle Oracle|back|3|6|turtle|On deploy: Look at top 3; play 1, order the rest.|She remembers every tide and moon.
Obsidian Collared Lizard|middle|3|7|collared lizard|Whenever opponent plays an effect, gain 2.|Jewels of dusk glitter on his back.
Great Serpent of the Glades|middle|4|11|serpent|On deploy: POISON up to 2 enemies.|The waterline trembles when it moves.
Toxic Swamp Miasma|effect|0|0|fog|Choose enemy row: Its units lose 1 at start of your turns.
Fresh Shedding|effect|0|0|snake|Remove negative effects from an ally; boost by 2.
Stone-Cold Stare|effect|0|0|eye|Set all level 1 enemies to 1.
Buried Pit Trap|effect|0|0|trap|AMBUSH: Next enemy played on chosen row triggers destruction of a random level 1–2 enemy there.`,
LG:`Ancient Redwood Heart|leader|4|0|redwood|Once per round: An ally gains 1 and GROWTH (cap +4).
Old-Growth Canopy Overmind|leader|4|0|forest|Once per round: All your GROWTH units gain 1.
Mycorrhizal Root Nexus|leader|4|0|roots|Once per round: RESURRECT level 1 Forest unit to back at base power.
Prairie Bloom Emissary|leader|4|0|wildflowers|Once per round: Draw 1; if it has GROWTH, you may play it at −1.
Maple Seedling|back|1|1|maple|GROWTH: +1 after your turns, up to +4.|A future forest in one leaf.
Blackberry Thorn Creeper|front|1|3|blackberry|When damaged by enemy unit, that unit loses 1.|Sweet fruit, sharper thorns.
Virginia Creeper Vine Snare|middle|1|2|vine|On deploy: LOCK an enemy: no movement or boosts.|Vines listen more than they speak.
Clover Blooming Cluster|back|1|2|clover|SWARM: Play other copies from deck here.|Lucky leaves crowd together in clover.
Douglas-Fir Canopy Guardian|front|2|5|fir|GUARD adjacent allies against first damage.|Roots deep, branches ready to shield.
Forest Mushroom Spore Emitter|middle|2|3|mushroom|On deploy: Enemies here lose 1.|Spores drift like quiet warnings.
Mycelium Root Channeler|back|2|4|roots|Whenever you play a GROWTH unit, it gains 1.|Invisible threads share silent news.
Oak Barkwall Sentinel|front|2|6|oak|WEATHERPROOF.|Storms break themselves on this bark.
Ancient Grovekeeper Cedar|back|3|7|cedar|RESURRECT a level 1 Forest unit at base power.|Old rings, older stories.
Sunbound Saguaro Colossus|front|3|8|cactus|Whenever a row effect is played, gain 2.|Desert suns carve crowns in her skin.
Wildflower Bloom Herald|middle|3|6|wildflowers|On deploy: Other Forest allies gain 1.|Colors shout where grasses once whispered.
Worldroot Aspen Grove|back|4|10|aspen|Shuffle up to 2 level 1 units from graveyard into deck; draw 1.|One grove, a thousand quiet hearts.
Rapid Spring Growth|effect|0|0|sprout|Give an ally GROWTH (cap +3).
Entangling Forest Vines|effect|0|0|vine|Enemies on chosen row lose 1 and cannot move this round.
Seasonal Rebirth Cycle|effect|0|0|flower|Shuffle a graveyard unit into deck; draw 2, discard 1.
Photosurge Sunburst|effect|0|0|sun|Double current power of your GROWTH units for this round.`,
LM:`Dragon Sovereign|leader|4|0|dragon|Once per round: An ally gains 2 and WEATHERPROOF.
Phoenix Regent|leader|4|0|phoenix|Once per round: RESURRECT a level 1–2 unit at −2.
Starfield Oracle|leader|4|0|stars|Once per round: Look at top 3; draw 1, order rest.
Colossus King|leader|4|0|giant|Once per round: Strongest ally gains 3 and cannot move.
Ember Whelp|front|1|3|baby dragon|On deploy: An enemy here loses 1.|Small flame, big plans.
Mist Sprite|back|1|2|sprite|SCOUT: Draw 1, discard 1.|She hides in the softest fog.
Stonebound Familiar|middle|1|3|golem|GUARD a chosen ally.|Stone hearts still beat for friends.
Echoing Spirit|back|1|2|ghost|SWARM: Play other copies from deck here.|Echoes gather where it floats.
Sky Drake|front|2|6|drake|WEATHERPROOF.|Clouds part when he roars.
Phoenix Herald|back|2|4|phoenix|First destruction: RESURRECT itself here at −2.|Ash today, wings tomorrow.
Chimera Stalker|middle|2|5|chimera|AMBUSH: Next enemy played here loses 2.|Three heads, zero patience.
River Leviathan|front|2|7|leviathan|Cannot be moved by enemy effects.|River gods ride on its back.
Arcane Unicorn|middle|3|7|unicorn|INSPIRE: Other allies here gain 1.|Her horn hums with quiet starlight.
Titanbound Giant|front|3|9|giant|On deploy: Gain 2 if outnumbered on this row.|Mountains lean when he walks.
Celestial Griffin|back|3|6|griffin|On deploy: An ally gains WEATHERPROOF and 1.|Sky and lion both in one.
World-Forge Dragon|front|4|11|dragon|On deploy: Deal 2 to all other units here on both sides; gain 1 per unit damaged.|Its breath forged the first peaks.
Mythic Convergence|effect|0|0|phoenix|RESURRECT your highest-level graveyard unit at −2.
Omen of Flame|effect|0|0|fire|Deal 3 to a unit; if destroyed, random ally gains its base power.
Veil of Legends|effect|0|0|stars|Your level 3–4 units cannot be targeted by enemy effects this round.
Ancestral Call|effect|0|0|horn|Draw 2 units; discard 1 card.`,
LC:`Bigfoot of the Cascades|leader|4|0|bigfoot|Once per round: Play a level 1 Monsters unit face-down on any row.
Mothman of Point Pleasant|leader|4|0|mothman|Once per round: Reveal random enemy hand card; draw 1.
Michigan Dogman|leader|4|0|dogman|Once per round: POISON an enemy; an ally gains 1.
Jersey Devil of the Pine Barrens|leader|4|0|jersey devil|Once per round: Reveal enemy deck top; either enemy draws it or bottom it and both draw 1.
Lizard Man of Scape Ore Swamp|middle|1|2|lizard man|AMBUSH: Next enemy played here loses 2.|Eyes like lanterns in swamp fog.
Fresno Nightcrawler|back|1|2|nightcrawler|GROWTH: +1 after your turns, cap +3.|Just two legs and a mystery.
Michigan Dogman Scout|front|1|3|dogman|On deploy: POISON an enemy here.|Every story starts with a growl.
Momo the Missouri Monster|middle|1|3|momo|On deploy: Reveal random enemy hand card.|The woods go silent when it passes.
Skunk Ape of the Glades|back|2|4|skunk ape|WEATHERPROOF.|You smell him before you look up.
Fouke Monster|front|2|5|fouke|BOND: +1 for each other copy here.|Something huge moves by the creek.
Vanishing Hitchhiker|middle|2|4|hitchhiker|Once per copy: At end of turn may return to hand; replay at −1.|She is never quite where you left her.
Loveland Frogman|back|2|3|frogman|On deploy: Look at enemy deck top; may move it to bottom.|Glowing eyes by the river bridge.
Thunderbird of the Plains|middle|3|7|thunderbird|HEX: Set an enemy to 1.|Thunder follows wings no one sees.
Wendigo of the Northwoods|front|3|8|wendigo|At base power, cannot be targeted by enemy abilities.|Hunger wrapped in winter wind.
Flatwoods Monster|back|3|6|flatwoods|RESURRECT a level 1 Monsters unit here at −1.|Metal air and hissed alarm.
Hopkinsville Goblin Chief|middle|4|10|goblin|Choose: Enemy discards random card OR resurrect a level 1–2 unit at base power.|Tiny footprints around the old barn.
Campfire Rumors|effect|0|0|campfire|Both draw 1; opponent discards random card.
Unexplained Footprints|effect|0|0|foot|Return an ally to hand; draw 1.
Mass Hysteria|effect|0|0|fog|All enemies lose 1; draw 1 if any destroyed.
Grainy Footage|effect|0|0|camera|AMBUSH: Cancel opponent’s next effect and draw 1.`,
N:`Sudden Storm|effect|0|0|storm|Row effect: Back units on both sides are set to 1.
Deep Freeze|effect|0|0|ice|Row effect: Front units on both sides are set to 1.
Heavy Shroud|effect|0|0|fog|Row effect: Middle units on both sides are set to 1.
Battle Standards|effect|0|0|banner|Double power of all allies on a chosen row.
Sky Break|effect|0|0|sun|Remove all row effects.
Tactical Retreat|effect|0|0|wind|Return an ally to hand, then play a different unit from hand.
Reinforcements|effect|0|0|banner|Play a level 1 unit from deck onto any row.
Last Stand|effect|0|0|spark|If last card in hand, all allies gain 1.`
};
const CARDS=Object.entries(RAW).flatMap(([f,lines])=>lines.split("\n").map((line,i)=>{
const [name,row,level,power,subject,rules,flavor=""]=line.split("|");
const id=f==="N"?"N-"+(i+1):f+"-"+(i<4?"L"+(i+1):i<16?i-3:"S"+(i-15));
return Object.freeze({id,f,name,row,level:+level,power:+power,subject,rules,flavor});
}));
const CATALOG=Object.fromEntries(CARDS.map(c=>[c.id,c]));
