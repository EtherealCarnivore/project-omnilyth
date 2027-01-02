/**
 * Hand-written half of the PoE 2 Item Regex page: item classes, item filters
 * and the "Common" list. The full mod list is generated (itemMods.json).
 *
 * All patterns are checked against every gear mod line, with and without the
 * hidden roll range the game's search also reads.
 */

/**
 * Item type (key in itemMods.json) → pattern for its "Item Class: X" line.
 * Long enough to miss the non-gear classes (Waystones, Stackable Currency…).
 * Crossbows, bows, staves, quarterstaves, gloves and boots are confirmed in game.
 */
export const CLASS_REGEX = {
  'Body Armours': 's: bod',
  Helmets: 's: hel',
  Gloves: 's: glo',
  Boots: 's: boo',
  Belts: 's: bel',
  Rings: 's: rin',
  Amulets: 's: amu',
  Quivers: 's: qui',
  Foci: 's: foc',
  // 1.0 splits Shields into Tower Shields, Crest Shields and Targes; this finds old and new names.
  Shields: 's: .*(shie|targ)',
  Bucklers: 's: buc',
  Bows: 's: bow',
  Crossbows: 's: cro',
  Quarterstaves: 's: qua',
  Staves: 's: stav',
  Wands: 's: wan',
  Sceptres: 's: sce',
  Spears: 's: spe',
  Daggers: 's: dag',
  Talismans: 's: tal',
  Flails: 's: fla',
  Claws: 's: cla',
  // Trap tools (class id TrapTool); the "Item Class:" wording is not yet checked in game.
  Traps: 's: trap',
  'One Hand Maces': 's: one.*mac',
  'Two Hand Maces': 's: two.*mac',
  'One Hand Swords': 's: one.*sw',
  'Two Hand Swords': 's: two.*sw',
  'One Hand Axes': 's: one.*ax',
  'Two Hand Axes': 's: two.*ax',
};

export const RARITIES = [
  { id: 'normal', label: 'Normal', letter: 'n' },
  { id: 'magic', label: 'Magic', letter: 'm' },
  { id: 'rare', label: 'Rare', letter: 'r' },
];

export const PROPERTIES = [
  // Line start: "Maximum Quality" and "Quality of all Skills" mods are not item quality.
  { id: 'quality', label: 'Has quality', regex: '^quality:' },
  { id: 'sockets', label: 'Has sockets', regex: 'ts: S' },
];

const ELEMENTS = ['Fire', 'Cold', 'Lightning'];
// The plain line is a weapon mod, "to Attacks" the one on jewellery, gloves and quivers.
const adds = (type) => [
  `Adds # to # ${type} Damage`,
  `Adds # to # ${type} ${type === 'Physical' ? 'Damage' : 'damage'} to Attacks`,
];
const SPELL_LEVELS = [
  '+# to Level of all Spell Skills',
  ...[...ELEMENTS, 'Chaos', 'Physical'].map((e) => `+# to Level of all ${e} Spell Skills`),
];

/**
 * The mods people look for while leveling. A string is the text of one mod in
 * itemMods.json. An object covers several mods at once (`covers`) and brings
 * its own pattern; `min` is the [before, after] pair around a minimum value.
 */
export const COMMON = [
  {
    label: 'Speed',
    mods: ['#% increased Movement Speed', '#% increased Attack Speed', '#% increased Cast Speed'],
  },
  {
    label: 'Life and defences',
    mods: ['+# to maximum Life', '+# to maximum Mana', '+# to maximum Energy Shield', '+# to Spirit'],
  },
  {
    label: 'Resistances',
    mods: [
      {
        text: 'Any elemental resistance',
        // "% to" keeps soul-core lines ("+40% of Armour also applies to Cold Damage") out;
        // " r" at the end also takes the two-element ring implicits.
        regex: '^\\+.*% to (fi|co|li|all e).* r',
        min: ['^\\+', '.*% to (fi|co|li|all e).* r'],
        covers: [...ELEMENTS.map((e) => `+#% to ${e} Resistance`), '+#% to all Elemental Resistances'],
      },
      '+#% to Fire Resistance',
      '+#% to Cold Resistance',
      '+#% to Lightning Resistance',
      '+#% to Chaos Resistance',
      '+#% to all Elemental Resistances',
    ],
  },
  {
    label: 'Skill levels',
    mods: [
      {
        text: '+# to Level of any Skills',
        regex: '^\\+.*ills$',
        min: ['^\\+', '.*ills$'],
        covers: [
          ...SPELL_LEVELS,
          ...['Melee', 'Projectile', 'Minion', 'Trap'].map((e) => `+# to Level of all ${e} Skills`),
        ],
      },
      {
        text: '+# to Level of any Spell Skills',
        regex: '^\\+.*pell.*ills$',
        min: ['^\\+', '.*pell.*ills$'],
        covers: SPELL_LEVELS,
      },
      '+# to Level of all Melee Skills',
      '+# to Level of all Projectile Skills',
      '+# to Level of all Minion Skills',
      '+# to Level of all Trap Skills',
    ],
  },
  {
    label: 'Damage',
    mods: [
      {
        text: 'Adds any Elemental Damage',
        regex: '^ad.*(fir|col|lig)',
        min: ['^ad\\D*', '.*(fir|col|lig)'],
        covers: ELEMENTS.flatMap(adds),
      },
      ...['Physical', ...ELEMENTS].map((type) => {
        const key = type.slice(0, 3).toLowerCase();
        return {
          text: `Adds ${type} Damage`,
          regex: `^ad.*${key}`,
          min: ['^ad\\D*', `.*${key}`],
          covers: adds(type),
        };
      }),
      '#% increased Physical Damage',
      '#% increased Spell Damage',
      // Since 1.0, Foci, Staves and Wands roll "more" in place of "increased".
      '#% more Spell Damage',
      '+# to Accuracy Rating',
    ],
  },
  {
    label: 'Attributes and rarity',
    mods: [
      '+# to Strength',
      '+# to Dexterity',
      '+# to Intelligence',
      '+# to all Attributes',
      '#% increased Rarity of Items found',
    ],
  },
];

/**
 * Lowest roll of each tier, best first, for mods whose tiers differ by item
 * type. From the 1.0.0 patch notes. This is the plain prefix alone: the hybrid
 * prefix with maximum Mana adds to the same line (up to 28 on a wand, 40 on a
 * staff), so a line can read higher than its tier.
 */
export const TIER_MINS = {
  '#% more Spell Damage': {
    Wands: [52, 47, 42, 37, 32, 27, 24, 20],
    Staves: [88, 77, 67, 58, 51, 44, 38, 32],
    Foci: [20, 18, 16, 13, 10],
  },
};
