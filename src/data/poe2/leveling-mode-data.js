/**
 * PoE 2 Leveling Mode data — v2 step schema (speedrun campaign route).
 *
 * Game: Path of Exile 2. Schema: `.claude/knowledge/poe2/ux/leveling-mode-revamp-brief.md` §6.
 *
 * 2026-12-09 — rewritten from the v1 zone-card shape to ordered steps; patch 0.5.5e.
 * Sources (all paraphrased, own wording):
 *   - `.claude/knowledge/poe2/cached/act1-speedrun-route-guythatdies.md` (primary Act 1 route)
 *   - `.claude/knowledge/poe2/cached/campaign-speedrun-route.md` (Acts 1–4: poe2db 0.5 game
 *     data, fetched 2026-12-09, + Maxroll 0.5 / 0.5.5 guides; reward tags; owner rulings)
 *
 * STATUS: Acts 1–4 are `provisional`. Their zones, waypoints, bosses and permanent rewards
 * were checked against 1.0.1 game data on 2026-12-30
 * (`.claude/knowledge/poe2/cached/campaign-route-1.0.md`); tips, danger lines and optional
 * detours are carried over from 0.5.5 and nothing was checked in game. Acts 5–6 are
 * `pending` stubs; a first route for them is in the same cache file.
 *
 * Shape (per act): `status`, `verifiedFor`, `levelRange` (act band only — no per-boss
 * targets, owner ruling), `source`, a `zones` map keyed by zone id, and ordered `steps[]`.
 * Step rules:
 *   - `id` is an authored slug, never index-based. v1 reward ids are reused as step ids
 *     where the reward still exists, so v1 progress migrates.
 *   - `kind` ∈ STEP_KINDS. A permanent bonus is always `kind: "reward"` with
 *     `permanent: true` and is never `optional`. Boss steps may carry a non-permanent
 *     `reward` (gem / item drop on the critical path). `danger` is one line, on bosses and
 *     on reward steps that are boss kills.
 *   - `optional: true` + `skipReason` = BUILD / SKIP detours (stub in Speed pace).
 *   - `items[]` only on `kind: "town"` steps; an item may carry `buildTags` or `split`.
 *   - Build-dependent lines use `split: { attack, caster, minion }` or `buildTags`.
 *   - LEAGUE-only zones (Kalguur Expedition sub-areas, Plunder's Point) are omitted.
 *   - Town `level` is null: poe2db town area levels are not progress levels.
 * Passive points read "+2 Passive Points" (owner ruling 2026-12-09: weapon-set points are
 * normal passive points). Checked by `scripts/poe2-data/lint-leveling.mjs`.
 */

export const LEVELING_DATA_VERSION = "1.0";

export const STEP_KINDS = ["route", "boss", "reward", "town", "tip"];

export const REWARD_TYPES = [
  "spirit", "passive", "resist", "life", "mana", "bench", "charm-slot", "attribute",
  "ascendancy", "buff", "skillGem", "supportGem", "spiritGem", "rune", "item",
];

export const BUILD_TAGS = ["attack", "caster", "minion"];

const ACT1_SOURCE = ".claude/knowledge/poe2/cached/act1-speedrun-route-guythatdies.md";
const ACT2_SOURCE = ".claude/knowledge/poe2/cached/act2-speedrun-route-guythatdies.md";
const ROUTE_SOURCE =".claude/knowledge/poe2/cached/campaign-speedrun-route.md";

// Route authors credited on the act page. `youtube` is filled once confirmed.
const GUYTHATDIES = { name: "GuyThatDies", youtube: null };

const PASSIVES ={ type: "passive", value: 2, label: "+2 Passive Points" };

export const poe2LevelingActs = [
  // ─── Act 1 ─────────────────────────────────────────────────────────────────
  {
    id: "act1",
    label: "Act 1",
    status: "provisional",
    verifiedFor: "1.0.1",
    levelRange: { enter: 1, exit: 15 },
    source: ACT1_SOURCE,
    credit: { ...GUYTHATDIES, guide: "https://mobalytics.gg/poe-2/guides/act-1-guide-guythatdies" },
    zones: {
      "act1-the-riverbank": { name: "The Riverbank", level: 1, hasWaypoint: false, isTown: false },
      "act1-clearfell-encampment": { name: "Clearfell Encampment", level: null, hasWaypoint: true, isTown: true, accessedFrom: "The Riverbank" },
      "act1-clearfell": { name: "Clearfell", level: 2, hasWaypoint: true, isTown: false, accessedFrom: "Clearfell Encampment", areaHint: "Mud Burrow on the right; Grelwood exit top-right" },
      "act1-mud-burrow": { name: "Mud Burrow", level: 3, hasWaypoint: false, isTown: false, accessedFrom: "Clearfell", areaHint: "Dead end" },
      "act1-the-grelwood": { name: "The Grelwood", level: 4, hasWaypoint: true, isTown: false, accessedFrom: "Clearfell", areaHint: "Hub: Red Vale first, Tree of Souls on the return" },
      "act1-the-red-vale": { name: "The Red Vale", level: 5, hasWaypoint: true, isTown: false, accessedFrom: "The Grelwood" },
      "act1-the-grim-tangle": { name: "The Grim Tangle", level: 6, hasWaypoint: true, isTown: false, accessedFrom: "The Grelwood" },
      "act1-cemetery-of-the-eternals": { name: "Cemetery of the Eternals", level: 7, hasWaypoint: true, isTown: false, accessedFrom: "The Grim Tangle", areaHint: "Hub for the Tomb and the Mausoleum" },
      "act1-tomb-of-the-consort": { name: "Tomb of the Consort", level: 8, hasWaypoint: true, isTown: false, accessedFrom: "Cemetery of the Eternals", areaHint: "Dead end" },
      "act1-mausoleum-of-the-praetor": { name: "Mausoleum of the Praetor", level: 8, hasWaypoint: true, isTown: false, accessedFrom: "Cemetery of the Eternals", areaHint: "Dead end; hidden lever" },
      "act1-hunting-grounds": { name: "Hunting Grounds", level: 10, hasWaypoint: true, isTown: false, accessedFrom: "Cemetery of the Eternals", areaHint: "Branches to Freythorn and Ogham Farmlands" },
      "act1-freythorn": { name: "Freythorn", level: 11, hasWaypoint: true, isTown: false, accessedFrom: "Hunting Grounds", areaHint: "Dead end" },
      "act1-ogham-farmlands": { name: "Ogham Farmlands", level: 12, hasWaypoint: true, isTown: false, accessedFrom: "Hunting Grounds" },
      "act1-ogham-village": { name: "Ogham Village", level: 13, hasWaypoint: true, isTown: false, accessedFrom: "Ogham Farmlands" },
      "act1-the-manor-ramparts": { name: "The Manor Ramparts", level: 14, hasWaypoint: true, isTown: false, accessedFrom: "Ogham Village" },
      "act1-ogham-manor": { name: "Ogham Manor", level: 15, hasWaypoint: true, isTown: false, accessedFrom: "The Manor Ramparts", areaHint: "Candlemass on floor 1; lift down to Geonor" },
    },
    steps: [
      { id: "act1-tip-speed-basics", zone: "act1-the-riverbank", kind: "tip", text: "ESC skips NPC dialogue; checkpoints double as in-zone teleports" },
      { id: "act1-riverbank-run", zone: "act1-the-riverbank", kind: "route", text: "Pick up a weapon and gem, run past packs to the Miller" },
      { id: "act1-riverbank-bloated-miller", zone: "act1-the-riverbank", kind: "boss", text: "The Bloated Miller", danger: "Heavy slam — keep life topped up" },
      { id: "act1-reaching-clearfell-skillgem", zone: "act1-clearfell-encampment", kind: "reward", text: "Renly: first skill gem", reward: { type: "skillGem", label: "Uncut Skill Gem (L1)" } },
      { id: "act1-encampment-talisman", zone: "act1-clearfell-encampment", kind: "tip", text: "Renly's talisman only pays off for a wolf-form weapon swap" },
      { id: "act1-clearfell-campfire-gem", zone: "act1-clearfell", kind: "reward", text: "Campsite gem", reward: { type: "skillGem", label: "Uncut Skill Gem (L1)" } },
      { id: "act1-beira-coldres", zone: "act1-clearfell", kind: "reward", text: "Frostblood Ritual → Beira of the Rotten Pack", danger: "Summons wolves — don't get surrounded", permanent: true, reward: { type: "resist", value: 10, element: "cold", label: "+10% Cold Resistance", missable: true } },
      { id: "act1-mud-burrow-devourer", zone: "act1-mud-burrow", kind: "reward", text: "The Devourer → L2 skill gem, support gem, 100 gold", optional: true, skipReason: "dead-end side zone", reward: { type: "skillGem", label: "Uncut Skill Gem (L2) + Uncut Support Gem" } },
      { id: "act1-grelwood-areagne", zone: "act1-the-grelwood", kind: "reward", text: "Areagne's hut: cauldron, flasks, kill Areagne", reward: { type: "supportGem", label: "Uncut Support Gem" } },
      { id: "act1-grelwood-brambleghast", zone: "act1-the-grelwood", kind: "reward", text: "The Brambleghast → L2 skill gem", optional: true, skipReason: "tanky", reward: { type: "skillGem", label: "Uncut Skill Gem (L2)" } },
      { id: "act1-grelwood-to-red-vale", zone: "act1-the-grelwood", kind: "route", text: "Go to the Red Vale first; the Tree of Souls comes later" },
      { id: "act1-red-vale-obelisks", zone: "act1-the-red-vale", kind: "route", text: "Light the 3 Obelisks of Rust (first two spawn Ezomyte packs)" },
      { id: "act1-red-vale-rust-king", zone: "act1-the-red-vale", kind: "boss", text: "Third obelisk → The Rust King", reward: { type: "skillGem", label: "Uncut Skill Gem (L3)" } },
      { id: "act1-red-vale-refined-arms", zone: "act1-the-red-vale", kind: "reward", text: "Open the Refined Arms chests (every martial weapon type)", optional: true, skipReason: "martial weapons only", buildTags: ["attack"], reward: { type: "item", label: "Martial weapons" } },
      {
        id: "act1-town-runed-spikes", zone: "act1-clearfell-encampment", kind: "town", text: "Portal to town",
        items: [
          { id: "act1-town-runed-spikes-renly", text: "Renly: collect the Runed Spikes" },
          { id: "act1-town-runed-spikes-boots", text: "Renly: boots with movement speed" },
          { id: "act1-town-runed-spikes-weapon", text: "Weapon upgrade", split: { attack: "Renly weapon + added-damage gloves", caster: "Una's weapon", minion: "Una's weapon" } },
          { id: "act1-town-runed-spikes-id", text: "ID rares and sell; leave magics you won't use unidentified" },
        ],
      },
      { id: "act1-grelwood-tree-of-souls", zone: "act1-the-grelwood", kind: "route", text: "Runed Spikes into the 3 Tree of Souls seals → frees the Hooded One" },
      { id: "act1-town-una", zone: "act1-clearfell-encampment", kind: "town", text: "Back to town", items: [{ id: "act1-town-una-talk", text: "Talk to Una" }] },
      { id: "act1-grim-tangle-roots", zone: "act1-the-grim-tangle", kind: "route", text: "Wait at the checkpoint while Una sings; walk the roots before it ends" },
      { id: "act1-grim-tangle-ervig", zone: "act1-the-grim-tangle", kind: "reward", text: "Ervig, the Rotten Druid → support gem", optional: true, skipReason: "not always on the path", reward: { type: "supportGem", label: "Uncut Support Gem" } },
      { id: "act1-cemetery-sarcophagus-ring", zone: "act1-cemetery-of-the-eternals", kind: "reward", text: "Sarcophagus: Iron or Lazuli Ring", optional: true, skipReason: "only if you pass it", reward: { type: "item", label: "Iron or Lazuli Ring" } },
      { id: "act1-tomb-asinia", zone: "act1-tomb-of-the-consort", kind: "boss", text: "Asinia, the Praetor's Consort → key 1" },
      { id: "act1-tomb-haunted-treasure", zone: "act1-tomb-of-the-consort", kind: "reward", text: "Haunted Treasure: kill the ghost, then open", optional: true, skipReason: "detour", reward: { type: "supportGem", label: "Uncut Support Gem" } },
      { id: "act1-mausoleum-draven", zone: "act1-mausoleum-of-the-praetor", kind: "boss", text: "Draven, the Eternal Praetor → key 2" },
      { id: "act1-mausoleum-forgotten-riches", zone: "act1-mausoleum-of-the-praetor", kind: "reward", text: "Forgotten Riches: hidden lever → gold + rare chest", optional: true, skipReason: "detour", reward: { type: "item", label: "Gold + rare chest" } },
      { id: "act1-cemetery-lachlann", zone: "act1-cemetery-of-the-eternals", kind: "boss", text: "Unlock the gate → Lachlann of Endless Lament", reward: { type: "skillGem", label: "Uncut Skill Gem (L3)" } },
      { id: "act1-cemetery-sorrow-among-stones", zone: "act1-cemetery-of-the-eternals", kind: "reward", text: "Sorrow Among Stones", reward: { type: "supportGem", label: "Uncut Support Gem" } },
      { id: "act1-cemetery-leave-ring", zone: "act1-cemetery-of-the-eternals", kind: "tip", text: "Leave Lachlann's ring on the ground to skip Una's cutscene" },
      { id: "act1-hunting-grounds-wall", zone: "act1-hunting-grounds", kind: "route", text: "Hug a wall to find the Crowbell" },
      { id: "act1-hunting-grounds-dryadic", zone: "act1-hunting-grounds", kind: "reward", text: "Dryadic Ritual → support gem", optional: true, skipReason: "detour", reward: { type: "supportGem", label: "Uncut Support Gem" } },
      { id: "act1-crowbell-passives", zone: "act1-hunting-grounds", kind: "reward", text: "The Crowbell", permanent: true, reward: { ...PASSIVES, missable: true } },
      { id: "act1-crowbell-skillgem", zone: "act1-hunting-grounds", kind: "reward", text: "Crowbell gem", reward: { type: "skillGem", label: "Uncut Skill Gem (L3)" } },
      { id: "act1-freythorn-rituals", zone: "act1-freythorn", kind: "route", text: "3 rituals, then the final altar; follow the dark trails if lost" },
      { id: "act1-king-in-the-mists-spirit", zone: "act1-freythorn", kind: "reward", text: "The King in the Mists", permanent: true, reward: { type: "spirit", value: 30, label: "+30 Spirit", missable: true } },
      { id: "act1-king-in-the-mists-spiritgem", zone: "act1-freythorn", kind: "reward", text: "King in the Mists spirit gem", optional: true, skipReason: "only if you run a Spirit gem now", reward: { type: "spiritGem", label: "Uncut Spirit Gem (L4)" } },
      { id: "act1-town-sapphire-charm", zone: "act1-clearfell-encampment", kind: "town", text: "Back to town", items: [{ id: "act1-town-sapphire-charm-finn", text: "Finn: take the Sapphire Charm (for Geonor's cold beams)" }] },
      { id: "act1-farmlands-blockage", zone: "act1-ogham-farmlands", kind: "route", text: "Back via the Hunting Grounds; road usually blocked — leap it or walk around" },
      { id: "act1-unas-lute-passives", zone: "act1-ogham-farmlands", kind: "reward", text: "Una's Lute from her hut (hand in to Una; also +2 respec)", permanent: true, reward: PASSIVES },
      { id: "act1-farmlands-vargir", zone: "act1-ogham-farmlands", kind: "reward", text: "Crop Circle: Vargir → L4 skill gem", optional: true, skipReason: "detour", reward: { type: "skillGem", label: "Uncut Skill Gem (L4)" } },
      { id: "act1-renlys-tools-salvage-bench", zone: "act1-ogham-village", kind: "reward", text: "Renly's Tools", permanent: true, reward: { type: "bench", label: "Salvage Bench" } },
      { id: "act1-village-chest", zone: "act1-ogham-village", kind: "reward", text: "Chest by the tools", reward: { type: "item", label: "Artificer's Orb + Blank Rune" } },
      {
        id: "act1-town-executioner", zone: "act1-clearfell-encampment", kind: "town", text: "Portal to town before the Executioner",
        items: [
          { id: "act1-town-executioner-rune", text: "Renly: swap the Blank Rune for a Lesser Storm Rune" },
          { id: "act1-town-executioner-weapon", text: "Buy the best weapon (vendors restock around L10–11)" },
          { id: "act1-town-executioner-socket", text: "Artificer's Orb for a socket, slot the rune" },
          { id: "act1-town-executioner-flask", text: "Una: Greater Life Flask if offered" },
        ],
      },
      { id: "act1-village-executioner", zone: "act1-ogham-village", kind: "boss", text: "The Executioner, then free and talk to Leitis" },
      { id: "act1-ramparts-gallows", zone: "act1-the-manor-ramparts", kind: "reward", text: "The Gallows (hanging exile)", reward: { type: "supportGem", label: "Uncut Support Gem" } },
      { id: "act1-candlemass-life", zone: "act1-ogham-manor", kind: "reward", text: "Candlemass, the Living Rite (floor 1)", danger: "Slash and channelled fire blast kill low defences", permanent: true, reward: { type: "life", value: 20, label: "+20 Maximum Life", missable: true } },
      { id: "act1-manor-mad-wolf", zone: "act1-ogham-manor", kind: "reward", text: "Mad Wolf of Ogham", reward: { type: "supportGem", label: "Uncut Support Gem" } },
      { id: "act1-manor-geonor", zone: "act1-ogham-manor", kind: "boss", text: "Lift down → Count Geonor", danger: "Cold beams kill — Sapphire Charm or Raise Shield; wait out the half-HP transform" },
      { id: "act1-trail-of-corruption-skillgem", zone: "act1-clearfell-encampment", kind: "reward", text: "Leitis: skill gem", reward: { type: "skillGem", label: "Uncut Skill Gem (L5)" } },
      { id: "act1-town-end", zone: "act1-clearfell-encampment", kind: "town", text: "End of act", items: [{ id: "act1-town-end-hooded-one", text: "Talk to the Hooded One → Act 2" }] },
    ],
  },

  // ─── Act 2 ─────────────────────────────────────────────────────────────────
  {
    id: "act2",
    label: "Act 2",
    status: "provisional",
    verifiedFor: "1.0.1",
    levelRange: { enter: 16, exit: 31 },
    source: ACT2_SOURCE,
    credit: { ...GUYTHATDIES, guide: "https://mobalytics.gg/poe-2/guides/act-2-guide-guythatdies" },
    zones: {
      "act2-vastiri-outskirts": { name: "Vastiri Outskirts", level: 16, hasWaypoint: true, isTown: false },
      "act2-the-ardura-caravan": { name: "The Ardura Caravan", level: null, hasWaypoint: true, isTown: true, accessedFrom: "Vastiri Outskirts", areaHint: "Desert Map hub for the rest of the act" },
      "act2-mawdun-quarry": { name: "Mawdun Quarry", level: 17, hasWaypoint: true, isTown: false, accessedFrom: "The Ardura Caravan" },
      "act2-mawdun-mine": { name: "Mawdun Mine", level: 18, hasWaypoint: true, isTown: false, accessedFrom: "Mawdun Quarry", areaHint: "Dead end; return to the Caravan" },
      "act2-the-halani-gates": { name: "The Halani Gates", level: 20, hasWaypoint: true, isTown: false, accessedFrom: "Traitor's Passage", areaHint: "Shut on the first visit" },
      "act2-traitors-passage": { name: "Traitor's Passage", level: 19, hasWaypoint: true, isTown: false, accessedFrom: "The Ardura Caravan (Desert Map)" },
      "act2-trial-of-the-sekhemas": { name: "Trial of the Sekhemas", level: 22, hasWaypoint: true, isTown: false, accessedFrom: "The Ardura Caravan" },
      "act2-keth": { name: "Keth", level: 21, hasWaypoint: true, isTown: false, accessedFrom: "The Ardura Caravan (Desert Map)" },
      "act2-the-lost-city": { name: "The Lost City", level: 22, hasWaypoint: true, isTown: false, accessedFrom: "Keth" },
      "act2-buried-shrines": { name: "Buried Shrines", level: 23, hasWaypoint: true, isTown: false, accessedFrom: "The Lost City", areaHint: "Dead end" },
      "act2-mastodon-badlands": { name: "Mastodon Badlands", level: 21, hasWaypoint: true, isTown: false, accessedFrom: "The Ardura Caravan (Desert Map)", areaHint: "Branches to the Lightless Passage and the Bone Pits" },
      "act2-the-well-of-souls": { name: "The Well of Souls", level: 22, hasWaypoint: true, isTown: false, accessedFrom: "Lightless Passage (off Mastodon Badlands)" },
      "act2-the-bone-pits": { name: "The Bone Pits", level: 22, hasWaypoint: true, isTown: false, accessedFrom: "Mastodon Badlands", areaHint: "Dead end" },
      "act2-valley-of-the-titans": { name: "Valley of the Titans", level: 21, hasWaypoint: true, isTown: false, accessedFrom: "The Ardura Caravan (Desert Map)" },
      "act2-the-titan-grotto": { name: "The Titan Grotto", level: 22, hasWaypoint: true, isTown: false, accessedFrom: "Valley of the Titans", areaHint: "Dead end" },
      "act2-deshar": { name: "Deshar", level: 28, hasWaypoint: true, isTown: false, accessedFrom: "The Ardura Caravan" },
      "act2-path-of-mourning": { name: "Path of Mourning", level: 29, hasWaypoint: true, isTown: false, accessedFrom: "Deshar" },
      "act2-the-spires-of-deshar": { name: "The Spires of Deshar", level: 30, hasWaypoint: true, isTown: false, accessedFrom: "Path of Mourning" },
      "act2-the-dreadnought": { name: "Dreadnought", level: 31, hasWaypoint: true, isTown: false, accessedFrom: "The Ardura Caravan" },
    },
    steps: [
      // Order follows GuyThatDies's sub-40-minute route (see ACT2_SOURCE).
      { id: "act2-vastiri-raided-camp", zone: "act2-vastiri-outskirts", kind: "reward", text: "Raided Camp on the way to the boss", reward: { type: "supportGem", label: "Uncut Support Gem (T2)" } },
      { id: "act2-vastiri-spears", zone: "act2-vastiri-outskirts", kind: "tip", text: "Spears on the ground point toward the boss" },
      { id: "act2-vastiri-skillgem", zone: "act2-vastiri-outskirts", kind: "boss", text: "Rathbreaker, then portal and talk to Zarka", reward: { type: "skillGem", label: "Uncut Skill Gem (L5)" } },
      {
        id: "act2-town-arrival", zone: "act2-the-ardura-caravan", kind: "town", text: "First Caravan visit",
        items: [
          { id: "act2-town-arrival-sell", text: "Sell; check vendors for jewellery" },
          { id: "act2-town-arrival-asala", text: "Talk to Asala, then again at the map → Mawdun Quarry" },
          { id: "act2-town-arrival-gear", text: "While travelling: weapon vendor for a weapon, gloves or boots (craft a weapon at L16 if nothing)" },
        ],
      },
      { id: "act2-quarry-bridges", zone: "act2-mawdun-quarry", kind: "tip", text: "Only take a bridge down if a checkpoint sits before it" },
      { id: "act2-quarry-war-cache", zone: "act2-mawdun-quarry", kind: "reward", text: "Faridun War Cache", optional: true, skipReason: "only if you pass it", reward: { type: "item", label: "Artificer's Orb" } },
      { id: "act2-mine-elevator", zone: "act2-mawdun-mine", kind: "tip", text: "Elevator: when the zone loads, pause and respawn at checkpoint to skip the ride" },
      { id: "act2-mine-insulation", zone: "act2-mawdun-mine", kind: "reward", text: "Essence", optional: true, skipReason: "only if you pass it", reward: { type: "item", label: "Lesser Essence of Insulation" } },
      { id: "act2-mine-rudja", zone: "act2-mawdun-mine", kind: "boss", text: "Rudja, the Dread Engineer (Munitions Bunker); free Risu, portal back", danger: "Her melee mode hits hardest — watch the switch", reward: { type: "skillGem", label: "Uncut Skill Gem (L6)" } },
      {
        id: "act2-town-risu", zone: "act2-the-ardura-caravan", kind: "town", text: "Caravan",
        items: [
          { id: "act2-town-risu-talk", text: "Talk to Risu → Traitor's Passage" },
          { id: "act2-town-risu-sell", text: "Sell to Zarka; check jewellery" },
          { id: "act2-town-risu-shambrin", text: "Shambrin: 15% movement boots, helmet, body armour, gloves; weapon if not crafted yet" },
        ],
      },
      { id: "act2-traitors-passage-bell-chest", zone: "act2-traitors-passage", kind: "reward", text: "Rare chest", reward: { type: "skillGem", label: "Uncut Skill Gem (L6)" } },
      { id: "act2-traitors-passage-balbala", zone: "act2-traitors-passage", kind: "boss", text: "Follow the paper trail → Balbala, the Traitor (Barya unlocks the Trial of the Sekhemas)" },
      { id: "act2-sekhemas-trial", zone: "act2-trial-of-the-sekhemas", kind: "reward", text: "Trial of the Sekhemas — now or later; the route skips it", permanent: true, reward: { type: "ascendancy", value: 2, label: "+2 Ascendancy Points", missable: true } },
      { id: "act2-halani-gates", zone: "act2-the-halani-gates", kind: "route", text: "Summon Asala at gate 1; gate 3 is broken, walk through" },
      { id: "act2-halani-pounce", zone: "act2-the-halani-gates", kind: "tip", text: "Pounce or another leap clears gates 1–2 without waiting; else respawn at the checkpoint to bring Asala back" },
      { id: "act2-halani-jamanra", zone: "act2-the-halani-gates", kind: "boss", text: "Jamanra, the Risen King; then run to the sand and portal at the sandstorm", danger: "Adds phase at low life — sort your inventory meanwhile" },
      {
        id: "act2-town-halani", zone: "act2-the-ardura-caravan", kind: "town", text: "Caravan",
        items: [
          { id: "act2-town-halani-zarka", text: "Zarka: L7 skill gem" },
          { id: "act2-town-halani-flasks", text: "Buy a Grand Life Flask and Grand Mana Flask; check jewellery" },
          { id: "act2-town-halani-map", text: "Desert map → Mastodon Badlands (check Shambrin on the way)" },
        ],
      },
      { id: "act2-badlands-wall", zone: "act2-mastodon-badlands", kind: "route", text: "Hug one wall to the Lightless Passage" },
      { id: "act2-badlands-effigy", zone: "act2-mastodon-badlands", kind: "reward", text: "Effigy", reward: { type: "supportGem", label: "Uncut Support Gem (T2)" } },
      { id: "act2-well-of-souls-waypoint", zone: "act2-the-well-of-souls", kind: "route", text: "Take the Well of Souls waypoint, port back, keep hugging the wall to the Bone Pits" },
      { id: "act2-bone-pits-relic", zone: "act2-the-bone-pits", kind: "route", text: "Kill hyenas until one drops the Sun Clan Relic, then skip the rest" },
      { id: "act2-bone-pits-path", zone: "act2-the-bone-pits", kind: "tip", text: "Boss: hug the checkpoint wall; at the second checkpoint switch to the opposite side" },
      { id: "act2-bone-pits-ekbab", zone: "act2-the-bone-pits", kind: "boss", text: "Iktab, the Deathlord and Ekbab, Ancient Steed → Mastodon Tusks; portal back", danger: "Stand behind Iktab; kill him first — loot drops 6 s sooner" },
      {
        id: "act2-town-bone-pits", zone: "act2-the-ardura-caravan", kind: "town", text: "Caravan",
        items: [
          { id: "act2-town-bone-pits-zarka", text: "Zarka: support gem" },
          { id: "act2-town-bone-pits-map", text: "Desert map → Keth" },
        ],
      },
      { id: "act2-keth-relic", zone: "act2-keth", kind: "route", text: "Head the way the entrance faces; kill snakes until the Kabala Clan Relic drops" },
      { id: "act2-kabala-passives", zone: "act2-keth", kind: "reward", text: "Kabala, Constrictor Queen", permanent: true, reward: { ...PASSIVES, missable: true } },
      { id: "act2-kabala-skillgem", zone: "act2-keth", kind: "reward", text: "Kabala's gem (L6 if Keth is your first of Keth/Lost City, else L7)", reward: { type: "skillGem", label: "Uncut Skill Gem (L6/7)" } },
      { id: "act2-keth-abandoned-prayer", zone: "act2-keth", kind: "reward", text: "Underground chamber chest", reward: { type: "item", label: "Magic amulet" } },
      { id: "act2-lost-city-golden-tomb", zone: "act2-the-lost-city", kind: "reward", text: "Rare chest or sarcophagus", optional: true, skipReason: "only if you see it", reward: { type: "spiritGem", label: "Uncut Spirit Gem (L6/7)" } },
      { id: "act2-lost-city-ninth-treasure", zone: "act2-the-lost-city", kind: "reward", text: "The Ninth Treasure of Keth (Galleria)", optional: true, skipReason: "only a jewel, not worth the fight", reward: { type: "item", label: "Magic jewel" } },
      { id: "act2-shrines-bridges", zone: "act2-buried-shrines", kind: "tip", text: "Two bridges have guaranteed magic packs — clear them if you need EXP" },
      { id: "act2-shrines-elemental-offering", zone: "act2-buried-shrines", kind: "reward", text: "Elemental Offering ring", optional: true, skipReason: "only if you need the upgrade", reward: { type: "item", label: "Topaz / Ruby / Sapphire Ring" } },
      { id: "act2-shrines-sarcophagus", zone: "act2-buried-shrines", kind: "reward", text: "Suspicious Sarcophagus", optional: true, skipReason: "only if you pass it", reward: { type: "supportGem", label: "Uncut Support Gem (T2)" } },
      { id: "act2-shrines-azarian", zone: "act2-buried-shrines", kind: "boss", text: "Heart of Keth: Azarian, the Forsaken Son; burn the Goddess of Water, take the Essence of Water, portal back" },
      {
        id: "act2-town-shrines", zone: "act2-the-ardura-caravan", kind: "town", text: "Caravan",
        items: [
          { id: "act2-town-shrines-zarka", text: "Hand the Essence of Water to Zarka: support gem" },
          { id: "act2-town-shrines-map", text: "Desert map → Valley of the Titans" },
        ],
      },
      { id: "act2-valley-seals", zone: "act2-valley-of-the-titans", kind: "route", text: "Activate the 3 Ancient Seals to open the Clasped Entry" },
      {
        id: "act2-valley-altar-charm", zone: "act2-valley-of-the-titans", kind: "reward", text: "Relic Altar: offer the Sun Clan and Kabala Clan Relics", permanent: true,
        reward: {
          type: "charm-slot", value: 1, label: "+1 Charm Slot + choice", isChoice: true, isIrreversible: false,
          choiceOptions: [{ label: "+30% Charm Charges gained (guide's pick)" }, { label: "+30% Charm Effect Duration" }],
        },
      },
      { id: "act2-valley-enhancement", zone: "act2-valley-of-the-titans", kind: "reward", text: "Essence", optional: true, skipReason: "only if you pass it", reward: { type: "item", label: "Lesser Essence of Enhancement" } },
      { id: "act2-grotto-titans-sword", zone: "act2-the-titan-grotto", kind: "reward", text: "Giant sword", optional: true, skipReason: "detour", reward: { type: "rune", label: "Lesser Iron Rune" } },
      { id: "act2-grotto-zalmarath", zone: "act2-the-titan-grotto", kind: "boss", text: "Zalmarath, the Colossus (Dais of Reckoning) → Flame Ruby; portal back" },
      {
        id: "act2-town-grotto", zone: "act2-the-ardura-caravan", kind: "town", text: "Caravan",
        items: [
          { id: "act2-town-grotto-zarka", text: "Flame Ruby to Zarka → Horn of Vastiri + support gem" },
          { id: "act2-town-grotto-horn", text: "Desert map: blow the horn, travel to Deshar; check vendors" },
        ],
      },
      { id: "act2-final-letter-passives", zone: "act2-deshar", kind: "reward", text: "Shambrin's friend's body: take the Final Letter (hand in later)", permanent: true, reward: PASSIVES },
      { id: "act2-deshar-corpse", zone: "act2-deshar", kind: "reward", text: "The Unremembered (corpse, first half of the zone)", optional: true, skipReason: "only if you pass it", reward: { type: "item", label: "Artificer's Orb" } },
      { id: "act2-deshar-exit", zone: "act2-deshar", kind: "tip", text: "A brick path leads to the Path of Mourning" },
      { id: "act2-mourning-hushed-urn", zone: "act2-path-of-mourning", kind: "reward", text: "Rare urn", reward: { type: "supportGem", label: "Uncut Support Gem (T2)" } },
      { id: "act2-garukhan-lightningres", zone: "act2-the-spires-of-deshar", kind: "reward", text: "Sisters of Garukhan, before Tor Gul — stay in line with the entrance, checkpoint side at forks", permanent: true, reward: { type: "resist", value: 10, element: "lightning", label: "+10% Lightning Resistance", missable: true } },
      { id: "act2-spires-statues", zone: "act2-the-spires-of-deshar", kind: "tip", text: "Every statue comes to life once it's done — if not, you missed the bonus" },
      { id: "act2-spires-tor-gul", zone: "act2-the-spires-of-deshar", kind: "boss", text: "Tor Gul, the Defiler; portal back", reward: { type: "skillGem", label: "Uncut Skill Gem (L8)" } },
      {
        id: "act2-town-dreadnought", zone: "act2-the-ardura-caravan", kind: "town", text: "Caravan",
        items: [
          { id: "act2-town-dreadnought-letter", text: "Give Shambrin the Final Letter (+2 passives above)" },
          { id: "act2-town-dreadnought-sell", text: "Map → Dreadnought; sell and check upgrades" },
        ],
      },
      { id: "act2-dreadnought-farm", zone: "act2-the-dreadnought", kind: "tip", text: "Reach level 28.5 here — entering Act 3 lower brings a harsh EXP penalty" },
      { id: "act2-dreadnought-jamanra", zone: "act2-the-dreadnought", kind: "boss", text: "Jamanra, the Abomination; then the Hooded One and Asala → Act 3" },
    ],
  },

  // ─── Act 3 ─────────────────────────────────────────────────────────────────
  {
    id: "act3",
    label: "Act 3",
    status: "provisional",
    verifiedFor: "1.0.1",
    levelRange: { enter: 33, exit: 45 },
    source: ROUTE_SOURCE,
    zones: {
      "act3-sandswept-marsh": { name: "Sandswept Marsh", level: 33, hasWaypoint: true, isTown: false },
      "act3-ziggurat-encampment": { name: "Ziggurat Encampment", level: null, hasWaypoint: true, isTown: true, accessedFrom: "Sandswept Marsh", areaHint: "Jungle Ruins exit near the top of town" },
      "act3-jungle-ruins": { name: "Jungle Ruins", level: 34, hasWaypoint: true, isTown: false, accessedFrom: "Ziggurat Encampment", areaHint: "Hub: Infested Barrens, Venom Crypts, Matlan Waterways" },
      "act3-the-venom-crypts": { name: "The Venom Crypts", level: 35, hasWaypoint: true, isTown: false, accessedFrom: "Jungle Ruins", areaHint: "Entrance near the Jungle Ruins waypoint; dead end" },
      "act3-infested-barrens": { name: "Infested Barrens", level: 35, hasWaypoint: true, isTown: false, accessedFrom: "Jungle Ruins" },
      "act3-chimeral-wetlands": { name: "Chimeral Wetlands", level: 36, hasWaypoint: true, isTown: false, accessedFrom: "Infested Barrens", areaHint: "Branches to the Temple of Chaos" },
      "act3-temple-of-chaos": { name: "The Temple of Chaos", level: 38, hasWaypoint: true, isTown: false, accessedFrom: "Chimeral Wetlands" },
      "act3-jiquanis-machinarium": { name: "Jiquani's Machinarium", level: 37, hasWaypoint: true, isTown: false, accessedFrom: "Chimeral Wetlands" },
      "act3-jiquanis-sanctum": { name: "Jiquani's Sanctum", level: 38, hasWaypoint: true, isTown: false, accessedFrom: "Jiquani's Machinarium", areaHint: "Dead end" },
      "act3-the-matlan-waterways": { name: "The Matlan Waterways", level: 39, hasWaypoint: true, isTown: false, accessedFrom: "Jungle Ruins" },
      "act3-the-azak-bog": { name: "The Azak Bog", level: 40, hasWaypoint: true, isTown: false, accessedFrom: "The Matlan Waterways" },
      "act3-the-drowned-city": { name: "The Drowned City", level: 40, hasWaypoint: true, isTown: false, accessedFrom: "Ziggurat Encampment", areaHint: "Branches to the Molten Vault and Apex of Filth" },
      "act3-the-molten-vault": { name: "The Molten Vault", level: 41, hasWaypoint: true, isTown: false, accessedFrom: "The Drowned City" },
      "act3-apex-of-filth": { name: "Apex of Filth", level: 41, hasWaypoint: true, isTown: false, accessedFrom: "The Drowned City" },
      "act3-temple-of-kopec": { name: "Temple of Kopec", level: 42, hasWaypoint: false, isTown: false, accessedFrom: "Ziggurat Encampment" },
      "act3-utzaal-past": { name: "Utzaal", level: 43, hasWaypoint: true, isTown: false, accessedFrom: "Temple of Kopec" },
      "act3-aggorat-past": { name: "Aggorat", level: 44, hasWaypoint: true, isTown: false, accessedFrom: "Utzaal" },
      "act3-the-black-chambers-past": { name: "The Black Chambers", level: 45, hasWaypoint: true, isTown: false, accessedFrom: "Aggorat" },
    },
    steps: [
      { id: "act3-marsh-orok-campfire", zone: "act3-sandswept-marsh", kind: "reward", text: "Orok Campfire", reward: { type: "item", label: "Lesser Jeweller's Orb" } },
      { id: "act3-rootdredge-skillgem", zone: "act3-sandswept-marsh", kind: "reward", text: "Rootdredge → L9 skill gem", optional: true, skipReason: "optional boss", reward: { type: "skillGem", label: "Uncut Skill Gem (L9)" } },
      { id: "act3-marsh-hanging-tree", zone: "act3-sandswept-marsh", kind: "reward", text: "Hanging Tree → magic rings", optional: true, skipReason: "detour", reward: { type: "item", label: "Magic rings" } },
      { id: "act3-town-arrival", zone: "act3-ziggurat-encampment", kind: "town", text: "Ziggurat Encampment", items: [{ id: "act3-town-arrival-boots", text: "Check vendors for movement-speed boots" }, { id: "act3-town-arrival-id", text: "Identify at the Hooded One; sell" }] },
      { id: "act3-silverfist-passives", zone: "act3-jungle-ruins", kind: "reward", text: "Mighty Silverfist", permanent: true, reward: { ...PASSIVES, missable: true } },
      { id: "act3-jungle-grave", zone: "act3-jungle-ruins", kind: "reward", text: "Jungle Grave → rare belt", optional: true, skipReason: "detour", reward: { type: "item", label: "Rare belt" } },
      { id: "act3-jungle-gwendolyn", zone: "act3-jungle-ruins", kind: "tip", text: "Gwendolyn, a hidden vendor, is in the Jungle Ruins", freshOnly: true },
      { id: "act3-crypts-artificer", zone: "act3-the-venom-crypts", kind: "reward", text: "Venom Crypts chest", reward: { type: "item", label: "Artificer's Orb" } },
      {
        id: "act3-venom-vial-choice", zone: "act3-the-venom-crypts", kind: "reward", text: "Corpse-snake venom → Servi (The Slithering Dead)", permanent: true,
        reward: {
          type: "buff", label: "Venom Draught (pick one, permanent)", isChoice: true, isIrreversible: true, missable: true,
          choiceOptions: [{ label: "25% Stun Threshold" }, { label: "30% Elemental Ailment Threshold" }, { label: "25% Mana Regeneration" }],
        },
      },
      { id: "act3-barrens-route", zone: "act3-infested-barrens", kind: "route", text: "Cross to the Chimeral Wetlands" },
      { id: "act3-barrens-troubled-camp", zone: "act3-infested-barrens", kind: "reward", text: "Troubled Camp: vendor (rare boots) + chest", optional: true, skipReason: "detour", reward: { type: "item", label: "Rare boots (vendor) + chest" } },
      { id: "act3-wetlands-xyclucian", zone: "act3-chimeral-wetlands", kind: "boss", text: "Xyclucian, the Chimera", reward: { type: "item", label: "Inscribed Ultimatum" } },
      { id: "act3-machinarium-cores", zone: "act3-jiquanis-machinarium", kind: "route", text: "Collect the Small Soul Cores" },
      { id: "act3-blackjaw-fireres", zone: "act3-jiquanis-machinarium", kind: "reward", text: "Blackjaw, the Remnant", permanent: true, reward: { type: "resist", value: 10, element: "fire", label: "+10% Fire Resistance", missable: true } },
      { id: "act3-sanctum-cores", zone: "act3-jiquanis-sanctum", kind: "route", text: "Power 2 Medium Soul Cores" },
      { id: "act3-sanctum-zicoatl", zone: "act3-jiquanis-sanctum", kind: "boss", text: "Zicoatl, Warden of the Core → Large Soul Core" },
      { id: "act3-sanctum-to-ruins", zone: "act3-jungle-ruins", kind: "route", text: "Large Soul Core to the Jungle Ruins → raises the Waterways" },
      { id: "act3-waterways-pads", zone: "act3-the-matlan-waterways", kind: "route", text: "Walk the pressure pads (no lever puzzle)" },
      { id: "act3-waterways-narag", zone: "act3-the-matlan-waterways", kind: "reward", text: "Narag's Hut → rare weapon", optional: true, skipReason: "detour", reward: { type: "item", label: "Rare weapon" } },
      { id: "act3-bog-effigies", zone: "act3-the-azak-bog", kind: "route", text: "Light the Flameskin effigies first (big temporary fire-res buff)" },
      { id: "act3-ignagduk-spirit", zone: "act3-the-azak-bog", kind: "reward", text: "Ignagduk, the Bog Witch", permanent: true, reward: { type: "spirit", value: 30, label: "+30 Spirit", missable: true } },
      { id: "act3-ignagduk-spiritgem", zone: "act3-the-azak-bog", kind: "reward", text: "Ignagduk spirit gem (most builds want it)", optional: true, skipReason: "only if you need a Spirit gem", reward: { type: "spiritGem", label: "Uncut Spirit Gem (L10)" } },
      { id: "act3-bog-tribal-vengeance", zone: "act3-the-azak-bog", kind: "reward", text: "Tribal Vengeance → magic charm from Servi", optional: true, skipReason: "detour", reward: { type: "item", label: "Magic charm" } },
      { id: "act3-chaos-trial", zone: "act3-temple-of-chaos", kind: "reward", text: "Trial of Chaos (hard at level, so do it after the Bog)", permanent: true, reward: { type: "ascendancy", value: 2, label: "+2 Ascendancy Points" } },
      { id: "act3-town-drowned-city", zone: "act3-ziggurat-encampment", kind: "town", text: "Back to town", items: [{ id: "act3-town-drowned-city-alva", text: "Alva: open the Drowned City" }] },
      { id: "act3-drowned-gold-cellars", zone: "act3-the-drowned-city", kind: "reward", text: "Secret Gold Cellars", optional: true, skipReason: "not worth the time", reward: { type: "item", label: "Gold" } },
      { id: "act3-reforging-bench", zone: "act3-the-molten-vault", kind: "reward", text: "Mektul, the Forgemaster", danger: "Timed DPS check — come back later if it fails", permanent: true, reward: { type: "bench", label: "Forgemaster's Bench", missable: true } },
      { id: "act3-mektul-skillgem", zone: "act3-the-molten-vault", kind: "reward", text: "Treasures of Utzaal → skill gem, 1000 gold, Artificer's Orb", optional: true, skipReason: "build-dependent gem", reward: { type: "skillGem", label: "Uncut Skill Gem (L11)" } },
      { id: "act3-apex-queen", zone: "act3-apex-of-filth", kind: "boss", text: "The Queen of Filth → Temple Door Idol" },
      { id: "act3-apex-cauldron", zone: "act3-apex-of-filth", kind: "reward", text: "Cauldron Keeper mushrooms → life/mana flasks", optional: true, skipReason: "detour", reward: { type: "item", label: "Life / mana flasks" } },
      { id: "act3-town-kopec", zone: "act3-ziggurat-encampment", kind: "town", text: "Back to town", items: [{ id: "act3-town-kopec-alva", text: "Alva: open the Temple of Kopec" }] },
      { id: "act3-kopec-gap", zone: "act3-temple-of-kopec", kind: "tip", text: "Leap Slam crosses the big gap; portal out when Alva calls \"Wait!\" to skip the lore" },
      { id: "act3-kopec-ketzuli", zone: "act3-temple-of-kopec", kind: "boss", text: "Ketzuli, High Priest of the Sun", danger: "Stay out of the sun beams" },
      { id: "act3-utzaal-heart", zone: "act3-utzaal-past", kind: "route", text: "A Vaal Goliath drops the Sacrificial Heart" },
      { id: "act3-utzaal-peculiar-fortunes", zone: "act3-utzaal-past", kind: "reward", text: "Peculiar Fortunes idols", optional: true, skipReason: "only sell for gold", reward: { type: "item", label: "Idols (vendor gold)" } },
      { id: "act3-utzaal-napuatzi", zone: "act3-utzaal-past", kind: "boss", text: "Viper Napuatzi", danger: "Difficulty spike — top up gear first" },
      { id: "act3-aggorat-passives", zone: "act3-aggorat-past", kind: "reward", text: "Sacrificial Dais: offer the Sacrificial Heart", permanent: true, reward: { ...PASSIVES, missable: true } },
      { id: "act3-chambers-doryani", zone: "act3-the-black-chambers-past", kind: "boss", text: "Doryani, Royal Thaumaturge" },
    ],
  },

  // ─── Act 4 ─────────────────────────────────────────────────────────────────
  {
    id: "act4",
    label: "Act 4",
    status: "provisional",
    verifiedFor: "1.0.1",
    levelRange: { enter: 46, exit: 53 },
    source: ROUTE_SOURCE,
    zones: {
      "act4-kingsmarch": { name: "Kingsmarch", level: null, hasWaypoint: true, isTown: true, accessedFrom: "Ziggurat Encampment", areaHint: "Hub; islands by boat" },
      "act4-isle-of-kin": { name: "Isle of Kin", level: 46, hasWaypoint: true, isTown: false, accessedFrom: "Kingsmarch (by boat)", areaHint: "Only way to the Volcanic Warrens" },
      "act4-volcanic-warrens": { name: "Volcanic Warrens", level: 47, hasWaypoint: true, isTown: false, accessedFrom: "Isle of Kin", areaHint: "Dead end" },
      "act4-kedge-bay": { name: "Kedge Bay", level: 46, hasWaypoint: true, isTown: false, accessedFrom: "Kingsmarch (by boat)" },
      "act4-journeys-end": { name: "Journey's End", level: 47, hasWaypoint: true, isTown: false, accessedFrom: "Kedge Bay" },
      "act4-abandoned-prison": { name: "Abandoned Prison", level: 46, hasWaypoint: true, isTown: false, accessedFrom: "Kingsmarch" },
      "act4-solitary-confinement": { name: "Solitary Confinement", level: 47, hasWaypoint: true, isTown: false, accessedFrom: "Abandoned Prison" },
      "act4-whakapanu-island": { name: "Whakapanu Island", level: 46, hasWaypoint: true, isTown: false, accessedFrom: "Kingsmarch (by boat)" },
      "act4-singing-caverns": { name: "Singing Caverns", level: 47, hasWaypoint: true, isTown: false, accessedFrom: "Whakapanu Island" },
      "act4-shrike-island": { name: "Shrike Island", level: 46, hasWaypoint: true, isTown: false, accessedFrom: "Kingsmarch (by boat)" },
      "act4-eye-of-hinekora": { name: "Eye of Hinekora", level: 46, hasWaypoint: true, isTown: false, accessedFrom: "Kingsmarch" },
      "act4-halls-of-the-dead": { name: "Halls of the Dead", level: 47, hasWaypoint: true, isTown: false, accessedFrom: "Eye of Hinekora" },
      "act4-trial-of-the-ancestors": { name: "Trial of the Ancestors", level: 51, hasWaypoint: true, isTown: false, accessedFrom: "Halls of the Dead" },
      "act4-arastas": { name: "Arastas", level: 52, hasWaypoint: true, isTown: false, accessedFrom: "Kingsmarch" },
      "act4-the-excavation": { name: "The Excavation", level: 52, hasWaypoint: true, isTown: false, accessedFrom: "Arastas", areaHint: "Dead end" },
      "act4-ngakanu": { name: "Ngakanu", level: 53, hasWaypoint: true, isTown: false, accessedFrom: "Kingsmarch (by boat)" },
      "act4-heart-of-the-tribe": { name: "Heart of the Tribe", level: 53, hasWaypoint: true, isTown: false, accessedFrom: "Ngakanu" },
    },
    steps: [
      {
        id: "act4-town-arrival", zone: "act4-kingsmarch", kind: "town", text: "Kingsmarch",
        items: [
          { id: "act4-town-arrival-charter", text: "Rog / Makoru: Boat Charter (The Search)" },
          { id: "act4-town-arrival-boots", text: "Check vendors for movement-speed boots" },
          { id: "act4-town-arrival-id", text: "Identify at the Hooded One; sell" },
        ],
      },
      { id: "act4-tip-island-order", zone: "act4-kingsmarch", kind: "tip", text: "Islands go in any order; leave Arastas and Ngakanu for last" },
      { id: "act4-isle-of-kin-route", zone: "act4-isle-of-kin", kind: "route", text: "Cross the Isle of Kin to the Volcanic Warrens" },
      { id: "act4-isle-of-kin-skillgem", zone: "act4-isle-of-kin", kind: "reward", text: "The Blind Beast → L12 skill gem + Sulphite Potion", optional: true, skipReason: "optional boss", reward: { type: "skillGem", label: "Uncut Skill Gem (L12)" } },
      { id: "act4-isle-of-kin-beast-pen", zone: "act4-isle-of-kin", kind: "reward", text: "Beast Pen → support gem", optional: true, skipReason: "detour", reward: { type: "supportGem", label: "Uncut Support Gem (L4)" } },
      { id: "act4-warrens-matiki", zone: "act4-volcanic-warrens", kind: "route", text: "Free Matiki from his cage (opens the Trial of the Ancestors)" },
      { id: "act4-warrens-krutog", zone: "act4-volcanic-warrens", kind: "boss", text: "Krutog, Lord of Kin" },
      { id: "act4-kedge-bay-mists", zone: "act4-kedge-bay", kind: "route", text: "Sail with Makoru; Dark Mists part 1 (Verisium Spikes)" },
      { id: "act4-journeys-end-hartlin", zone: "act4-journeys-end", kind: "boss", text: "Captain Hartlin" },
      { id: "act4-journeys-end-omniphobia", zone: "act4-journeys-end", kind: "boss", text: "Rescue Freya → Omniphobia" },
      { id: "act4-omniphobia-passives", zone: "act4-journeys-end", kind: "reward", text: "Dark Mists: Mist-shrouded Tome", permanent: true, reward: PASSIVES },
      { id: "act4-journeys-end-skillgem", zone: "act4-journeys-end", kind: "reward", text: "Journey's End quest reward", reward: { type: "skillGem", label: "Uncut Skill Gem (L13) + 7500 gold" } },
      {
        id: "act4-goddess-of-justice-choice", zone: "act4-abandoned-prison", kind: "reward", text: "Goddess of Justice altar (swappable)", permanent: true,
        reward: {
          type: "buff", label: "+30% Flask Recovery (Life or Mana)", isChoice: true, isIrreversible: false, missable: true,
          choiceOptions: [{ label: "+30% Life Recovery from Flasks" }, { label: "+30% Mana Recovery from Flasks" }],
        },
      },
      { id: "act4-prison-quest-reward", zone: "act4-abandoned-prison", kind: "reward", text: "Prison quest → Amber Amulet + L12 skill gem", optional: true, skipReason: "build-dependent gem", reward: { type: "skillGem", label: "Uncut Skill Gem (L12) + Amber Amulet" } },
      { id: "act4-confinement-prisoner", zone: "act4-solitary-confinement", kind: "boss", text: "The Prisoner", danger: "Regenerates — use the ballistas to stop it" },
      { id: "act4-whakapanu-skillgem", zone: "act4-whakapanu-island", kind: "reward", text: "Great White One → L12 skill gem", reward: { type: "skillGem", label: "Uncut Skill Gem (L12)" } },
      { id: "act4-whakapanu-shark-fin", zone: "act4-whakapanu-island", kind: "route", text: "Take the Shark Fin from the Great White One; Kaimana in Ngakanu wants it" },
      { id: "act4-whakapanu-supportgem", zone: "act4-whakapanu-island", kind: "reward", text: "Crabshell Cavern → support gem", optional: true, skipReason: "optional island", reward: { type: "supportGem", label: "Uncut Support Gem (L4)" } },
      { id: "act4-caverns-diamora", zone: "act4-singing-caverns", kind: "reward", text: "Diamora, Song of Death → Siren Pearl amulet", optional: true, skipReason: "optional island", reward: { type: "item", label: "Siren Pearl amulet" } },
      { id: "act4-shrike-scourge", zone: "act4-shrike-island", kind: "boss", text: "Scourge of the Skies", reward: { type: "skillGem", label: "Uncut Skill Gem (L12) + Ruby Ring" } },
      { id: "act4-silent-hall-mana", zone: "act4-eye-of-hinekora", kind: "reward", text: "Navali's Rest", permanent: true, reward: { type: "mana", value: 5, label: "+5% Maximum Mana" } },
      {
        id: "act4-halls-of-the-dead-trials", zone: "act4-halls-of-the-dead", kind: "reward", text: "3 ancestor tests (Tawhoa, Tasalio, Ngamahu) → 3 tattoos", permanent: true,
        reward: {
          type: "attribute", label: "3 Tattoos: +5 attribute or +5% resist each", isChoice: true, isIrreversible: true,
          choiceOptions: [
            { label: "+5 Strength or +5% Fire Resistance" },
            { label: "+5 Dexterity or +5% Lightning Resistance" },
            { label: "+5 Intelligence or +5% Cold Resistance" },
          ],
        },
      },
      { id: "act4-halls-yama", zone: "act4-halls-of-the-dead", kind: "boss", text: "Yama the White → Silver Coin; take the portal to the Trial of the Ancestors" },
      { id: "act4-yama-passives", zone: "act4-trial-of-the-ancestors", kind: "reward", text: "Navali: Book of Specialisation (hand in the Silver Coin)", permanent: true, reward: PASSIVES },
      { id: "act4-ancestors-tattoo", zone: "act4-trial-of-the-ancestors", kind: "reward", text: "Navali: Tattoo of Hinekora", reward: { type: "item", label: "Tattoo of Hinekora" } },
      { id: "act4-arastas-torvian", zone: "act4-arastas", kind: "boss", text: "Torvian, Hand of the Saviour" },
      { id: "act4-arastas-golden-bells", zone: "act4-arastas", kind: "reward", text: "Golden Bells", reward: { type: "item", label: "3 Regal + 3 Exalted Orbs" } },
      { id: "act4-excavation-benedictus", zone: "act4-the-excavation", kind: "boss", text: "Benedictus, First Herald of Utopia" },
      { id: "act4-ngakanu-route", zone: "act4-ngakanu", kind: "route", text: "Sail to Ngakanu, on to the Heart of the Tribe" },
      {
        id: "act4-ngakanu-tribal-medicine", zone: "act4-ngakanu", kind: "reward", text: "Tribal Medicine: give Kaimana the Shark Fin", permanent: true,
        reward: {
          type: "buff", label: "Karui Lesson (pick one, permanent)", isChoice: true, isIrreversible: true, missable: true,
          choiceOptions: [
            { label: "Kaom's Lesson: 30% increased Armour, Evasion and Energy Shield" },
            { label: "Rakiata's Lesson: 15% of Armour applies to Elemental Damage, Deflection equal to 12% of Evasion, 12% faster Energy Shield Recharge start" },
          ],
        },
      },
      { id: "act4-heart-tavakai", zone: "act4-heart-of-the-tribe", kind: "boss", text: "Tavakai, the Chieftain" },
    ],
  },

  // ─── Acts 5–6 (1.0) — no route yet ─────────────────────────────────────────
  { id: "act5", label: "Act 5", status: "pending", verifiedFor: null, levelRange: null, source: null, zones: {}, steps: [] },
  { id: "act6", label: "Act 6", status: "pending", verifiedFor: null, levelRange: null, source: null, zones: {}, steps: [] },
];
