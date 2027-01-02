/**
 * Ready-made PoE 2 searches shown in the Regex Library.
 *
 * Gear patterns checked against every regular gear mod as of 1.0 (itemMods.json);
 * waystone patterns last checked on 0.5.5.
 * `tested` marks patterns confirmed in the game's own search box.
 * Names double as the default save name, so keep them under 50 characters.
 */
export const SUGGESTED_REGEX_PATCH = '1.0';

export const SUGGESTED_REGEXES = [
  {
    id: 'leveling',
    label: 'Leveling',
    items: [
      { id: 'caster', name: 'Caster leveling', description: 'Movement speed, or + levels to any spell skills', pattern: '"^\\d.*d mov.*eed$|^\\+.*pell.*ills$"' },
      { id: 'minion', name: 'Minion leveling', description: 'Movement speed, or + levels to minion skills', pattern: '"^\\d.*d mov.*eed$|^\\+.*nion.*ills$"' },
      { id: 'attack', name: 'Attack leveling', description: 'Movement speed, or flat damage added to attacks', pattern: '"^\\d.*d mov.*eed$|^ad.*to att"' },
      { id: 'crossbow', name: 'Crossbow leveling', description: 'Any crossbow, movement speed, or flat damage added to attacks', pattern: '"sbo|^\\d.*d mov.*eed$|^ad.*to att"' },
      { id: 'ele-res', name: 'Elemental resistances', description: 'Fire, cold, lightning or all elemental resistances', pattern: '"^\\+.*% to (fi|co|li|all e).* r"' },
      { id: 'life-60', name: '+60 life or more', description: 'One flat life modifier of at least 60', pattern: '"^\\+([6-9]\\d|\\d{3}).*m lif"' },
      { id: 'magic-rare', name: 'Magic and rare items', description: 'Hides normal and unique items', pattern: '"y: (r|m)"', tested: true },
    ],
  },
  {
    id: 'crafting',
    label: 'Crafting bases',
    items: [
      { id: 'staff-spell-mana', name: 'Staff: T1-T2 more spell damage + T1 mana', description: '77% or more "more Spell Damage" and +299 or more maximum Mana, both prefixes. The hybrid prefix adds to both lines, so check a hit with Ctrl+Alt+C', pattern: '"^(7[7-9]|[89]\\d|\\d{3}).*more sp" "^\\+(299|[3-9]\\d\\d).*m man"' },
    ],
  },
  {
    id: 'waystones',
    label: 'Waystones',
    items: [
      { id: 'juiced', name: 'T15+, 80% drop chance, max res safe', description: 'Tier 15 or 16, 80% or more waystone drop chance, no reduced maximum resistances', pattern: '"tier 1[5-6]\\)" "p chance: \\+(9\\d|8\\d|\\d{3})" "!% max"', tested: true },
      { id: 'safe', name: 'No dangerous mods', description: 'No extra chaos damage, Elemental Weakness, reduced maximum resistances or reduced recovery', pattern: '"!ra ch|th el|% max|ess r"' },
      { id: 'revives', name: 'Has revives left', description: 'At least one revive available', pattern: '"able: [1-9]"' },
    ],
  },
];
