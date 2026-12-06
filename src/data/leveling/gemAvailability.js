/**
 * gemAvailability.js
 * Gem quest reward data merged with gem icons and level requirements
 * Generated: 2026-11-16T14:14:50.956Z
 *
 * Data sources:
 * - Quest rewards: https://www.poewiki.net/wiki/Quest_Rewards
 * - Gem levels: https://www.poewiki.net/wiki/Skill_gem
 * - requiredLevel (252 gems, level-1 "Requires Level"): https://www.poewiki.net/wiki/Skill_gem
 *   scraped 2026-02-20 (raw/gem-levels.json), joined on the gemAvailabilityData key by
 *   scripts/leveling-data/merge-gem-levels.js. Single source (poewiki): probable.
 * - Gem icons: src/data/gemData.js (web.poecdn.com)
 *
 * Roster additions (91 gems, appended after the legacy rows; patch 3.30.0b):
 * built by scripts/leveling-data/build-gem-additions.js on 2026-11-16 from
 * - Path of Building Community, src/Data/Gems.lua (dev) @ 17f4933
 * - RePoE export data/gems.json (game 3.30.0.2) @ 0071545
 * - HeartofPhos/exile-leveling common/data/json/quests.json @ d6951db
 * Categories: vaal 4, awakened 38, support 45, active 4.
 * Each ships with availability []: no quest reward (RePoE QuestRewards.dat64 is
 * null and exile-leveling has no quest offer under any of the gem's ids) and no
 * vendor/Siosa/Lilly row in exile-leveling's poewiki-derived vendor table.
 * Vendor absence is single-source. Additions carry no Siosa/Lilly rows; gems
 * missing from gemData.js carry icon: null. Rule and per-gem evidence:
 * scripts/leveling-data/raw/gem-additions.json.
 *
 * Special vendors:
 * - Siosa (Act 3): Removes class restrictions
 * - Lilly Roth (Act 6): All gems available
 */

export const gemAvailabilityData = {
  "Blight": {
    "gemId": "blight",
    "name": "Blight",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9CbGlnaHRHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/0a44062dbd/BlightGem.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "Enemy at the Gate",
        "questId": "a1q1",
        "classes": [
          "Witch",
          "Shadow",
          "Ranger",
          "Duelist",
          "Marauder",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Freezing Pulse": {
    "gemId": "freezing_pulse",
    "name": "Freezing Pulse",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9GcmVlemluZ1B1bHNlIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/d9aac05cb3/FreezingPulse.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "Enemy at the Gate",
        "questId": "a1q1",
        "classes": [
          "Witch",
          "Shadow",
          "Ranger",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Kinetic Bolt": {
    "gemId": "kinetic_bolt",
    "name": "Kinetic Bolt",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9aaWdaYWdXYW5kU2tpbGwiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/1600c27b5e/ZigZagWandSkill.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "Enemy at the Gate",
        "questId": "a1q1",
        "classes": [
          "Witch",
          "Shadow",
          "Ranger",
          "Duelist",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Lightning Tendrils": {
    "gemId": "lightning_tendrils",
    "name": "Lightning Tendrils",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9MaWdodGVuaW5nVG91Y2giLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/7304d6b566/LighteningTouch.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "Enemy at the Gate",
        "questId": "a1q1",
        "classes": [
          "Witch",
          "Shadow",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Raise Zombie": {
    "gemId": "raise_zombie",
    "name": "Raise Zombie",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9SYWlzZVpvbWJpZSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/d2ccaa0005/RaiseZombie.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "Enemy at the Gate",
        "questId": "a1q1",
        "classes": [
          "Witch",
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Rolling Magma": {
    "gemId": "rolling_magma",
    "name": "Rolling Magma",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9GaXJlTW9ydGFyIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/be522dcc70/FireMortar.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "Enemy at the Gate",
        "questId": "a1q1",
        "classes": [
          "Witch",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Cobra Lash": {
    "gemId": "cobra_lash",
    "name": "Cobra Lash",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Db2JyYUxhc2giLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/ea26a93e24/CobraLash.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "Enemy at the Gate",
        "questId": "a1q1",
        "classes": [
          "Shadow",
          "Duelist"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Ethereal Knives": {
    "gemId": "ethereal_knives",
    "name": "Ethereal Knives",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9FdGhlcmVhbEtuaXZlcyIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/b354023ac5/EtherealKnives.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "Enemy at the Gate",
        "questId": "a1q1",
        "classes": [
          "Shadow",
          "Marauder"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Explosive Trap": {
    "gemId": "explosive_trap",
    "name": "Explosive Trap",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TaHJhcG5lbFRyYXAiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/ffcb4ea378/ShrapnelTrap.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "Enemy at the Gate",
        "questId": "a1q1",
        "classes": [
          "Shadow",
          "Ranger",
          "Duelist"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Stormblast Mine": {
    "gemId": "stormblast_mine",
    "name": "Stormblast Mine",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9MaWdodG5pbmdFeHBsb3Npb25NaW5lU2tpbGxHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/6a6ceb8e5e/LightningExplosionMineSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "Enemy at the Gate",
        "questId": "a1q1",
        "classes": [
          "Shadow"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Caustic Arrow": {
    "gemId": "caustic_arrow",
    "name": "Caustic Arrow",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Qb2lzb25BcnJvdyIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/d9f7c19c93/PoisonArrow.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "Enemy at the Gate",
        "questId": "a1q1",
        "classes": [
          "Ranger"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Frost Blades": {
    "gemId": "frost_blades",
    "name": "Frost Blades",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9JY2VTdHJpa2UiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/774fcc77d9/IceStrike.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "Enemy at the Gate",
        "questId": "a1q1",
        "classes": [
          "Ranger",
          "Shadow"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Galvanic Arrow": {
    "gemId": "galvanic_arrow",
    "name": "Galvanic Arrow",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TaHJhcG5lbFNob3QiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/55dac240a3/ShrapnelShot.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "Enemy at the Gate",
        "questId": "a1q1",
        "classes": [
          "Ranger",
          "Duelist"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Ice Shot": {
    "gemId": "ice_shot",
    "name": "Ice Shot",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9JY2VTaG90IiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/bab7c309db/IceShot.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "Enemy at the Gate",
        "questId": "a1q1",
        "classes": [
          "Ranger",
          "Duelist"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Split Arrow": {
    "gemId": "split_arrow",
    "name": "Split Arrow",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TcGxpdEFycm93IiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/dc5a7841eb/SplitArrow.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "Enemy at the Gate",
        "questId": "a1q1",
        "classes": [
          "Ranger",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Cleave": {
    "gemId": "cleave",
    "name": "Cleave",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9DbGVhdmUiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/bde92a3edc/Cleave.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "Enemy at the Gate",
        "questId": "a1q1",
        "classes": [
          "Duelist",
          "Ranger",
          "Marauder",
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Molten Strike": {
    "gemId": "molten_strike",
    "name": "Molten Strike",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Nb2x0ZW5TdHJpa2UiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/cf165ed041/MoltenStrike.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "Enemy at the Gate",
        "questId": "a1q1",
        "classes": [
          "Duelist",
          "Marauder",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Perforate": {
    "gemId": "perforate",
    "name": "Perforate",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9CbG9vZFNhbmRTcGVhcnNTa2lsbEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/01afec4499/BloodSandSpearsSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "Enemy at the Gate",
        "questId": "a1q1",
        "classes": [
          "Duelist",
          "Ranger",
          "Marauder"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Splitting Steel": {
    "gemId": "splitting_steel",
    "name": "Splitting Steel",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9JbXBhY3RpbmdTdGVlbEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/1e9b9d92fc/ImpactingSteelGem.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "Enemy at the Gate",
        "questId": "a1q1",
        "classes": [
          "Duelist",
          "Marauder",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Ground Slam": {
    "gemId": "ground_slam",
    "name": "Ground Slam",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Hcm91bmRzbGFtIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/2307ca240d/Groundslam.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "Enemy at the Gate",
        "questId": "a1q1",
        "classes": [
          "Marauder"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Shield Crush": {
    "gemId": "shield_crush",
    "name": "Shield Crush",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TaGllbGRDcnVzaCIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/6f73431f58/ShieldCrush.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "Enemy at the Gate",
        "questId": "a1q1",
        "classes": [
          "Marauder",
          "Duelist"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Frostbolt": {
    "gemId": "frostbolt",
    "name": "Frostbolt",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Gcm9zdEJvbHQiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/621b60db0f/FrostBolt.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "Enemy at the Gate",
        "questId": "a1q1",
        "classes": [
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 12
  },
  "Purifying Flame": {
    "gemId": "purifying_flame",
    "name": "Purifying Flame",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9QdXJpZnlpbmdGbGFtZSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/e933be7d7c/PurifyingFlame.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "Enemy at the Gate",
        "questId": "a1q1",
        "classes": [
          "Witch",
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Smite": {
    "gemId": "smite",
    "name": "Smite",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TbWl0ZUdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/080c458cfe/SmiteGem.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "Enemy at the Gate",
        "questId": "a1q1",
        "classes": [
          "Marauder",
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Added Lightning Damage Support": {
    "gemId": "added_lightning_damage_support",
    "name": "Added Lightning Damage Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0FkZGVkTGlnaHRuaW5nRGFtYWdlIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/2d0e496d25/AddedLightningDamage.png",
    "type": "support",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Caged Brute",
        "questId": "a1q2",
        "classes": [
          "Witch",
          "Shadow",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Bodyswap": {
    "gemId": "bodyswap",
    "name": "Bodyswap",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Db3Jwc2VXYXJwIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/41ea9146ad/CorpseWarp.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Caged Brute",
        "questId": "a1q2",
        "classes": [
          "Witch",
          "Shadow",
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 10
  },
  "Clarity": {
    "gemId": "clarity",
    "name": "Clarity",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9DbGFyaXR5IiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/6a0df6b3db/Clarity.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Caged Brute",
        "questId": "a1q2",
        "classes": [
          "Witch",
          "Shadow",
          "Duelist",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 10
  },
  "Combustion Support": {
    "gemId": "combustion_support",
    "name": "Combustion Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0NoYW5jZXRvSWduaXRlIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/b24521e59a/ChancetoIgnite.png",
    "type": "support",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Caged Brute",
        "questId": "a1q2",
        "classes": [
          "Witch",
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Devour Support": {
    "gemId": "devour_support",
    "name": "Devour Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0Rldm91ciIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/3c8b4acc1b/Devour.png",
    "type": "support",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Caged Brute",
        "questId": "a1q2",
        "classes": [
          "Witch",
          "Shadow",
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Efficacy Support": {
    "gemId": "efficacy_support",
    "name": "Efficacy Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0VmZmljYWN5IiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/90381ee91a/Efficacy.png",
    "type": "support",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Caged Brute",
        "questId": "a1q2",
        "classes": [
          "Witch",
          "Shadow",
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Flame Dash": {
    "gemId": "flame_dash",
    "name": "Flame Dash",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9GbGFtZURhc2giLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/09b5080831/FlameDash.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Caged Brute",
        "questId": "a1q2",
        "classes": [
          "Witch",
          "Shadow",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 10
  },
  "Infernal Legion Support": {
    "gemId": "infernal_legion_support",
    "name": "Infernal Legion Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0luZmVybmFsTGVnaW9uU3VwcG9ydEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/461a9b10aa/InfernalLegionSupportGem.png",
    "type": "support",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Caged Brute",
        "questId": "a1q2",
        "classes": [
          "Witch",
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Lightning Warp": {
    "gemId": "lightning_warp",
    "name": "Lightning Warp",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9MaWdodG5pbmdXYXJwIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/ca350bc087/LightningWarp.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Caged Brute",
        "questId": "a1q2",
        "classes": [
          "Witch",
          "Shadow",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 10
  },
  "Minion Damage Support": {
    "gemId": "minion_damage_support",
    "name": "Minion Damage Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L01pbmlvbkRhbWFnZSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/9bf4329029/MinionDamage.png",
    "type": "support",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Caged Brute",
        "questId": "a1q2",
        "classes": [
          "Witch",
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Summon Skeletons": {
    "gemId": "summon_skeletons",
    "name": "Summon Skeletons",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdW1tb25Ta2VsZXRvbnMiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/525a095090/SummonSkeletons.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Caged Brute",
        "questId": "a1q2",
        "classes": [
          "Witch",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 10
  },
  "Unbound Ailments Support": {
    "gemId": "unbound_ailments_support",
    "name": "Unbound Ailments Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1VuYm91bmRBaWxtZW50cyIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/a5ce74c4dc/UnboundAilments.png",
    "type": "support",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Caged Brute",
        "questId": "a1q2",
        "classes": [
          "Witch",
          "Shadow",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Void Manipulation Support": {
    "gemId": "void_manipulation_support",
    "name": "Void Manipulation Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1ZvaWRNYW5pcHVsYXRpb24iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/d43a79f597/VoidManipulation.png",
    "type": "support",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Caged Brute",
        "questId": "a1q2",
        "classes": [
          "Witch",
          "Shadow",
          "Ranger",
          "Duelist",
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Wither": {
    "gemId": "wither",
    "name": "Wither",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9XaXRoZXJHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/54682a18f1/WitherGem.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Caged Brute",
        "questId": "a1q2",
        "classes": [
          "Witch",
          "Shadow"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 10
  },
  "Added Cold Damage Support": {
    "gemId": "added_cold_damage_support",
    "name": "Added Cold Damage Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0FkZGVkQ29sZERhbWFnZSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/2da648ff1b/AddedColdDamage.png",
    "type": "support",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Caged Brute",
        "questId": "a1q2",
        "classes": [
          "Shadow",
          "Ranger",
          "Duelist",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Faster Attacks Support": {
    "gemId": "faster_attacks_support",
    "name": "Faster Attacks Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0Zhc3RlckF0dGFja3MiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/c3e1544a95/FasterAttacks.png",
    "type": "support",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Caged Brute",
        "questId": "a1q2",
        "classes": [
          "Shadow",
          "Ranger",
          "Duelist",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Lesser Multiple Projectiles Support": {
    "gemId": "lesser_multiple_projectiles_support",
    "name": "Lesser Multiple Projectiles Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0xlc3Nlck11bHRpcGxlUHJvamVjdGlsZXMiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/db32a787d3/LesserMultipleProjectiles.png",
    "type": "support",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Caged Brute",
        "questId": "a1q2",
        "classes": [
          "Shadow",
          "Ranger",
          "Duelist",
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Multiple Traps Support": {
    "gemId": "multiple_traps_support",
    "name": "Multiple Traps Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L011bHRpVHJhcCIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/40a7787dff/MultiTrap.png",
    "type": "support",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Caged Brute",
        "questId": "a1q2",
        "classes": [
          "Shadow"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Precision": {
    "gemId": "precision",
    "name": "Precision",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9BY2N1cmFjeWFuZENyaXRpY2FsQ2hhbmNlQXVyYSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/e8f00e99b6/AccuracyandCriticalChanceAura.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Caged Brute",
        "questId": "a1q2",
        "classes": [
          "Shadow",
          "Ranger",
          "Duelist",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 10
  },
  "Siphoning Trap": {
    "gemId": "siphoning_trap",
    "name": "Siphoning Trap",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9JY2VTaXBob24iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/44fa5ecfdc/IceSiphon.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Caged Brute",
        "questId": "a1q2",
        "classes": [
          "Shadow"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 10
  },
  "Smoke Mine": {
    "gemId": "smoke_mine",
    "name": "Smoke Mine",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TbW9rZUJvbWIiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/d27417fe55/SmokeBomb.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Caged Brute",
        "questId": "a1q2",
        "classes": [
          "Shadow",
          "Ranger",
          "Duelist",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 10
  },
  "Unearth": {
    "gemId": "unearth",
    "name": "Unearth",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Cb25lTGFuY2UiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/a62305b654/BoneLance.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Caged Brute",
        "questId": "a1q2",
        "classes": [
          "Shadow"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 10
  },
  "Whirling Blades": {
    "gemId": "whirling_blades",
    "name": "Whirling Blades",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9XaGlybGluZ0JsYWRlcyIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/f518fbded3/WhirlingBlades.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Caged Brute",
        "questId": "a1q2",
        "classes": [
          "Shadow",
          "Ranger",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 10
  },
  "Withering Step": {
    "gemId": "withering_step",
    "name": "Withering Step",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9XaXRoZXJpbmdTdGVwR2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/9f7784c2fa/WitheringStepGem.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Caged Brute",
        "questId": "a1q2",
        "classes": [
          "Shadow",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 10
  },
  "Arrow Nova Support": {
    "gemId": "arrow_nova_support",
    "name": "Arrow Nova Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0dyZWVuUmFpblN1cHBvcnRHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/127eda6207/GreenRainSupportGem.png",
    "type": "support",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Caged Brute",
        "questId": "a1q2",
        "classes": [
          "Ranger",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Blink Arrow": {
    "gemId": "blink_arrow",
    "name": "Blink Arrow",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9CbGlua0Fycm93IiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/3d3f2cbd98/BlinkArrow.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Caged Brute",
        "questId": "a1q2",
        "classes": [
          "Ranger",
          "Duelist",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 10
  },
  "Manaforged Arrows Support": {
    "gemId": "manaforged_arrows_support",
    "name": "Manaforged Arrows Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0FyY2FuZUFyY2hlclN1cHBvcnRHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/5258fad72b/ArcaneArcherSupportGem.png",
    "type": "support",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Caged Brute",
        "questId": "a1q2",
        "classes": [
          "Ranger",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Melee Splash Support": {
    "gemId": "melee_splash_support",
    "name": "Melee Splash Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1NwbGFzaCIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/739d21a3fc/Splash.png",
    "type": "support",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Caged Brute",
        "questId": "a1q2",
        "classes": [
          "Ranger",
          "Duelist",
          "Marauder",
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Added Fire Damage Support": {
    "gemId": "added_fire_damage_support",
    "name": "Added Fire Damage Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0FkZGVkRmlyZURhbWFnZSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/021b8c80d0/AddedFireDamage.png",
    "type": "support",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Caged Brute",
        "questId": "a1q2",
        "classes": [
          "Duelist",
          "Marauder",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Enduring Cry": {
    "gemId": "enduring_cry",
    "name": "Enduring Cry",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9FbmR1cmluZ0NyeSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/289ef19ddf/EnduringCry.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Caged Brute",
        "questId": "a1q2",
        "classes": [
          "Duelist",
          "Marauder",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 10
  },
  "Intimidating Cry": {
    "gemId": "intimidating_cry",
    "name": "Intimidating Cry",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9JbnRpbWlkYXRpbmdDcnkiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/4a29f84dd1/IntimidatingCry.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Caged Brute",
        "questId": "a1q2",
        "classes": [
          "Duelist",
          "Marauder",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 10
  },
  "Leap Slam": {
    "gemId": "leap_slam",
    "name": "Leap Slam",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9MZWFwU2xhbSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/d19c385b00/LeapSlam.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Caged Brute",
        "questId": "a1q2",
        "classes": [
          "Duelist",
          "Marauder",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 10
  },
  "Lifetap Support": {
    "gemId": "lifetap_support",
    "name": "Lifetap Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0xpZmVUYXAiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/9cef38ae47/LifeTap.png",
    "type": "support",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Caged Brute",
        "questId": "a1q2",
        "classes": [
          "Duelist",
          "Marauder",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Maim Support": {
    "gemId": "maim_support",
    "name": "Maim Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L01haW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/dc8062db46/Maim.png",
    "type": "support",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Caged Brute",
        "questId": "a1q2",
        "classes": [
          "Duelist",
          "Marauder"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vitality": {
    "gemId": "vitality",
    "name": "Vitality",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WaXRhbGl0eSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/ce80bbd0af/Vitality.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Caged Brute",
        "questId": "a1q2",
        "classes": [
          "Duelist",
          "Marauder",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 10
  },
  "Arc": {
    "gemId": "arc",
    "name": "Arc",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9BcmMiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/b906e66011/Arc.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Siren's Cadence",
        "questId": "a1q3",
        "classes": [
          "Witch"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 12
  },
  "Blazing Salvo": {
    "gemId": "blazing_salvo",
    "name": "Blazing Salvo",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9FbWJlciIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/1c2a784fb0/Ember.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Siren's Cadence",
        "questId": "a1q3",
        "classes": [
          "Witch",
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 12
  },
  "Creeping Frost": {
    "gemId": "creeping_frost",
    "name": "Creeping Frost",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9BcmN0aWNCcmVhdGgiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/7e13902453/ArcticBreath.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Siren's Cadence",
        "questId": "a1q3",
        "classes": [
          "Witch"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 12
  },
  "Essence Drain": {
    "gemId": "essence_drain",
    "name": "Essence Drain",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TaXBob25HZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/1eb70dbdc2/SiphonGem.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Siren's Cadence",
        "questId": "a1q3",
        "classes": [
          "Witch",
          "Shadow"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 12
  },
  "Flesh Offering": {
    "gemId": "flesh_offering",
    "name": "Flesh Offering",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9GbGVzaE9mZmVyaW5nIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/bfdcecf055/FleshOffering.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Siren's Cadence",
        "questId": "a1q3",
        "classes": [
          "Witch"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 12
  },
  "Ice Nova": {
    "gemId": "ice_nova",
    "name": "Ice Nova",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9JY2VOb3ZhIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/b54ea7d9b5/IceNova.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Siren's Cadence",
        "questId": "a1q3",
        "classes": [
          "Witch",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 12
  },
  "Manabond": {
    "gemId": "manabond",
    "name": "Manabond",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9NYW5hVm9pZEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/6863b15772/ManaVoidGem.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Siren's Cadence",
        "questId": "a1q3",
        "classes": [
          "Witch",
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 12
  },
  "Scorching Ray": {
    "gemId": "scorching_ray",
    "name": "Scorching Ray",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9GaXJlQmVhbSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/71cb83b533/FireBeam.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Siren's Cadence",
        "questId": "a1q3",
        "classes": [
          "Witch",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 12
  },
  "Volatile Dead": {
    "gemId": "volatile_dead",
    "name": "Volatile Dead",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Wb2xhdGlsZURlYWQiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/91c658c9d2/VolatileDead.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Siren's Cadence",
        "questId": "a1q3",
        "classes": [
          "Witch",
          "Shadow"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 12
  },
  "Blade Vortex": {
    "gemId": "blade_vortex",
    "name": "Blade Vortex",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TcGlubmluZ0V0aGVyZWFsQmxhZGVzR2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/b3a08a5b58/SpinningEtherealBladesGem.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Siren's Cadence",
        "questId": "a1q3",
        "classes": [
          "Shadow",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 12
  },
  "Fire Trap": {
    "gemId": "fire_trap",
    "name": "Fire Trap",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9GaXJlVHJhcCIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/c120766d28/FireTrap.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Siren's Cadence",
        "questId": "a1q3",
        "classes": [
          "Shadow"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 12
  },
  "Icicle Mine": {
    "gemId": "icicle_mine",
    "name": "Icicle Mine",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Db2xkUHJvamVjdGlsZU1pbmVTa2lsbEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/4df6a42adc/ColdProjectileMineSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Siren's Cadence",
        "questId": "a1q3",
        "classes": [
          "Shadow"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 12
  },
  "Lightning Trap": {
    "gemId": "lightning_trap",
    "name": "Lightning Trap",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9MaWdodG5pbmdUcmFwIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/2cf1863851/LightningTrap.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Siren's Cadence",
        "questId": "a1q3",
        "classes": [
          "Shadow"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 12
  },
  "Reave": {
    "gemId": "reave",
    "name": "Reave",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9SZWF2ZSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/f8a8d1820d/Reave.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Siren's Cadence",
        "questId": "a1q3",
        "classes": [
          "Shadow",
          "Ranger"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 12
  },
  "Venom Gyre": {
    "gemId": "venom_gyre",
    "name": "Venom Gyre",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TbmFwcGluZ0FkZGVyIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/d27b7baa8a/SnappingAdder.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Siren's Cadence",
        "questId": "a1q3",
        "classes": [
          "Shadow"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 12
  },
  "Voltaxic Burst": {
    "gemId": "voltaxic_burst",
    "name": "Voltaxic Burst",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Wb2lkYnVyc3RTa2lsbEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/fa12989faf/VoidburstSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Siren's Cadence",
        "questId": "a1q3",
        "classes": [
          "Shadow"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 12
  },
  "Elemental Hit": {
    "gemId": "elemental_hit",
    "name": "Elemental Hit",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9FbGVtZW50YWxoaXQiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/0d2ee78c79/Elementalhit.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Siren's Cadence",
        "questId": "a1q3",
        "classes": [
          "Ranger"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 12
  },
  "Lightning Arrow": {
    "gemId": "lightning_arrow",
    "name": "Lightning Arrow",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9MaWdodG5pbmdBcnJvdyIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/008dff6253/LightningArrow.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Siren's Cadence",
        "questId": "a1q3",
        "classes": [
          "Ranger"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 12
  },
  "Lightning Strike": {
    "gemId": "lightning_strike",
    "name": "Lightning Strike",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9MaWdodG5pbmdTdHJpa2UiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/c48bce985e/LightningStrike.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Siren's Cadence",
        "questId": "a1q3",
        "classes": [
          "Ranger"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 12
  },
  "Poisonous Concoction": {
    "gemId": "poisonous_concoction",
    "name": "Poisonous Concoction",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Qb2lzb25vdXNDb25jb2N0aW9uIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/b55affb0e3/PoisonousConcoction.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Siren's Cadence",
        "questId": "a1q3",
        "classes": [
          "Ranger"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 12
  },
  "Rain of Arrows": {
    "gemId": "rain_of_arrows",
    "name": "Rain of Arrows",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9SYWlub2ZBcnJvd3MiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/a405696639/RainofArrows.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Siren's Cadence",
        "questId": "a1q3",
        "classes": [
          "Ranger",
          "Duelist",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 12
  },
  "Siege Ballista": {
    "gemId": "siege_ballista",
    "name": "Siege Ballista",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Dcm9zc0Jvd1RvdGVtR2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/ab7ce277f5/CrossBowTotemGem.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Siren's Cadence",
        "questId": "a1q3",
        "classes": [
          "Ranger"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 12
  },
  "Toxic Rain": {
    "gemId": "toxic_rain",
    "name": "Toxic Rain",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9SYWlub2ZTcG9yZXNHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/bed5edae82/RainofSporesGem.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Siren's Cadence",
        "questId": "a1q3",
        "classes": [
          "Ranger"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 12
  },
  "Earthshatter": {
    "gemId": "earthshatter",
    "name": "Earthshatter",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TcGlrZVNsYW1HZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/121f69909a/SpikeSlamGem.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Siren's Cadence",
        "questId": "a1q3",
        "classes": [
          "Duelist",
          "Marauder"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 12
  },
  "Lacerate": {
    "gemId": "lacerate",
    "name": "Lacerate",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Eb3VibGVTbGFzaCIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/f87e49aab5/DoubleSlash.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Siren's Cadence",
        "questId": "a1q3",
        "classes": [
          "Duelist"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 12
  },
  "Shattering Steel": {
    "gemId": "shattering_steel",
    "name": "Shattering Steel",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TaGF0dGVyaW5nU3RlZWwiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/291dd53715/ShatteringSteel.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Siren's Cadence",
        "questId": "a1q3",
        "classes": [
          "Duelist"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 12
  },
  "Sweep": {
    "gemId": "sweep",
    "name": "Sweep",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Td2VlcCIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/1049a55451/Sweep.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Siren's Cadence",
        "questId": "a1q3",
        "classes": [
          "Duelist",
          "Marauder",
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 12
  },
  "Volcanic Fissure": {
    "gemId": "volcanic_fissure",
    "name": "Volcanic Fissure",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Wb2xjYW5pY0Zpc3N1cmVTa2lsbEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/7419b5de33/VolcanicFissureSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Siren's Cadence",
        "questId": "a1q3",
        "classes": [
          "Duelist",
          "Marauder",
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 12
  },
  "Chain Hook": {
    "gemId": "chain_hook",
    "name": "Chain Hook",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9DaGFpblN0cmlrZUdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/8be08490b0/ChainStrikeGem.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Siren's Cadence",
        "questId": "a1q3",
        "classes": [
          "Marauder"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 12
  },
  "Infernal Blow": {
    "gemId": "infernal_blow",
    "name": "Infernal Blow",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9JbmZlcm5hbEJsb3ciLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/063e846474/InfernalBlow.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Siren's Cadence",
        "questId": "a1q3",
        "classes": [
          "Marauder"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 12
  },
  "Static Strike": {
    "gemId": "static_strike",
    "name": "Static Strike",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdGF0aWNHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/bbf408d2d0/StaticGem.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Siren's Cadence",
        "questId": "a1q3",
        "classes": [
          "Marauder",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 12
  },
  "Sunder": {
    "gemId": "sunder",
    "name": "Sunder",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TaG9ja3dhdmVTbGFtIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/acaa01df06/ShockwaveSlam.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Siren's Cadence",
        "questId": "a1q3",
        "classes": [
          "Marauder"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 12
  },
  "Absolution": {
    "gemId": "absolution",
    "name": "Absolution",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9BYnNvbHV0aW9uQmxhc3RHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/2332f7477e/AbsolutionBlastGem.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Siren's Cadence",
        "questId": "a1q3",
        "classes": [
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 12
  },
  "Armageddon Brand": {
    "gemId": "armageddon_brand",
    "name": "Armageddon Brand",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Bcm1hZ2VkZG9uQnJhbmQiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/2949aac373/ArmageddonBrand.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Siren's Cadence",
        "questId": "a1q3",
        "classes": [
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "quest",
        "questName": "Sever the Right Hand",
        "questId": "a3q3",
        "classes": [
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Consecrated Path": {
    "gemId": "consecrated_path",
    "name": "Consecrated Path",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Ib2x5UGF0aEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/02319ba7c4/HolyPathGem.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Siren's Cadence",
        "questId": "a1q3",
        "classes": [
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "quest",
        "questName": "Sever the Right Hand",
        "questId": "a3q3",
        "classes": [
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Divine Ire": {
    "gemId": "divine_ire",
    "name": "Divine Ire",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9EaXZpbmVUZW1wZXN0IiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/fdb39b3013/DivineTempest.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Siren's Cadence",
        "questId": "a1q3",
        "classes": [
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "quest",
        "questName": "Sever the Right Hand",
        "questId": "a3q3",
        "classes": [
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Dominating Blow": {
    "gemId": "dominating_blow",
    "name": "Dominating Blow",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Eb21pbmF0aW5nQmxvdyIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/430c8d6403/DominatingBlow.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Siren's Cadence",
        "questId": "a1q3",
        "classes": [
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "quest",
        "questName": "Sever the Right Hand",
        "questId": "a3q3",
        "classes": [
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Firestorm": {
    "gemId": "firestorm",
    "name": "Firestorm",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9GaXJlc3Rvcm0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/fc6447dde0/Firestorm.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Siren's Cadence",
        "questId": "a1q3",
        "classes": [
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "quest",
        "questName": "Sever the Right Hand",
        "questId": "a3q3",
        "classes": [
          "Witch",
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Flameblast": {
    "gemId": "flameblast",
    "name": "Flameblast",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9DaGFyZ2VkQmxhc3QiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/fd178bf46d/ChargedBlast.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Siren's Cadence",
        "questId": "a1q3",
        "classes": [
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "quest",
        "questName": "Sever the Right Hand",
        "questId": "a3q3",
        "classes": [
          "Witch",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Penance Brand": {
    "gemId": "penance_brand",
    "name": "Penance Brand",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9QZW5hbmNlQnJhbmRHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/644fc3d6eb/PenanceBrandGem.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Siren's Cadence",
        "questId": "a1q3",
        "classes": [
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "quest",
        "questName": "Sever the Right Hand",
        "questId": "a3q3",
        "classes": [
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Shock Nova": {
    "gemId": "shock_nova",
    "name": "Shock Nova",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TaG9ja05vdmEiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/e070637129/ShockNova.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Siren's Cadence",
        "questId": "a1q3",
        "classes": [
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "quest",
        "questName": "Sever the Right Hand",
        "questId": "a3q3",
        "classes": [
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Shockwave Totem": {
    "gemId": "shockwave_totem",
    "name": "Shockwave Totem",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TaG9ja3dhdmVUb3RlbSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/b2e5b61135/ShockwaveTotem.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Siren's Cadence",
        "questId": "a1q3",
        "classes": [
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "quest",
        "questName": "Sever the Right Hand",
        "questId": "a3q3",
        "classes": [
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Stormbind": {
    "gemId": "stormbind",
    "name": "Stormbind",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdG9ybWJpbmRTa2lsbEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/13428dbd43/StormbindSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "The Siren's Cadence",
        "questId": "a1q3",
        "classes": [
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "quest",
        "questName": "Sever the Right Hand",
        "questId": "a3q3",
        "classes": [
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Contagion": {
    "gemId": "contagion",
    "name": "Contagion",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Db250YWdpb25HZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/5188412ca0/ContagionGem.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "Breaking Some Eggs",
        "questId": "a1q4",
        "classes": [
          "Witch",
          "Shadow",
          "Ranger"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 4
  },
  "Detonate Dead": {
    "gemId": "detonate_dead",
    "name": "Detonate Dead",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9EZXRvbmF0ZURlYWQiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/e365aeda14/DetonateDead.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "Breaking Some Eggs",
        "questId": "a1q4",
        "classes": [
          "Witch",
          "Shadow"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 4
  },
  "Flame Wall": {
    "gemId": "flame_wall",
    "name": "Flame Wall",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9GaXJld2FsbCIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/93fe8f55b5/Firewall.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "Breaking Some Eggs",
        "questId": "a1q4",
        "classes": [
          "Witch",
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 4
  },
  "Frost Bomb": {
    "gemId": "frost_bomb",
    "name": "Frost Bomb",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Gcm9zdEJvbWIiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/1faf60898d/FrostBomb.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "Breaking Some Eggs",
        "questId": "a1q4",
        "classes": [
          "Witch",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 4
  },
  "Frostblink": {
    "gemId": "frostblink",
    "name": "Frostblink",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Gcm9zdGJsaW5rU2tpbGxHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/03a84470ab/FrostblinkSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "Breaking Some Eggs",
        "questId": "a1q4",
        "classes": [
          "Witch",
          "Shadow",
          "Ranger",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 4
  },
  "Orb of Storms": {
    "gemId": "orb_of_storms",
    "name": "Orb of Storms",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdG9ybUNsb3VkR2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/31f1a50da2/StormCloudGem.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "Breaking Some Eggs",
        "questId": "a1q4",
        "classes": [
          "Witch",
          "Shadow",
          "Ranger"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 4
  },
  "Summon Raging Spirit": {
    "gemId": "summon_raging_spirit",
    "name": "Summon Raging Spirit",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdW1tb25FbGVtZW50YWwiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/862a0d0d1b/SummonElemental.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "Breaking Some Eggs",
        "questId": "a1q4",
        "classes": [
          "Witch"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 4
  },
  "Bear Trap": {
    "gemId": "bear_trap",
    "name": "Bear Trap",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9CZWFyVHJhcCIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/fcffffae90/BearTrap.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "Breaking Some Eggs",
        "questId": "a1q4",
        "classes": [
          "Shadow",
          "Ranger",
          "Duelist",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 4
  },
  "Dash": {
    "gemId": "dash",
    "name": "Dash",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9RdWlja0Rhc2hHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/4b70be74a0/QuickDashGem.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "Breaking Some Eggs",
        "questId": "a1q4",
        "classes": [
          "Shadow",
          "Ranger",
          "Duelist",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 4
  },
  "Puncture": {
    "gemId": "puncture",
    "name": "Puncture",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9QdW5jdHVyZSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/58723693f4/Puncture.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "Breaking Some Eggs",
        "questId": "a1q4",
        "classes": [
          "Ranger",
          "Duelist"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 4
  },
  "Shrapnel Ballista": {
    "gemId": "shrapnel_ballista",
    "name": "Shrapnel Ballista",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TaG90Z3VuVG90ZW1Cb3dTa2lsbEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/0dbbf20a13/ShotgunTotemBowSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "Breaking Some Eggs",
        "questId": "a1q4",
        "classes": [
          "Ranger"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 4
  },
  "Sniper's Mark": {
    "gemId": "sniper_s_mark",
    "name": "Sniper's Mark",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Qcm9qZWN0aWxlV2Vha25lc3MiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/92040afb2a/ProjectileWeakness.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "Breaking Some Eggs",
        "questId": "a1q4",
        "classes": [
          "Ranger",
          "Duelist"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 4
  },
  "Blood and Sand": {
    "gemId": "blood_and_sand",
    "name": "Blood and Sand",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9CbG9vZFNhbmRTdGFuY2VHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/252f9a3a0b/BloodSandStanceGem.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "Breaking Some Eggs",
        "questId": "a1q4",
        "classes": [
          "Duelist"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 4
  },
  "Crushing Fist": {
    "gemId": "crushing_fist",
    "name": "Crushing Fist",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9DcnVzaGluZ0Zpc3RTa2lsbEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/f941a48bca/CrushingFistSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "Breaking Some Eggs",
        "questId": "a1q4",
        "classes": [
          "Duelist",
          "Marauder"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 4
  },
  "Decoy Totem": {
    "gemId": "decoy_totem",
    "name": "Decoy Totem",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9EZWNveVRvdGVtIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/7b021afefc/DecoyTotem.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "Breaking Some Eggs",
        "questId": "a1q4",
        "classes": [
          "Duelist",
          "Marauder",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 4
  },
  "Shield Charge": {
    "gemId": "shield_charge",
    "name": "Shield Charge",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TaGllbGRDaGFyZ2UiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/6d2723f822/ShieldCharge.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "Breaking Some Eggs",
        "questId": "a1q4",
        "classes": [
          "Duelist",
          "Marauder",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 4
  },
  "Vigilant Strike": {
    "gemId": "vigilant_strike",
    "name": "Vigilant Strike",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WaWdpbGFudFN0cmlrZUdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/818895553d/VigilantStrikeGem.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "Breaking Some Eggs",
        "questId": "a1q4",
        "classes": [
          "Duelist",
          "Marauder",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 4
  },
  "War Banner": {
    "gemId": "war_banner",
    "name": "War Banner",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9XYXJiYW5uZXIiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/97486403a5/Warbanner.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "Breaking Some Eggs",
        "questId": "a1q4",
        "classes": [
          "Duelist"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 4
  },
  "Steelskin": {
    "gemId": "steelskin",
    "name": "Steelskin",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9RdWlja0d1YXJkR2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/098be34a5b/QuickGuardGem.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "Breaking Some Eggs",
        "questId": "a1q4",
        "classes": [
          "Marauder"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 4
  },
  "Holy Flame Totem": {
    "gemId": "holy_flame_totem",
    "name": "Holy Flame Totem",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9GbGFtZVRvdGVtIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/e8cfc28b9a/FlameTotem.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "Breaking Some Eggs",
        "questId": "a1q4",
        "classes": [
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 4
  },
  "Summon Holy Relic": {
    "gemId": "summon_holy_relic",
    "name": "Summon Holy Relic",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Ib2x5UmVsaWMiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/a697b9d95a/HolyRelic.png",
    "type": "active",
    "availability": [
      {
        "act": 1,
        "source": "quest",
        "questName": "Breaking Some Eggs",
        "questId": "a1q4",
        "classes": [
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 4
  },
  "Concentrated Effect Support": {
    "gemId": "concentrated_effect_support",
    "name": "Concentrated Effect Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0NvbmNlbnRyYXRlZEFPRSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/4db641d292/ConcentratedAOE.png",
    "type": "support",
    "availability": [
      {
        "act": 2,
        "source": "quest",
        "questName": "Sharp and Cruel",
        "questId": "a2q1",
        "classes": [
          "Witch",
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Controlled Destruction Support": {
    "gemId": "controlled_destruction_support",
    "name": "Controlled Destruction Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0NvbnRyb2xsZWREZXN0cnVjdGlvbkdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/0fca4292bb/ControlledDestructionGem.png",
    "type": "support",
    "availability": [
      {
        "act": 2,
        "source": "quest",
        "questName": "Sharp and Cruel",
        "questId": "a2q1",
        "classes": [
          "Witch",
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Cruelty Support": {
    "gemId": "cruelty_support",
    "name": "Cruelty Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0ZyYWdpbGl0eSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/85392d054c/Fragility.png",
    "type": "support",
    "availability": [
      {
        "act": 2,
        "source": "quest",
        "questName": "Sharp and Cruel",
        "questId": "a2q1",
        "classes": [
          "Witch",
          "Marauder",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Elemental Focus Support": {
    "gemId": "elemental_focus_support",
    "name": "Elemental Focus Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0VsZW1lbnRhbEZvY3VzIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/89a3556bad/ElementalFocus.png",
    "type": "support",
    "availability": [
      {
        "act": 2,
        "source": "quest",
        "questName": "Sharp and Cruel",
        "questId": "a2q1",
        "classes": [
          "Witch",
          "Shadow",
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Faster Casting Support": {
    "gemId": "faster_casting_support",
    "name": "Faster Casting Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0Zhc3RlckNhc3QiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/4a65f03270/FasterCast.png",
    "type": "support",
    "availability": [
      {
        "act": 2,
        "source": "quest",
        "questName": "Sharp and Cruel",
        "questId": "a2q1",
        "classes": [
          "Witch",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Fresh Meat Support": {
    "gemId": "fresh_meat_support",
    "name": "Fresh Meat Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0ZyZXNoTWVhdCIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/aad1cf4139/FreshMeat.png",
    "type": "support",
    "availability": [
      {
        "act": 2,
        "source": "quest",
        "questName": "Sharp and Cruel",
        "questId": "a2q1",
        "classes": [
          "Witch"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Kinetic Instability Support": {
    "gemId": "kinetic_instability_support",
    "name": "Kinetic Instability Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0tpbmV0aWNJbnN0YWJpbGl0eVN1cHBvcnRHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/c6d844a555/KineticInstabilitySupportGem.png",
    "type": "support",
    "availability": [
      {
        "act": 2,
        "source": "quest",
        "questName": "Sharp and Cruel",
        "questId": "a2q1",
        "classes": [
          "Witch"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Living Lightning Support": {
    "gemId": "living_lightning_support",
    "name": "Living Lightning Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0xpdmluZ0xpZ2h0bmluZ1N1cHBvcnRHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/91576fc0e7/LivingLightningSupportGem.png",
    "type": "support",
    "availability": [
      {
        "act": 2,
        "source": "quest",
        "questName": "Sharp and Cruel",
        "questId": "a2q1",
        "classes": [
          "Witch"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Minion Speed Support": {
    "gemId": "minion_speed_support",
    "name": "Minion Speed Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L01pbmlvblNwZWVkIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/83f397f71b/MinionSpeed.png",
    "type": "support",
    "availability": [
      {
        "act": 2,
        "source": "quest",
        "questName": "Sharp and Cruel",
        "questId": "a2q1",
        "classes": [
          "Witch"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Overcharge Support": {
    "gemId": "overcharge_support",
    "name": "Overcharge Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1B1cmVTaG9ja1N1cHBvcnRHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/161c06a8d4/PureShockSupportGem.png",
    "type": "support",
    "availability": [
      {
        "act": 2,
        "source": "quest",
        "questName": "Sharp and Cruel",
        "questId": "a2q1",
        "classes": [
          "Witch"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Predator Support": {
    "gemId": "predator_support",
    "name": "Predator Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L01pbmlvbkZvY3VzRmlyZSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/84babeb963/MinionFocusFire.png",
    "type": "support",
    "availability": [
      {
        "act": 2,
        "source": "quest",
        "questName": "Sharp and Cruel",
        "questId": "a2q1",
        "classes": [
          "Witch"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Sacred Wisps Support": {
    "gemId": "sacred_wisps_support",
    "name": "Sacred Wisps Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1dhbmRXaXNwU3VwcG9ydCIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/20976859e1/WandWispSupport.png",
    "type": "support",
    "availability": [
      {
        "act": 2,
        "source": "quest",
        "questName": "Sharp and Cruel",
        "questId": "a2q1",
        "classes": [
          "Witch"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Trinity Support": {
    "gemId": "trinity_support",
    "name": "Trinity Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1RyaW5pdHlTdXBwb3J0R2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/f547899752/TrinitySupportGem.png",
    "type": "support",
    "availability": [
      {
        "act": 2,
        "source": "quest",
        "questName": "Sharp and Cruel",
        "questId": "a2q1",
        "classes": [
          "Witch",
          "Shadow",
          "Ranger",
          "Duelist",
          "Marauder",
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Deadly Ailments Support": {
    "gemId": "deadly_ailments_support",
    "name": "Deadly Ailments Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0RlYWRseUFpbG1lbnRzIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/04acd7af7d/DeadlyAilments.png",
    "type": "support",
    "availability": [
      {
        "act": 2,
        "source": "quest",
        "questName": "Sharp and Cruel",
        "questId": "a2q1",
        "classes": [
          "Shadow",
          "Ranger"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Melee Physical Damage Support": {
    "gemId": "melee_physical_damage_support",
    "name": "Melee Physical Damage Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0luY3JlYXNlZFBoeXNpY2FsRGFtYWdlIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/99e02beaac/IncreasedPhysicalDamage.png",
    "type": "support",
    "availability": [
      {
        "act": 2,
        "source": "quest",
        "questName": "Sharp and Cruel",
        "questId": "a2q1",
        "classes": [
          "Shadow",
          "Duelist",
          "Marauder",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Nightblade Support": {
    "gemId": "nightblade_support",
    "name": "Nightblade Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L05pZ2h0YmxhZGUiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/ffa3ac8f49/Nightblade.png",
    "type": "support",
    "availability": [
      {
        "act": 2,
        "source": "quest",
        "questName": "Sharp and Cruel",
        "questId": "a2q1",
        "classes": [
          "Shadow"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Trap and Mine Damage Support": {
    "gemId": "trap_and_mine_damage_support",
    "name": "Trap and Mine Damage Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1RyYXBBbmRNaW5lRGFtYWdlIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/83b5eac9be/TrapAndMineDamage.png",
    "type": "support",
    "availability": [
      {
        "act": 2,
        "source": "quest",
        "questName": "Sharp and Cruel",
        "questId": "a2q1",
        "classes": [
          "Shadow"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Close Combat Support": {
    "gemId": "close_combat_support",
    "name": "Close Combat Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0Nsb3NlQ29tYmF0IiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/812599bf67/CloseCombat.png",
    "type": "support",
    "availability": [
      {
        "act": 2,
        "source": "quest",
        "questName": "Sharp and Cruel",
        "questId": "a2q1",
        "classes": [
          "Ranger",
          "Duelist",
          "Marauder",
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Elemental Damage with Attacks Support": {
    "gemId": "elemental_damage_with_attacks_support",
    "name": "Elemental Damage with Attacks Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1dlYXBvbkVsZW1lbnRhbERhbWFnZSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/2cfbdc80b2/WeaponElementalDamage.png",
    "type": "support",
    "availability": [
      {
        "act": 2,
        "source": "quest",
        "questName": "Sharp and Cruel",
        "questId": "a2q1",
        "classes": [
          "Ranger",
          "Duelist",
          "Marauder",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vicious Projectiles Support": {
    "gemId": "vicious_projectiles_support",
    "name": "Vicious Projectiles Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1JhbmdlZFBoeXNpY2FsQXR0YWNrRGFtYWdlIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/ad10efb4f6/RangedPhysicalAttackDamage.png",
    "type": "support",
    "availability": [
      {
        "act": 2,
        "source": "quest",
        "questName": "Sharp and Cruel",
        "questId": "a2q1",
        "classes": [
          "Ranger",
          "Duelist",
          "Marauder"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Rage Support": {
    "gemId": "rage_support",
    "name": "Rage Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1JhZ2VTdXBwb3J0IiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/ed66060764/RageSupport.png",
    "type": "support",
    "availability": [
      {
        "act": 2,
        "source": "quest",
        "questName": "Sharp and Cruel",
        "questId": "a2q1",
        "classes": [
          "Duelist",
          "Marauder"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Sadism Support": {
    "gemId": "sadism_support",
    "name": "Sadism Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1NhZGlzbSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/13cc734252/Sadism.png",
    "type": "support",
    "availability": [
      {
        "act": 2,
        "source": "quest",
        "questName": "Sharp and Cruel",
        "questId": "a2q1",
        "classes": [
          "Duelist",
          "Marauder",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Shockwave Support": {
    "gemId": "shockwave_support",
    "name": "Shockwave Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1Nob2Nrd2F2ZSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/891f9888bb/Shockwave.png",
    "type": "support",
    "availability": [
      {
        "act": 2,
        "source": "quest",
        "questName": "Sharp and Cruel",
        "questId": "a2q1",
        "classes": [
          "Marauder",
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Volatility Support": {
    "gemId": "volatility_support",
    "name": "Volatility Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1ZvbGF0aWxpdHkiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/89efd990e3/Volatility.png",
    "type": "support",
    "availability": [
      {
        "act": 2,
        "source": "quest",
        "questName": "Sharp and Cruel",
        "questId": "a2q1",
        "classes": [
          "Marauder"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Arcane Cloak": {
    "gemId": "arcane_cloak",
    "name": "Arcane Cloak",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9BcmNhbmVDbG9hayIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/1183c052ce/ArcaneCloak.png",
    "type": "active",
    "availability": [
      {
        "act": 2,
        "source": "quest",
        "questName": "Intruders in Black",
        "questId": "a2q2",
        "classes": [
          "Witch",
          "Shadow",
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 16
  },
  "Arctic Armour": {
    "gemId": "arctic_armour",
    "name": "Arctic Armour",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9JY2VTaGllbGQiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/2a0b695943/IceShield.png",
    "type": "active",
    "availability": [
      {
        "act": 2,
        "source": "quest",
        "questName": "Intruders in Black",
        "questId": "a2q2",
        "classes": [
          "Witch",
          "Shadow",
          "Ranger",
          "Duelist",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 16
  },
  "Cold Snap": {
    "gemId": "cold_snap",
    "name": "Cold Snap",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Db2xkU25hcCIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/4fb5b10f79/ColdSnap.png",
    "type": "active",
    "availability": [
      {
        "act": 2,
        "source": "quest",
        "questName": "Intruders in Black",
        "questId": "a2q2",
        "classes": [
          "Witch",
          "Shadow"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 16
  },
  "Desecrate": {
    "gemId": "desecrate",
    "name": "Desecrate",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9EZXNlY3JhdGUiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/7e2985eec3/Desecrate.png",
    "type": "active",
    "availability": [
      {
        "act": 2,
        "source": "quest",
        "questName": "Intruders in Black",
        "questId": "a2q2",
        "classes": [
          "Witch"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 16
  },
  "Galvanic Field": {
    "gemId": "galvanic_field",
    "name": "Galvanic Field",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9HYWx2YW5pY0ZpZWxkU2tpbGxHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/62262e9d6c/GalvanicFieldSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 2,
        "source": "quest",
        "questName": "Intruders in Black",
        "questId": "a2q2",
        "classes": [
          "Witch"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 16
  },
  "Herald of Ice": {
    "gemId": "herald_of_ice",
    "name": "Herald of Ice",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9IZXJhbGRvZkljZSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/01e419f67c/HeraldofIce.png",
    "type": "active",
    "availability": [
      {
        "act": 2,
        "source": "quest",
        "questName": "Intruders in Black",
        "questId": "a2q2",
        "classes": [
          "Witch",
          "Shadow",
          "Ranger",
          "Duelist",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 16
  },
  "Herald of Thunder": {
    "gemId": "herald_of_thunder",
    "name": "Herald of Thunder",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9IZXJhbGRvZlRodW5kZXIiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/fcc8e7de1e/HeraldofThunder.png",
    "type": "active",
    "availability": [
      {
        "act": 2,
        "source": "quest",
        "questName": "Intruders in Black",
        "questId": "a2q2",
        "classes": [
          "Witch",
          "Shadow",
          "Ranger",
          "Duelist",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 16
  },
  "Wall of Force": {
    "gemId": "wall_of_force",
    "name": "Wall of Force",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9XYWxsb2ZGb3JjZVNraWxsR2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/5e76666ba3/WallofForceSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 2,
        "source": "quest",
        "questName": "Intruders in Black",
        "questId": "a2q2",
        "classes": [
          "Witch"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 16
  },
  "Assassin's Mark": {
    "gemId": "assassin_s_mark",
    "name": "Assassin's Mark",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Bc3Nhc3NpbnNNYXJrIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/4d097e1260/AssassinsMark.png",
    "type": "active",
    "availability": [
      {
        "act": 2,
        "source": "quest",
        "questName": "Intruders in Black",
        "questId": "a2q2",
        "classes": [
          "Shadow"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 16
  },
  "Blade Blast": {
    "gemId": "blade_blast",
    "name": "Blade Blast",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9CbGFkZUJ1cnN0IiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/1016cf1f6f/BladeBurst.png",
    "type": "active",
    "availability": [
      {
        "act": 2,
        "source": "quest",
        "questName": "Intruders in Black",
        "questId": "a2q2",
        "classes": [
          "Shadow"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 16
  },
  "Blood Rage": {
    "gemId": "blood_rage",
    "name": "Blood Rage",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9CbG9vZFJhZ2UiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/199f6b772e/BloodRage.png",
    "type": "active",
    "availability": [
      {
        "act": 2,
        "source": "quest",
        "questName": "Intruders in Black",
        "questId": "a2q2",
        "classes": [
          "Shadow",
          "Ranger",
          "Duelist",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 16
  },
  "Herald of Agony": {
    "gemId": "herald_of_agony",
    "name": "Herald of Agony",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9IZXJhbGRPZkFnb255R2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/b67d7e827e/HeraldOfAgonyGem.png",
    "type": "active",
    "availability": [
      {
        "act": 2,
        "source": "quest",
        "questName": "Intruders in Black",
        "questId": "a2q2",
        "classes": [
          "Shadow",
          "Ranger"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 16
  },
  "Summon Skitterbots": {
    "gemId": "summon_skitterbots",
    "name": "Summon Skitterbots",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Ta2l0dGVyYm90U2tpbGxHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/253a2d4154/SkitterbotSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 2,
        "source": "quest",
        "questName": "Intruders in Black",
        "questId": "a2q2",
        "classes": [
          "Shadow"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 16
  },
  "Ensnaring Arrow": {
    "gemId": "ensnaring_arrow",
    "name": "Ensnaring Arrow",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9FbnNuYXJpbmdBcnJvdyIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/97bfa5c44a/EnsnaringArrow.png",
    "type": "active",
    "availability": [
      {
        "act": 2,
        "source": "quest",
        "questName": "Intruders in Black",
        "questId": "a2q2",
        "classes": [
          "Ranger"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 16
  },
  "Frenzy": {
    "gemId": "frenzy",
    "name": "Frenzy",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9GcmVuenkiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/6eaf6bf70d/Frenzy.png",
    "type": "active",
    "availability": [
      {
        "act": 2,
        "source": "quest",
        "questName": "Intruders in Black",
        "questId": "a2q2",
        "classes": [
          "Ranger",
          "Duelist",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 16
  },
  "Poacher's Mark": {
    "gemId": "poacher_s_mark",
    "name": "Poacher's Mark",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Qb2FjaGVyc01hcmsiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/ab05aa26e0/PoachersMark.png",
    "type": "active",
    "availability": [
      {
        "act": 2,
        "source": "quest",
        "questName": "Intruders in Black",
        "questId": "a2q2",
        "classes": [
          "Ranger",
          "Duelist"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 16
  },
  "Ancestral Cry": {
    "gemId": "ancestral_cry",
    "name": "Ancestral Cry",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9BbmNlc3RyYWxDcnkiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/b4adaa4a42/AncestralCry.png",
    "type": "active",
    "availability": [
      {
        "act": 2,
        "source": "quest",
        "questName": "Intruders in Black",
        "questId": "a2q2",
        "classes": [
          "Duelist",
          "Marauder"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 16
  },
  "Corrupting Fever": {
    "gemId": "corrupting_fever",
    "name": "Corrupting Fever",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Db3JydXB0ZWRCbG9vZFN0cmVhbSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/2976ac6ef2/CorruptedBloodStream.png",
    "type": "active",
    "availability": [
      {
        "act": 2,
        "source": "quest",
        "questName": "Intruders in Black",
        "questId": "a2q2",
        "classes": [
          "Duelist",
          "Marauder",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 16
  },
  "Defiance Banner": {
    "gemId": "defiance_banner",
    "name": "Defiance Banner",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Bcm1vdXJhbmRFdmFzaW9uQmFubmVyIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/7550f4b5f2/ArmourandEvasionBanner.png",
    "type": "active",
    "availability": [
      {
        "act": 2,
        "source": "quest",
        "questName": "Intruders in Black",
        "questId": "a2q2",
        "classes": [
          "Duelist"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 16
  },
  "Eviscerate": {
    "gemId": "eviscerate",
    "name": "Eviscerate",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy8xSGFuZFNoaWVsZENvdW50ZXJhdHRhY2tTa2lsbEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/18612cf0b3/1HandShieldCounterattackSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 2,
        "source": "quest",
        "questName": "Intruders in Black",
        "questId": "a2q2",
        "classes": [
          "Duelist",
          "Marauder",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 16
  },
  "Flesh and Stone": {
    "gemId": "flesh_and_stone",
    "name": "Flesh and Stone",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9CbG9vZFNhbmRBcm1vdXJHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/4789b92480/BloodSandArmourGem.png",
    "type": "active",
    "availability": [
      {
        "act": 2,
        "source": "quest",
        "questName": "Intruders in Black",
        "questId": "a2q2",
        "classes": [
          "Duelist"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 16
  },
  "Glacial Shield Swipe": {
    "gemId": "glacial_shield_swipe",
    "name": "Glacial Shield Swipe",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9JY2VXYXZlc1NraWxsIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/37c0c2b118/IceWavesSkill.png",
    "type": "active",
    "availability": [
      {
        "act": 2,
        "source": "quest",
        "questName": "Intruders in Black",
        "questId": "a2q2",
        "classes": [
          "Duelist"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 16
  },
  "Seismic Cry": {
    "gemId": "seismic_cry",
    "name": "Seismic Cry",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TZWlzbWljQ3J5U2tpbGxHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/983677c1be/SeismicCrySkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 2,
        "source": "quest",
        "questName": "Intruders in Black",
        "questId": "a2q2",
        "classes": [
          "Duelist",
          "Marauder",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 16
  },
  "Swordstorm": {
    "gemId": "swordstorm",
    "name": "Swordstorm",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9XZWFwb25TdG9ybVNraWxsIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/be6f64c9c5/WeaponStormSkill.png",
    "type": "active",
    "availability": [
      {
        "act": 2,
        "source": "quest",
        "questName": "Intruders in Black",
        "questId": "a2q2",
        "classes": [
          "Duelist"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 16
  },
  "Warlord's Mark": {
    "gemId": "warlord_s_mark",
    "name": "Warlord's Mark",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9XYXJsb3Jkc01hcmsiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/3903cae510/WarlordsMark.png",
    "type": "active",
    "availability": [
      {
        "act": 2,
        "source": "quest",
        "questName": "Intruders in Black",
        "questId": "a2q2",
        "classes": [
          "Duelist",
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 16
  },
  "Molten Shell": {
    "gemId": "molten_shell",
    "name": "Molten Shell",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Nb2x0ZW5TaGVsbCIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/d7b86e4b76/MoltenShell.png",
    "type": "active",
    "availability": [
      {
        "act": 2,
        "source": "quest",
        "questName": "Intruders in Black",
        "questId": "a2q2",
        "classes": [
          "Marauder"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 16
  },
  "Brand Recall": {
    "gemId": "brand_recall",
    "name": "Brand Recall",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9SZWNhbGxTaWdpbCIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/1609e558f3/RecallSigil.png",
    "type": "active",
    "availability": [
      {
        "act": 2,
        "source": "quest",
        "questName": "Intruders in Black",
        "questId": "a2q2",
        "classes": [
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 16
  },
  "Divine Retribution": {
    "gemId": "divine_retribution",
    "name": "Divine Retribution",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9SZXRhbGlhdGlvbkhvbHlTcGVsbFNraWxsIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/e0e8279ec8/RetaliationHolySpellSkill.png",
    "type": "active",
    "availability": [
      {
        "act": 2,
        "source": "quest",
        "questName": "Intruders in Black",
        "questId": "a2q2",
        "classes": [
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 16
  },
  "Herald of Purity": {
    "gemId": "herald_of_purity",
    "name": "Herald of Purity",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9IZXJhbGRPZkxpZ2h0IEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/26b726b416/HeraldOfLight%20Gem.png",
    "type": "active",
    "availability": [
      {
        "act": 2,
        "source": "quest",
        "questName": "Intruders in Black",
        "questId": "a2q2",
        "classes": [
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 16
  },
  "Wave of Conviction": {
    "gemId": "wave_of_conviction",
    "name": "Wave of Conviction",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9QdXJnZSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/66ebce3861/Purge.png",
    "type": "active",
    "availability": [
      {
        "act": 2,
        "source": "quest",
        "questName": "Intruders in Black",
        "questId": "a2q2",
        "classes": [
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 16
  },
  "Herald of Ash": {
    "gemId": "herald_of_ash",
    "name": "Herald of Ash",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9IZXJhbGRvZkFzaCIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/62d34497c8/HeraldofAsh.png",
    "type": "active",
    "availability": [
      {
        "act": 2,
        "source": "quest",
        "questName": "Intruders in Black",
        "questId": "a2q2",
        "classes": [
          "Marauder"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 16
  },
  "Bane": {
    "gemId": "bane",
    "name": "Bane",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9EYXJrUml0dWFsR2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/49b669a081/DarkRitualGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Lost in Love",
        "questId": "a3q1",
        "classes": [
          "Witch",
          "Shadow"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 24
  },
  "Conductivity": {
    "gemId": "conductivity",
    "name": "Conductivity",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Db25kdWN0aXZpdHkiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/076cd0472c/Conductivity.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Lost in Love",
        "questId": "a3q1",
        "classes": [
          "Witch",
          "Shadow",
          "Duelist",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 24
  },
  "Despair": {
    "gemId": "despair",
    "name": "Despair",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9EZXNwYWlyIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/5f14a5848e/Despair.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Lost in Love",
        "questId": "a3q1",
        "classes": [
          "Witch",
          "Shadow",
          "Ranger"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 24
  },
  "Discipline": {
    "gemId": "discipline",
    "name": "Discipline",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9EaXNjaXBsaW5lIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/d802479c30/Discipline.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Lost in Love",
        "questId": "a3q1",
        "classes": [
          "Witch"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 24
  },
  "Elemental Weakness": {
    "gemId": "elemental_weakness",
    "name": "Elemental Weakness",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9FbGVtZW50YWxXZWFrbmVzcyIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/5e159bd6f1/ElementalWeakness.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Lost in Love",
        "questId": "a3q1",
        "classes": [
          "Witch",
          "Shadow",
          "Duelist",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 24
  },
  "Enfeeble": {
    "gemId": "enfeeble",
    "name": "Enfeeble",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9FbmZlZWJsZSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/9d76e0760a/Enfeeble.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Lost in Love",
        "questId": "a3q1",
        "classes": [
          "Witch",
          "Shadow",
          "Duelist",
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 24
  },
  "Flammability": {
    "gemId": "flammability",
    "name": "Flammability",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9GbGFtbWFiaWxpdHkiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/9509f4c3a7/Flammability.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Lost in Love",
        "questId": "a3q1",
        "classes": [
          "Witch",
          "Shadow",
          "Duelist",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 24
  },
  "Frostbite": {
    "gemId": "frostbite",
    "name": "Frostbite",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Gcm9zdEJpdGUiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/4cc71d2d31/FrostBite.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Lost in Love",
        "questId": "a3q1",
        "classes": [
          "Witch",
          "Shadow",
          "Duelist",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 24
  },
  "Malevolence": {
    "gemId": "malevolence",
    "name": "Malevolence",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9EZWxpcml1bUdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/86eaac1d34/DeliriumGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Lost in Love",
        "questId": "a3q1",
        "classes": [
          "Witch",
          "Shadow",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 24
  },
  "Purity of Elements": {
    "gemId": "purity_of_elements",
    "name": "Purity of Elements",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9QdXJpdHkiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/0b82235250/Purity.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Lost in Love",
        "questId": "a3q1",
        "classes": [
          "Witch"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 24
  },
  "Spellslinger": {
    "gemId": "spellslinger",
    "name": "Spellslinger",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TcGVsbHNsaW5nZXIiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/56a197623f/Spellslinger.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Lost in Love",
        "questId": "a3q1",
        "classes": [
          "Witch"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 24
  },
  "Temporal Chains": {
    "gemId": "temporal_chains",
    "name": "Temporal Chains",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9UZW1wb3JhbENoYWlucyIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/5d0aef0dab/TemporalChains.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Lost in Love",
        "questId": "a3q1",
        "classes": [
          "Witch",
          "Shadow",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 24
  },
  "Zealotry": {
    "gemId": "zealotry",
    "name": "Zealotry",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TcGVsbERhbWFnZUdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/42650bac1a/SpellDamageGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Lost in Love",
        "questId": "a3q1",
        "classes": [
          "Witch",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 24
  },
  "Hatred": {
    "gemId": "hatred",
    "name": "Hatred",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9IYXRyZWQiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/efc6c01618/Hatred.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Lost in Love",
        "questId": "a3q1",
        "classes": [
          "Shadow",
          "Ranger",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 24
  },
  "Plague Bearer": {
    "gemId": "plague_bearer",
    "name": "Plague Bearer",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9QbGFndWVCZWFyZXJHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/4dfe0fb3ba/PlagueBearerGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Lost in Love",
        "questId": "a3q1",
        "classes": [
          "Shadow"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 24
  },
  "Wrath": {
    "gemId": "wrath",
    "name": "Wrath",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9XcmF0aCIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/6925b79eac/Wrath.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Lost in Love",
        "questId": "a3q1",
        "classes": [
          "Shadow",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 24
  },
  "Alchemist's Mark": {
    "gemId": "alchemist_s_mark",
    "name": "Alchemist's Mark",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9BbGNoZW1pc3RzTWFya1NraWxsR2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/19be0ee97a/AlchemistsMarkSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Lost in Love",
        "questId": "a3q1",
        "classes": [
          "Ranger"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 24
  },
  "Grace": {
    "gemId": "grace",
    "name": "Grace",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9HcmFjZSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/0d4fbca4ae/Grace.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Lost in Love",
        "questId": "a3q1",
        "classes": [
          "Ranger",
          "Duelist"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 24
  },
  "Dread Banner": {
    "gemId": "dread_banner",
    "name": "Dread Banner",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9EcmVhZEJhbm5lciIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/b2153b8c9a/DreadBanner.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Lost in Love",
        "questId": "a3q1",
        "classes": [
          "Duelist"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 24
  },
  "Petrified Blood": {
    "gemId": "petrified_blood",
    "name": "Petrified Blood",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9QZXRyaWZpZWRCbG9vZEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/8d9f5e2529/PetrifiedBloodGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Lost in Love",
        "questId": "a3q1",
        "classes": [
          "Duelist",
          "Marauder",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 24
  },
  "Pride": {
    "gemId": "pride",
    "name": "Pride",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9QcmlkZUF1cmFHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/2cbd388a8d/PrideAuraGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Lost in Love",
        "questId": "a3q1",
        "classes": [
          "Duelist",
          "Marauder"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 24
  },
  "Rallying Cry": {
    "gemId": "rallying_cry",
    "name": "Rallying Cry",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9SYWxseWluZ0NyeVNraWxsR2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/6495668d50/RallyingCrySkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Lost in Love",
        "questId": "a3q1",
        "classes": [
          "Duelist"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 24
  },
  "Anger": {
    "gemId": "anger",
    "name": "Anger",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9BbmdlciIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/91603ddfc9/Anger.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Lost in Love",
        "questId": "a3q1",
        "classes": [
          "Marauder",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 24
  },
  "Determination": {
    "gemId": "determination",
    "name": "Determination",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9EZXRlcm1pbmF0aW9uIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/9d35188568/Determination.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Lost in Love",
        "questId": "a3q1",
        "classes": [
          "Marauder"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 24
  },
  "General's Cry": {
    "gemId": "general_s_cry",
    "name": "General's Cry",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9HZW5lcmFsc0NyeSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/cd520d244f/GeneralsCry.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Lost in Love",
        "questId": "a3q1",
        "classes": [
          "Marauder"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 24
  },
  "Infernal Cry": {
    "gemId": "infernal_cry",
    "name": "Infernal Cry",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9JbmZlcm5hbENyeSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/2d26c6eb2b/InfernalCry.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Lost in Love",
        "questId": "a3q1",
        "classes": [
          "Marauder"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 24
  },
  "Punishment": {
    "gemId": "punishment",
    "name": "Punishment",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9QdW5pc2htZW50IiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/06feb2d185/Punishment.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Lost in Love",
        "questId": "a3q1",
        "classes": [
          "Marauder",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 24
  },
  "Vengeful Cry": {
    "gemId": "vengeful_cry",
    "name": "Vengeful Cry",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9SZXRhbGlhdGlvblJhZ2VXYXJlY3J5V2FyY3J5IiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/963303d35a/RetaliationRageWarecryWarcry.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Lost in Love",
        "questId": "a3q1",
        "classes": [
          "Marauder"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 24
  },
  "Vulnerability": {
    "gemId": "vulnerability",
    "name": "Vulnerability",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WdWxuZXJhYmlsaXR5IiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/ec1d389488/Vulnerability.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Lost in Love",
        "questId": "a3q1",
        "classes": [
          "Marauder",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 24
  },
  "Battlemage's Cry": {
    "gemId": "battlemage_s_cry",
    "name": "Battlemage's Cry",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9EaXZpbmVDcnlHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/bdf919b785/DivineCryGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Lost in Love",
        "questId": "a3q1",
        "classes": [
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 24
  },
  "Archmage Support": {
    "gemId": "archmage_support",
    "name": "Archmage Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L01hbmF3ZWF2ZVN1cHBvcnRHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/26b9a98b33/ManaweaveSupportGem.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "A Fixture of Fate",
        "questId": "a3q2",
        "classes": [
          "Witch",
          "Shadow",
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Blasphemy Support": {
    "gemId": "blasphemy_support",
    "name": "Blasphemy Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0F1cmlmeSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/ac2d013ed8/Aurify.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "A Fixture of Fate",
        "questId": "a3q2",
        "classes": [
          "Witch",
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Burning Damage Support": {
    "gemId": "burning_damage_support",
    "name": "Burning Damage Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0luY3JlYXNlZEJ1cm5EdXJhdGlvbiIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/46900a1f5b/IncreasedBurnDuration.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "A Fixture of Fate",
        "questId": "a3q2",
        "classes": [
          "Witch",
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Cold Penetration Support": {
    "gemId": "cold_penetration_support",
    "name": "Cold Penetration Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0NvbGRQZW5ldHJhdGlvbiIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/bf21e6828c/ColdPenetration.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "A Fixture of Fate",
        "questId": "a3q2",
        "classes": [
          "Witch",
          "Shadow",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Energy Leech Support": {
    "gemId": "energy_leech_support",
    "name": "Energy Leech Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0VuZXJneVNoaWVsZExlZWNoc3VwcG9ydCIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/691b0c6570/EnergyShieldLeechsupport.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "A Fixture of Fate",
        "questId": "a3q2",
        "classes": [
          "Witch",
          "Shadow",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Feeding Frenzy Support": {
    "gemId": "feeding_frenzy_support",
    "name": "Feeding Frenzy Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L09mZmVuc2l2ZU1pbmlvbiIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/f90cd05483/OffensiveMinion.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "A Fixture of Fate",
        "questId": "a3q2",
        "classes": [
          "Witch"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Fire Penetration Support": {
    "gemId": "fire_penetration_support",
    "name": "Fire Penetration Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0ZpcmVQZW5ldHJhdGlvbiIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/191dcc704c/FirePenetration.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "A Fixture of Fate",
        "questId": "a3q2",
        "classes": [
          "Witch",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Focused Channelling Support": {
    "gemId": "focused_channelling_support",
    "name": "Focused Channelling Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0ZvY3VzZWRDaGFubmVsbGluZ1N1cHBvcnRHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/76629c3ce9/FocusedChannellingSupportGem.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "A Fixture of Fate",
        "questId": "a3q2",
        "classes": [
          "Witch",
          "Shadow",
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Impending Doom Support": {
    "gemId": "impending_doom_support",
    "name": "Impending Doom Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1ZpY2lvdXNIZXhTdXBwb3J0IiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/ca0675bd9c/ViciousHexSupport.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "A Fixture of Fate",
        "questId": "a3q2",
        "classes": [
          "Witch",
          "Shadow",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Intensify Support": {
    "gemId": "intensify_support",
    "name": "Intensify Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1NwZWxsRm9jdXNTdXBwb3J0IiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/f1143120cd/SpellFocusSupport.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "A Fixture of Fate",
        "questId": "a3q2",
        "classes": [
          "Witch",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Lightning Penetration Support": {
    "gemId": "lightning_penetration_support",
    "name": "Lightning Penetration Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0xpZ2h0bmluZ1BlbmV0cmF0aW9uIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/4fcb8dce90/LightningPenetration.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "A Fixture of Fate",
        "questId": "a3q2",
        "classes": [
          "Witch",
          "Shadow",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Meat Shield Support": {
    "gemId": "meat_shield_support",
    "name": "Meat Shield Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0RlZmVuc2l2ZU1pbmlvbiIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/604a531a0b/DefensiveMinion.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "A Fixture of Fate",
        "questId": "a3q2",
        "classes": [
          "Witch"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Pinpoint Support": {
    "gemId": "pinpoint_support",
    "name": "Pinpoint Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1Byb2plY3RpbGVJbnRlbnNpdHkiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/ee6ee305b9/ProjectileIntensity.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "A Fixture of Fate",
        "questId": "a3q2",
        "classes": [
          "Witch",
          "Shadow",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Sacrifice Support": {
    "gemId": "sacrifice_support",
    "name": "Sacrifice Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1NhY3JpZmljZSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/7797a594a9/Sacrifice.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "A Fixture of Fate",
        "questId": "a3q2",
        "classes": [
          "Witch"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Swift Affliction Support": {
    "gemId": "swift_affliction_support",
    "name": "Swift Affliction Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1N1cHBvcnRSYXBpZERlY2F5R2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/bed2b2a224/SupportRapidDecayGem.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "A Fixture of Fate",
        "questId": "a3q2",
        "classes": [
          "Witch",
          "Shadow",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Charged Mines Support": {
    "gemId": "charged_mines_support",
    "name": "Charged Mines Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0ludGVsbGlnZW5jZVBvd2VyRnJlbnp5Q2hhcmdlIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/af11e7653b/IntelligencePowerFrenzyCharge.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "A Fixture of Fate",
        "questId": "a3q2",
        "classes": [
          "Shadow"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Charged Traps Support": {
    "gemId": "charged_traps_support",
    "name": "Charged Traps Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1Bvd2VyRnJlbnp5Q2hhcmdlIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/50c4a0b8e0/PowerFrenzyCharge.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "A Fixture of Fate",
        "questId": "a3q2",
        "classes": [
          "Shadow"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Critical Strike Affliction Support": {
    "gemId": "critical_strike_affliction_support",
    "name": "Critical Strike Affliction Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1BvaXNvbiIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/93b5718773/Poison.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "A Fixture of Fate",
        "questId": "a3q2",
        "classes": [
          "Shadow",
          "Ranger"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Faster Projectiles Support": {
    "gemId": "faster_projectiles_support",
    "name": "Faster Projectiles Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0Zhc3RlclByb2plY3RpbGVzIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/a6517119dd/FasterProjectiles.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "A Fixture of Fate",
        "questId": "a3q2",
        "classes": [
          "Shadow"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "High-Impact Mine Support": {
    "gemId": "high_impact_mine_support",
    "name": "High-Impact Mine Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0FsdFJlbW90ZU1pbmVTdXBwb3J0R2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/22c3e66b67/AltRemoteMineSupportGem.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "A Fixture of Fate",
        "questId": "a3q2",
        "classes": [
          "Shadow"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Ice Bite Support": {
    "gemId": "ice_bite_support",
    "name": "Ice Bite Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0ZyZW56eUNoYXJnZU9uU2hhdHRlciIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/d172bfc06a/FrenzyChargeOnShatter.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "A Fixture of Fate",
        "questId": "a3q2",
        "classes": [
          "Shadow",
          "Ranger",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Innervate Support": {
    "gemId": "innervate_support",
    "name": "Innervate Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L09uc2xhdWdodE9uU2xheWluZ1Nob2NrZWQiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/0780d91964/OnslaughtOnSlayingShocked.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "A Fixture of Fate",
        "questId": "a3q2",
        "classes": [
          "Shadow",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Second Wind Support": {
    "gemId": "second_wind_support",
    "name": "Second Wind Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1NlY29uZFdpbmRTdXBwb3J0IiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/ccfc5c7b25/SecondWindSupport.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "A Fixture of Fate",
        "questId": "a3q2",
        "classes": [
          "Shadow",
          "Ranger"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Focused Ballista Support": {
    "gemId": "focused_ballista_support",
    "name": "Focused Ballista Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0ZvY3Vzc2VkQmFsbGlzdGFTdXBwb3J0IiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/7fe5aa6d93/FocussedBallistaSupport.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "A Fixture of Fate",
        "questId": "a3q2",
        "classes": [
          "Ranger"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Fork Support": {
    "gemId": "fork_support",
    "name": "Fork Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0ZvcmsiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/9de72b6ab9/Fork.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "A Fixture of Fate",
        "questId": "a3q2",
        "classes": [
          "Ranger"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Fortify Support": {
    "gemId": "fortify_support",
    "name": "Fortify Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0ZvcnRpZnlHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/0f54034785/FortifyGem.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "A Fixture of Fate",
        "questId": "a3q2",
        "classes": [
          "Ranger",
          "Duelist",
          "Marauder",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Hypothermia Support": {
    "gemId": "hypothermia_support",
    "name": "Hypothermia Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0RhbWFnZUFnYWluc3RDaGlsbGVkIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/97f8b88dfa/DamageAgainstChilled.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "A Fixture of Fate",
        "questId": "a3q2",
        "classes": [
          "Ranger",
          "Marauder",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Impale Support": {
    "gemId": "impale_support",
    "name": "Impale Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L2ltcGFsZSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/a974bd1dc1/impale.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "A Fixture of Fate",
        "questId": "a3q2",
        "classes": [
          "Ranger",
          "Duelist",
          "Marauder",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Life Leech Support": {
    "gemId": "life_leech_support",
    "name": "Life Leech Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0xpZmVMZWVjaCIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/56a5e21d58/LifeLeech.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "A Fixture of Fate",
        "questId": "a3q2",
        "classes": [
          "Ranger",
          "Duelist",
          "Marauder",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Windburst Support": {
    "gemId": "windburst_support",
    "name": "Windburst Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1Rvcm5hZG9zU3VwcG9ydEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/f662ca6a73/TornadosSupportGem.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "A Fixture of Fate",
        "questId": "a3q2",
        "classes": [
          "Ranger",
          "Duelist",
          "Marauder"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Arrogance Support": {
    "gemId": "arrogance_support",
    "name": "Arrogance Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0Jsb29kTWFnaWMiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/f90e23f319/BloodMagic.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "A Fixture of Fate",
        "questId": "a3q2",
        "classes": [
          "Duelist",
          "Marauder",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Bloodthirst Support": {
    "gemId": "bloodthirst_support",
    "name": "Bloodthirst Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0Jsb29kUHJpY2VTdXBwb3J0R2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/4ea8419360/BloodPriceSupportGem.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "A Fixture of Fate",
        "questId": "a3q2",
        "classes": [
          "Duelist",
          "Marauder",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Expert Retaliation Support": {
    "gemId": "expert_retaliation_support",
    "name": "Expert Retaliation Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0V4cGVydFJldGFsaWF0aW9uU3VwcG9ydCIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/7897b090f1/ExpertRetaliationSupport.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "A Fixture of Fate",
        "questId": "a3q2",
        "classes": [
          "Duelist"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Pulverise Support": {
    "gemId": "pulverise_support",
    "name": "Pulverise Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1B1bHZlcml6ZSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/f6e9b6cedb/Pulverize.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "A Fixture of Fate",
        "questId": "a3q2",
        "classes": [
          "Duelist",
          "Marauder",
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Urgent Orders Support": {
    "gemId": "urgent_orders_support",
    "name": "Urgent Orders Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1VyZ2VudE9yZGVyc1N1cHBvcnQiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/dfa6ae426c/UrgentOrdersSupport.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "A Fixture of Fate",
        "questId": "a3q2",
        "classes": [
          "Duelist",
          "Marauder",
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Controlled Blaze Support": {
    "gemId": "controlled_blaze_support",
    "name": "Controlled Blaze Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0NvbnRyb2xsZWRCbGF6ZSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/da0249157e/ControlledBlaze.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "A Fixture of Fate",
        "questId": "a3q2",
        "classes": [
          "Marauder"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Corrupting Cry Support": {
    "gemId": "corrupting_cry_support",
    "name": "Corrupting Cry Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0NvcnJ1cHRpbmdDcnkiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/27dd12964c/CorruptingCry.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "A Fixture of Fate",
        "questId": "a3q2",
        "classes": [
          "Marauder"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "More Duration Support": {
    "gemId": "more_duration_support",
    "name": "More Duration Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0luY3JlYXNlZER1cmF0aW9uIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/a5db7ae0bd/IncreasedDuration.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "A Fixture of Fate",
        "questId": "a3q2",
        "classes": [
          "Marauder"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Guardian's Blessing Support": {
    "gemId": "guardian_s_blessing_support",
    "name": "Guardian's Blessing Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0d1YXJkaWFuc0JsZXNzaW5nIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/bd80e27bb7/GuardiansBlessing.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "A Fixture of Fate",
        "questId": "a3q2",
        "classes": [
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Swiftbrand Support": {
    "gemId": "swiftbrand_support",
    "name": "Swiftbrand Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1N3aWZ0YnJhbmRTdXBwb3J0R2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/18dcd7a075/SwiftbrandSupportGem.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "A Fixture of Fate",
        "questId": "a3q2",
        "classes": [
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Ball Lightning": {
    "gemId": "ball_lightning",
    "name": "Ball Lightning",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9CYWxsTGlnaHRuaW5nIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/74fdc87429/BallLightning.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Sever the Right Hand",
        "questId": "a3q3",
        "classes": [
          "Witch",
          "Shadow",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Crackling Lance": {
    "gemId": "crackling_lance",
    "name": "Crackling Lance",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9EaXNlbnRlZ3JhdGVHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/fb58b0b975/DisentegrateGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Sever the Right Hand",
        "questId": "a3q3",
        "classes": [
          "Witch"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Cremation": {
    "gemId": "cremation",
    "name": "Cremation",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Db3Jwc2VFcnVwdGlvbiIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/42242be804/CorpseEruption.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Sever the Right Hand",
        "questId": "a3q3",
        "classes": [
          "Witch",
          "Shadow",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Eye of Winter": {
    "gemId": "eye_of_winter",
    "name": "Eye of Winter",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Gcm96ZW5TcGhlcmVTa2lsbEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/944702b2ee/FrozenSphereSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Sever the Right Hand",
        "questId": "a3q3",
        "classes": [
          "Witch"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Glacial Cascade": {
    "gemId": "glacial_cascade",
    "name": "Glacial Cascade",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9VcGhlYXZhbCIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/afcb5b5159/Upheaval.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Sever the Right Hand",
        "questId": "a3q3",
        "classes": [
          "Witch"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Hexblast": {
    "gemId": "hexblast",
    "name": "Hexblast",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Eb29tQmxhc3RTa2lsbEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/2de8630bc4/DoomBlastSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Sever the Right Hand",
        "questId": "a3q3",
        "classes": [
          "Witch",
          "Shadow"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Kinetic Blast": {
    "gemId": "kinetic_blast",
    "name": "Kinetic Blast",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9DbHVzdGVyQnVyc3QiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/8c14610c8e/ClusterBurst.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Sever the Right Hand",
        "questId": "a3q3",
        "classes": [
          "Witch"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Kinetic Rain": {
    "gemId": "kinetic_rain",
    "name": "Kinetic Rain",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9LaW5ldGljUmFpblNraWxsR2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/568245b6d1/KineticRainSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Sever the Right Hand",
        "questId": "a3q3",
        "classes": [
          "Witch"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Lightning Conduit": {
    "gemId": "lightning_conduit",
    "name": "Lightning Conduit",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9FbmVyZ3lSZWxlYXNlU2tpbGxHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/e294801b16/EnergyReleaseSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Sever the Right Hand",
        "questId": "a3q3",
        "classes": [
          "Witch"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Raise Spectre": {
    "gemId": "raise_spectre",
    "name": "Raise Spectre",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9SYWlzZVNwZWN0cmUiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/581a69bc61/RaiseSpectre.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Sever the Right Hand",
        "questId": "a3q3",
        "classes": [
          "Witch"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Somatic Shell": {
    "gemId": "somatic_shell",
    "name": "Somatic Shell",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9LaW5ldGljU2hlbGxTa2lsbEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/730028853b/KineticShellSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Sever the Right Hand",
        "questId": "a3q3",
        "classes": [
          "Witch"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Soulrend": {
    "gemId": "soulrend",
    "name": "Soulrend",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Tb3VscmVuZCIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/aa82ffc626/Soulrend.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Sever the Right Hand",
        "questId": "a3q3",
        "classes": [
          "Witch",
          "Shadow",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Summon Reaper": {
    "gemId": "summon_reaper",
    "name": "Summon Reaper",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdW1tb25SZWFwZXJTa2lsbEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/66e30c571e/SummonReaperSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Sever the Right Hand",
        "questId": "a3q3",
        "classes": [
          "Witch"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Blade Flurry": {
    "gemId": "blade_flurry",
    "name": "Blade Flurry",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9DaGFyZ2VkQXR0YWNrIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/dc5df68662/ChargedAttack.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Sever the Right Hand",
        "questId": "a3q3",
        "classes": [
          "Shadow",
          "Ranger",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Bladefall": {
    "gemId": "bladefall",
    "name": "Bladefall",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9SYWluT2ZCbGFkZXMiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/6a16dd382d/RainOfBlades.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Sever the Right Hand",
        "questId": "a3q3",
        "classes": [
          "Shadow",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Charged Dash": {
    "gemId": "charged_dash",
    "name": "Charged Dash",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9DaGFyZ2VkRGFzaEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/c7fe858529/ChargedDashGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Sever the Right Hand",
        "questId": "a3q3",
        "classes": [
          "Shadow",
          "Ranger",
          "Duelist"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Flamethrower Trap": {
    "gemId": "flamethrower_trap",
    "name": "Flamethrower Trap",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9GbGFtZXRocm93ZXJUcmFwIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/1ab485e357/FlamethrowerTrap.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Sever the Right Hand",
        "questId": "a3q3",
        "classes": [
          "Shadow"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Lightning Spire Trap": {
    "gemId": "lightning_spire_trap",
    "name": "Lightning Spire Trap",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9MaWdodG5pbmdTcGlyZSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/749603c56d/LightningSpire.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Sever the Right Hand",
        "questId": "a3q3",
        "classes": [
          "Shadow"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Pestilent Strike": {
    "gemId": "pestilent_strike",
    "name": "Pestilent Strike",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9NYW1iYVN0cmlrZSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/64b7aaeb58/MambaStrike.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Sever the Right Hand",
        "questId": "a3q3",
        "classes": [
          "Shadow"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Pyroclast Mine": {
    "gemId": "pyroclast_mine",
    "name": "Pyroclast Mine",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9GaXJlTW9ydGFyQmFycmFnZU1pbmVTa2lsbEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/b12c5058d8/FireMortarBarrageMineSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Sever the Right Hand",
        "questId": "a3q3",
        "classes": [
          "Shadow"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Seismic Trap": {
    "gemId": "seismic_trap",
    "name": "Seismic Trap",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdWJ0ZXJyYW5lYW5UcmFwIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/b9e8e8a4ca/SubterraneanTrap.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Sever the Right Hand",
        "questId": "a3q3",
        "classes": [
          "Shadow"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Artillery Ballista": {
    "gemId": "artillery_ballista",
    "name": "Artillery Ballista",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Nb3J0YXJUb3RlbUJvd1NraWxsR2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/833609634b/MortarTotemBowSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Sever the Right Hand",
        "questId": "a3q3",
        "classes": [
          "Ranger"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Blast Rain": {
    "gemId": "blast_rain",
    "name": "Blast Rain",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9CbGFzdFJhaW5HZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/8ae8ea9b38/BlastRainGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Sever the Right Hand",
        "questId": "a3q3",
        "classes": [
          "Ranger",
          "Duelist"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Conflagration": {
    "gemId": "conflagration",
    "name": "Conflagration",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Db25mbGFncmF0aW9uU2tpbGxHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/5fa013145a/ConflagrationSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Sever the Right Hand",
        "questId": "a3q3",
        "classes": [
          "Ranger"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Explosive Concoction": {
    "gemId": "explosive_concoction",
    "name": "Explosive Concoction",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9FeHBsb3NpdmVGbGFza1NraWxsR2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/7a8b38230f/ExplosiveFlaskSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Sever the Right Hand",
        "questId": "a3q3",
        "classes": [
          "Ranger"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Scourge Arrow": {
    "gemId": "scourge_arrow",
    "name": "Scourge Arrow",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WaXJ1bGVudEFycm93IiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/5ba0718e13/VirulentArrow.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Sever the Right Hand",
        "questId": "a3q3",
        "classes": [
          "Ranger"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Storm Rain": {
    "gemId": "storm_rain",
    "name": "Storm Rain",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9QcmlzbWF0aWNSYWluIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/6cc639e4ad/PrismaticRain.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Sever the Right Hand",
        "questId": "a3q3",
        "classes": [
          "Ranger"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Thunderstorm": {
    "gemId": "thunderstorm",
    "name": "Thunderstorm",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9XaW5kc3Rvcm1Ta2lsbEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/82d8cd1884/WindstormSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Sever the Right Hand",
        "questId": "a3q3",
        "classes": [
          "Ranger",
          "Duelist",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Tornado Shot": {
    "gemId": "tornado_shot",
    "name": "Tornado Shot",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Ub3JuYWRvU2hvdCIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/2e19ba168e/TornadoShot.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Sever the Right Hand",
        "questId": "a3q3",
        "classes": [
          "Ranger",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Wild Strike": {
    "gemId": "wild_strike",
    "name": "Wild Strike",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9FbGVtZW50YWxTdHJpa2UiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/70f4065c55/ElementalStrike.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Sever the Right Hand",
        "questId": "a3q3",
        "classes": [
          "Ranger"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Bladestorm": {
    "gemId": "bladestorm",
    "name": "Bladestorm",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9CbGFkZXN0b3JtR2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/5e3cb62fd3/BladestormGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Sever the Right Hand",
        "questId": "a3q3",
        "classes": [
          "Duelist"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Cyclone": {
    "gemId": "cyclone",
    "name": "Cyclone",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9DeWNsb25lIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/6969ed6a0d/Cyclone.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Sever the Right Hand",
        "questId": "a3q3",
        "classes": [
          "Duelist",
          "Marauder",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Ice Crash": {
    "gemId": "ice_crash",
    "name": "Ice Crash",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9JY2VDcmFzaEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/10c826a1fe/IceCrashGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Sever the Right Hand",
        "questId": "a3q3",
        "classes": [
          "Duelist",
          "Marauder",
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Lancing Steel": {
    "gemId": "lancing_steel",
    "name": "Lancing Steel",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9MYW5jaW5nU3RlZWwiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/757c31e02b/LancingSteel.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Sever the Right Hand",
        "questId": "a3q3",
        "classes": [
          "Duelist"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Spectral Shield Throw": {
    "gemId": "spectral_shield_throw",
    "name": "Spectral Shield Throw",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9UaHJvd25TaGllbGQiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/b5078f4fa6/ThrownShield.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Sever the Right Hand",
        "questId": "a3q3",
        "classes": [
          "Duelist"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Earthquake": {
    "gemId": "earthquake",
    "name": "Earthquake",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9RdWFrZVNsYW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/61680c0c9c/QuakeSlam.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Sever the Right Hand",
        "questId": "a3q3",
        "classes": [
          "Marauder"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Rage Vortex": {
    "gemId": "rage_vortex",
    "name": "Rage Vortex",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9SYWdlVm9ydGV4IiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/449733def4/RageVortex.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Sever the Right Hand",
        "questId": "a3q3",
        "classes": [
          "Marauder"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Tectonic Slam": {
    "gemId": "tectonic_slam",
    "name": "Tectonic Slam",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9UZWN0b25pY1NsYW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/aa55470672/TectonicSlam.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Sever the Right Hand",
        "questId": "a3q3",
        "classes": [
          "Marauder",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Reap": {
    "gemId": "reap",
    "name": "Reap",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9CbG9vZHJlYXBHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/b2a913da04/BloodreapGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "quest",
        "questName": "Sever the Right Hand",
        "questId": "a3q3",
        "classes": [
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Bonechill Support": {
    "gemId": "bonechill_support",
    "name": "Bonechill Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0JvbmVDaGlsbFN1cHBvcnQiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/9aa30460fd/BoneChillSupport.png",
    "type": "support",
    "availability": [
      {
        "act": 4,
        "source": "quest",
        "questName": "The Eternal Nightmare",
        "questId": "a4q1",
        "classes": [
          "Witch",
          "Shadow",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Chain Support": {
    "gemId": "chain_support",
    "name": "Chain Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L2NoYWluIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/812e47f631/chain.png",
    "type": "support",
    "availability": [
      {
        "act": 4,
        "source": "quest",
        "questName": "The Eternal Nightmare",
        "questId": "a4q1",
        "classes": [
          "Witch",
          "Shadow",
          "Ranger",
          "Duelist",
          "Marauder",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Decay Support": {
    "gemId": "decay_support",
    "name": "Decay Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0RlY2F5IiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/a88201c7c2/Decay.png",
    "type": "support",
    "availability": [
      {
        "act": 4,
        "source": "quest",
        "questName": "The Eternal Nightmare",
        "questId": "a4q1",
        "classes": [
          "Witch",
          "Shadow",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Greater Multiple Projectiles Support": {
    "gemId": "greater_multiple_projectiles_support",
    "name": "Greater Multiple Projectiles Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0dyZWF0ZXJNdWx0aXBsZVByb2plY3RpbGVzIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/c157c4f1e9/GreaterMultipleProjectiles.png",
    "type": "support",
    "availability": [
      {
        "act": 4,
        "source": "quest",
        "questName": "The Eternal Nightmare",
        "questId": "a4q1",
        "classes": [
          "Witch",
          "Shadow",
          "Ranger",
          "Duelist",
          "Marauder",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Hex Bloom Support": {
    "gemId": "hex_bloom_support",
    "name": "Hex Bloom Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9IZXhTcHJlYWRpbmdTdXBwb3J0IiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/873fa8ef65/HexSpreadingSupport.png",
    "type": "support",
    "availability": [
      {
        "act": 4,
        "source": "quest",
        "questName": "The Eternal Nightmare",
        "questId": "a4q1",
        "classes": [
          "Witch"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Immolate Support": {
    "gemId": "immolate_support",
    "name": "Immolate Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0ltbW9sYXRlIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/af3f7bc354/Immolate.png",
    "type": "support",
    "availability": [
      {
        "act": 4,
        "source": "quest",
        "questName": "The Eternal Nightmare",
        "questId": "a4q1",
        "classes": [
          "Witch",
          "Shadow",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Increased Area of Effect Support": {
    "gemId": "increased_area_of_effect_support",
    "name": "Increased Area of Effect Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0luY3JlYXNlZEFPRSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/a4111d2154/IncreasedAOE.png",
    "type": "support",
    "availability": [
      {
        "act": 4,
        "source": "quest",
        "questName": "The Eternal Nightmare",
        "questId": "a4q1",
        "classes": [
          "Witch",
          "Shadow",
          "Ranger",
          "Duelist",
          "Marauder",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Multistrike Support": {
    "gemId": "multistrike_support",
    "name": "Multistrike Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L211bHRpcGxlYXR0YWNrcyIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/49bb71ab5f/multipleattacks.png",
    "type": "support",
    "availability": [
      {
        "act": 4,
        "source": "quest",
        "questName": "The Eternal Nightmare",
        "questId": "a4q1",
        "classes": [
          "Witch",
          "Shadow",
          "Ranger",
          "Duelist",
          "Marauder",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Spell Echo Support": {
    "gemId": "spell_echo_support",
    "name": "Spell Echo Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0VjaG8iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/1868afbf2e/Echo.png",
    "type": "support",
    "availability": [
      {
        "act": 4,
        "source": "quest",
        "questName": "The Eternal Nightmare",
        "questId": "a4q1",
        "classes": [
          "Witch",
          "Shadow",
          "Ranger",
          "Duelist",
          "Marauder",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Unleash Support": {
    "gemId": "unleash_support",
    "name": "Unleash Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1VubGVhc2hTdXBwb3J0IiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/9c92c88f3e/UnleashSupport.png",
    "type": "support",
    "availability": [
      {
        "act": 4,
        "source": "quest",
        "questName": "The Eternal Nightmare",
        "questId": "a4q1",
        "classes": [
          "Witch",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Barrage Support": {
    "gemId": "barrage_support",
    "name": "Barrage Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0dyZWVuQmFycmFnZVN1cHBvcnRHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/9c04b6b337/GreenBarrageSupportGem.png",
    "type": "support",
    "availability": [
      {
        "act": 4,
        "source": "quest",
        "questName": "The Eternal Nightmare",
        "questId": "a4q1",
        "classes": [
          "Shadow",
          "Ranger",
          "Duelist",
          "Marauder",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Cluster Traps Support": {
    "gemId": "cluster_traps_support",
    "name": "Cluster Traps Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0NsdXN0ZXJUcmFwIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/91000f9475/ClusterTrap.png",
    "type": "support",
    "availability": [
      {
        "act": 4,
        "source": "quest",
        "questName": "The Eternal Nightmare",
        "questId": "a4q1",
        "classes": [
          "Shadow"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Greater Volley Support": {
    "gemId": "greater_volley_support",
    "name": "Greater Volley Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0dyZWF0ZXJWb2xsZXlTdXBwb3J0IiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/bb821215f4/GreaterVolleySupport.png",
    "type": "support",
    "availability": [
      {
        "act": 4,
        "source": "quest",
        "questName": "The Eternal Nightmare",
        "questId": "a4q1",
        "classes": [
          "Shadow",
          "Ranger",
          "Duelist",
          "Marauder",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Minefield Support": {
    "gemId": "minefield_support",
    "name": "Minefield Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L01pbmVmaWVsZCIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/04b0f0d1e0/Minefield.png",
    "type": "support",
    "availability": [
      {
        "act": 4,
        "source": "quest",
        "questName": "The Eternal Nightmare",
        "questId": "a4q1",
        "classes": [
          "Shadow"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Returning Projectiles Support": {
    "gemId": "returning_projectiles_support",
    "name": "Returning Projectiles Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1JldHVyblByb2plY3RpbGVzIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/76e59b7e35/ReturnProjectiles.png",
    "type": "support",
    "availability": [
      {
        "act": 4,
        "source": "quest",
        "questName": "The Eternal Nightmare",
        "questId": "a4q1",
        "classes": [
          "Shadow",
          "Ranger",
          "Duelist",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vile Toxins Support": {
    "gemId": "vile_toxins_support",
    "name": "Vile Toxins Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1ZpbGVUb3hpbnMiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/f63c48d4b1/VileToxins.png",
    "type": "support",
    "availability": [
      {
        "act": 4,
        "source": "quest",
        "questName": "The Eternal Nightmare",
        "questId": "a4q1",
        "classes": [
          "Shadow"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Withering Touch Support": {
    "gemId": "withering_touch_support",
    "name": "Withering Touch Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1dpdGhlckdlbVN1cHBvcnQiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/214e5fcb53/WitherGemSupport.png",
    "type": "support",
    "availability": [
      {
        "act": 4,
        "source": "quest",
        "questName": "The Eternal Nightmare",
        "questId": "a4q1",
        "classes": [
          "Shadow",
          "Ranger"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Rupture Support": {
    "gemId": "rupture_support",
    "name": "Rupture Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1J1cHR1cmVTdXBwb3J0IiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/38a8e54b96/RuptureSupport.png",
    "type": "support",
    "availability": [
      {
        "act": 4,
        "source": "quest",
        "questName": "The Eternal Nightmare",
        "questId": "a4q1",
        "classes": [
          "Ranger"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Behead Support": {
    "gemId": "behead_support",
    "name": "Behead Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0V4ZWN1dGlvbmVyU3VwcG9ydEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/5a4440c4e7/ExecutionerSupportGem.png",
    "type": "support",
    "availability": [
      {
        "act": 4,
        "source": "quest",
        "questName": "The Eternal Nightmare",
        "questId": "a4q1",
        "classes": [
          "Duelist",
          "Marauder"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Fist of War Support": {
    "gemId": "fist_of_war_support",
    "name": "Fist of War Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0Zpc3RPZldhckdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/6ba67a3963/FistOfWarGem.png",
    "type": "support",
    "availability": [
      {
        "act": 4,
        "source": "quest",
        "questName": "The Eternal Nightmare",
        "questId": "a4q1",
        "classes": [
          "Duelist",
          "Marauder",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Trauma Support": {
    "gemId": "trauma_support",
    "name": "Trauma Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1RyYXVtYSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/f1642bf8e3/Trauma.png",
    "type": "support",
    "availability": [
      {
        "act": 4,
        "source": "quest",
        "questName": "The Eternal Nightmare",
        "questId": "a4q1",
        "classes": [
          "Duelist",
          "Marauder"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Brutality Support": {
    "gemId": "brutality_support",
    "name": "Brutality Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0JydXRhbGl0eSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/62f8d5318d/Brutality.png",
    "type": "support",
    "availability": [
      {
        "act": 4,
        "source": "quest",
        "questName": "The Eternal Nightmare",
        "questId": "a4q1",
        "classes": [
          "Marauder"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Eternal Blessing Support": {
    "gemId": "eternal_blessing_support",
    "name": "Eternal Blessing Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L01vcnRhbENvbnZpY3Rpb24iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/39ae65a638/MortalConviction.png",
    "type": "support",
    "availability": [
      {
        "act": 4,
        "source": "quest",
        "questName": "The Eternal Nightmare",
        "questId": "a4q1",
        "classes": [
          "Marauder"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Multiple Totems Support": {
    "gemId": "multiple_totems_support",
    "name": "Multiple Totems Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L011bHRpcGxlVG90ZW1zIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/dc8f032f0b/MultipleTotems.png",
    "type": "support",
    "availability": [
      {
        "act": 4,
        "source": "quest",
        "questName": "The Eternal Nightmare",
        "questId": "a4q1",
        "classes": [
          "Marauder",
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Overexertion Support": {
    "gemId": "overexertion_support",
    "name": "Overexertion Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L092ZXJleGVydGlvbldhcmNyeVN1cHBvcnQiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/2f39285834/OverexertionWarcrySupport.png",
    "type": "support",
    "availability": [
      {
        "act": 4,
        "source": "quest",
        "questName": "The Eternal Nightmare",
        "questId": "a4q1",
        "classes": [
          "Marauder"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Arcanist Brand": {
    "gemId": "arcanist_brand",
    "name": "Arcanist Brand",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9BcmNhbmlzdEJyYW5kR2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/b365952f18/ArcanistBrandGem.png",
    "type": "active",
    "availability": [
      {
        "act": 4,
        "source": "quest",
        "questName": "The Eternal Nightmare",
        "questId": "a4q1",
        "classes": [
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 38
  },
  "Frigid Bond Support": {
    "gemId": "frigid_bond_support",
    "name": "Frigid Bond Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0ZyaWdpZEJvbmQiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/e595841550/FrigidBond.png",
    "type": "support",
    "availability": [
      {
        "act": 4,
        "source": "quest",
        "questName": "The Eternal Nightmare",
        "questId": "a4q1",
        "classes": [
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Ignite Proliferation Support": {
    "gemId": "ignite_proliferation_support",
    "name": "Ignite Proliferation Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0lnbml0ZVByb2xpZmVyYXRpb24iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/e6a337b58f/IgniteProliferation.png",
    "type": "support",
    "availability": [
      {
        "act": 4,
        "source": "quest",
        "questName": "The Eternal Nightmare",
        "questId": "a4q1",
        "classes": [
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Spellblade Support": {
    "gemId": "spellblade_support",
    "name": "Spellblade Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1NwZWxsQmxhZGUiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/6f4a6cf751/SpellBlade.png",
    "type": "support",
    "availability": [
      {
        "act": 4,
        "source": "quest",
        "questName": "The Eternal Nightmare",
        "questId": "a4q1",
        "classes": [
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Frost Shield": {
    "gemId": "frost_shield",
    "name": "Frost Shield",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Gcm9zdEdsb2JlIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/c9d8957c73/FrostGlobe.png",
    "type": "active",
    "availability": [
      {
        "act": 4,
        "source": "quest",
        "questName": "Breaking the Seal",
        "questId": "a4q2",
        "classes": [
          "Witch",
          "Shadow",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 34
  },
  "Hydrosphere": {
    "gemId": "hydrosphere",
    "name": "Hydrosphere",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9IeWRyb3NwaGVyZSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/cf433a6596/Hydrosphere.png",
    "type": "active",
    "availability": [
      {
        "act": 4,
        "source": "quest",
        "questName": "Breaking the Seal",
        "questId": "a4q2",
        "classes": [
          "Witch",
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 34
  },
  "Sigil of Power": {
    "gemId": "sigil_of_power",
    "name": "Sigil of Power",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9DaXJjbGVvZlBvd2VyU2tpbGxHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/7b2960c51a/CircleofPowerSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 4,
        "source": "quest",
        "questName": "Breaking the Seal",
        "questId": "a4q2",
        "classes": [
          "Witch",
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 34
  },
  "Summon Carrion Golem": {
    "gemId": "summon_carrion_golem",
    "name": "Summon Carrion Golem",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdW1tb25DYXJyaW9uR29sZW1HZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/84d9986a34/SummonCarrionGolemGem.png",
    "type": "active",
    "availability": [
      {
        "act": 4,
        "source": "quest",
        "questName": "Breaking the Seal",
        "questId": "a4q2",
        "classes": [
          "Witch",
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 34
  },
  "Summon Chaos Golem": {
    "gemId": "summon_chaos_golem",
    "name": "Summon Chaos Golem",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9DaGFvc0VsZW1lbnRhbFN1bW1vbiIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/e863cad958/ChaosElementalSummon.png",
    "type": "active",
    "availability": [
      {
        "act": 4,
        "source": "quest",
        "questName": "Breaking the Seal",
        "questId": "a4q2",
        "classes": [
          "Witch",
          "Shadow",
          "Ranger",
          "Duelist",
          "Marauder",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 34
  },
  "Summon Flame Golem": {
    "gemId": "summon_flame_golem",
    "name": "Summon Flame Golem",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9GaXJlRWxlbWVudGFsU3VtbW9uIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/5d4c6fc5b4/FireElementalSummon.png",
    "type": "active",
    "availability": [
      {
        "act": 4,
        "source": "quest",
        "questName": "Breaking the Seal",
        "questId": "a4q2",
        "classes": [
          "Witch",
          "Shadow",
          "Ranger",
          "Duelist",
          "Marauder",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 34
  },
  "Summon Ice Golem": {
    "gemId": "summon_ice_golem",
    "name": "Summon Ice Golem",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9JY2VFbGVtZW50YWxTdW1tb24iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/d35062fbcd/IceElementalSummon.png",
    "type": "active",
    "availability": [
      {
        "act": 4,
        "source": "quest",
        "questName": "Breaking the Seal",
        "questId": "a4q2",
        "classes": [
          "Witch",
          "Shadow",
          "Ranger",
          "Duelist",
          "Marauder",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 34
  },
  "Summon Lightning Golem": {
    "gemId": "summon_lightning_golem",
    "name": "Summon Lightning Golem",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9MaWdodG5pbmdHb2xlbSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/4220d92d66/LightningGolem.png",
    "type": "active",
    "availability": [
      {
        "act": 4,
        "source": "quest",
        "questName": "Breaking the Seal",
        "questId": "a4q2",
        "classes": [
          "Witch",
          "Shadow",
          "Ranger",
          "Duelist",
          "Marauder",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 34
  },
  "Summon Stone Golem": {
    "gemId": "summon_stone_golem",
    "name": "Summon Stone Golem",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Sb2NrR29sZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/f0d237e67b/RockGolem.png",
    "type": "active",
    "availability": [
      {
        "act": 4,
        "source": "quest",
        "questName": "Breaking the Seal",
        "questId": "a4q2",
        "classes": [
          "Witch",
          "Shadow",
          "Ranger",
          "Duelist",
          "Marauder",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 34
  },
  "Void Sphere": {
    "gemId": "void_sphere",
    "name": "Void Sphere",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9CbGFja0hvbGUiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/8680619c44/BlackHole.png",
    "type": "active",
    "availability": [
      {
        "act": 4,
        "source": "quest",
        "questName": "Breaking the Seal",
        "questId": "a4q2",
        "classes": [
          "Witch",
          "Templar",
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 34
  },
  "Ambush": {
    "gemId": "ambush",
    "name": "Ambush",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9BbWJ1c2hTa2lsbEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/b8e64084d6/AmbushSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 4,
        "source": "quest",
        "questName": "Breaking the Seal",
        "questId": "a4q2",
        "classes": [
          "Shadow"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 34
  },
  "Temporal Rift": {
    "gemId": "temporal_rift",
    "name": "Temporal Rift",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9DaHJvbm9tYW5jZXIiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/ce3fb3cfe3/Chronomancer.png",
    "type": "active",
    "availability": [
      {
        "act": 4,
        "source": "quest",
        "questName": "Breaking the Seal",
        "questId": "a4q2",
        "classes": [
          "Shadow"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 34
  },
  "Tornado": {
    "gemId": "tornado",
    "name": "Tornado",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Ub3JuYWRvR2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/17ebe5873b/TornadoGem.png",
    "type": "active",
    "availability": [
      {
        "act": 4,
        "source": "quest",
        "questName": "Breaking the Seal",
        "questId": "a4q2",
        "classes": [
          "Shadow",
          "Ranger"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 34
  },
  "Snipe": {
    "gemId": "snipe",
    "name": "Snipe",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TbmlwZXJTa2lsbEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/dc97482a93/SniperSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 4,
        "source": "quest",
        "questName": "Breaking the Seal",
        "questId": "a4q2",
        "classes": [
          "Ranger"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 34
  },
  "Berserk": {
    "gemId": "berserk",
    "name": "Berserk",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9CZXNlcmtHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/3172413aee/BeserkGem.png",
    "type": "active",
    "availability": [
      {
        "act": 4,
        "source": "quest",
        "questName": "Breaking the Seal",
        "questId": "a4q2",
        "classes": [
          "Marauder"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 34
  },
  "Frozen Legion": {
    "gemId": "frozen_legion",
    "name": "Frozen Legion",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Gcm96ZW5MZWdpb25Ta2lsbEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/a81f249f21/FrozenLegionSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 4,
        "source": "quest",
        "questName": "Breaking the Seal",
        "questId": "a4q2",
        "classes": [
          "Templar"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 34
  },
  "Flame Link": {
    "gemId": "flame_link",
    "name": "Flame Link",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9GbGFtZUxpbmtHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/d1e642950c/FlameLinkGem.png",
    "type": "active",
    "availability": [
      {
        "act": 4,
        "source": "quest",
        "questName": "Breaking the Seal",
        "questId": "a4q2",
        "classes": [
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 34
  },
  "Intuitive Link": {
    "gemId": "intuitive_link",
    "name": "Intuitive Link",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9UcmlnZ2VyTGlua0dlbSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/ed83dc062b/TriggerLinkGem.png",
    "type": "active",
    "availability": [
      {
        "act": 4,
        "source": "quest",
        "questName": "Breaking the Seal",
        "questId": "a4q2",
        "classes": [
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 34
  },
  "Soul Link": {
    "gemId": "soul_link",
    "name": "Soul Link",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Tb3VsTGlua0dlbSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/79ef5c1211/SoulLinkGem.png",
    "type": "active",
    "availability": [
      {
        "act": 4,
        "source": "quest",
        "questName": "Breaking the Seal",
        "questId": "a4q2",
        "classes": [
          "Scion"
        ]
      },
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 34
  },
  "Absolution of Inspiring": {
    "gemId": "absolution_of_inspiring",
    "name": "Absolution of Inspiring",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9BYnNvbHV0aW9uQmxhc3RHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjV9XQ/d00d9ba741/AbsolutionBlastGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Animate Guardian": {
    "gemId": "animate_guardian",
    "name": "Animate Guardian",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9BbmltYXRlQXJtb3VyIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/825632a807/AnimateArmour.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Animate Guardian of Smiting": {
    "gemId": "animate_guardian_of_smiting",
    "name": "Animate Guardian of Smiting",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9BbmltYXRlQXJtb3VyIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsImdkIjo1fV0/65673dac47/AnimateArmour.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Animate Weapon": {
    "gemId": "animate_weapon",
    "name": "Animate Weapon",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9BbmltYXRlV2VhcG9uIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/88b5357c1c/AnimateWeapon.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 4
  },
  "Animate Weapon of Ranged Arms": {
    "gemId": "animate_weapon_of_ranged_arms",
    "name": "Animate Weapon of Ranged Arms",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9BbmltYXRlV2VhcG9uIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsImdkIjoxMH1d/728fce18fa/AnimateWeapon.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Animate Weapon of Self Reflection": {
    "gemId": "animate_weapon_of_self_reflection",
    "name": "Animate Weapon of Self Reflection",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9BbmltYXRlV2VhcG9uIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsImdkIjo5fV0/c8cafa8e6f/AnimateWeapon.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Arc of Oscillating": {
    "gemId": "arc_of_oscillating",
    "name": "Arc of Oscillating",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9BcmMiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjE0fV0/a70f06f791/Arc.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Arc of Surging": {
    "gemId": "arc_of_surging",
    "name": "Arc of Surging",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9BcmMiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjEzfV0/eb499c547e/Arc.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Armageddon Brand of Recall": {
    "gemId": "armageddon_brand_of_recall",
    "name": "Armageddon Brand of Recall",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Bcm1hZ2VkZG9uQnJhbmQiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjE0fV0/12dc5e4d94/ArmageddonBrand.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Armageddon Brand of Volatility": {
    "gemId": "armageddon_brand_of_volatility",
    "name": "Armageddon Brand of Volatility",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Bcm1hZ2VkZG9uQnJhbmQiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjEzfV0/ff35703ca1/ArmageddonBrand.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Artillery Ballista of Cross Strafe": {
    "gemId": "artillery_ballista_of_cross_strafe",
    "name": "Artillery Ballista of Cross Strafe",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Nb3J0YXJUb3RlbUJvd1NraWxsR2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsImdkIjo5fV0/7039bd9be9/MortarTotemBowSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Artillery Ballista of Focus Fire": {
    "gemId": "artillery_ballista_of_focus_fire",
    "name": "Artillery Ballista of Focus Fire",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Nb3J0YXJUb3RlbUJvd1NraWxsR2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsImdkIjoxMH1d/319335398e/MortarTotemBowSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Autoexertion": {
    "gemId": "autoexertion",
    "name": "Autoexertion",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9BdXRvQ2FzdEluc3RhbnRXYXJjcnkiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/ffc975c2b7/AutoCastInstantWarcry.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 24
  },
  "Automation": {
    "gemId": "automation",
    "name": "Automation",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9BdXRvQ2FzdEluc3RhbnRTa2lsbHMiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/ec5d94a83e/AutoCastInstantSkills.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 24
  },
  "Ball Lightning of Orbiting": {
    "gemId": "ball_lightning_of_orbiting",
    "name": "Ball Lightning of Orbiting",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9CYWxsTGlnaHRuaW5nIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsImdkIjoxM31d/b61314b6d0/BallLightning.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Ball Lightning of Static": {
    "gemId": "ball_lightning_of_static",
    "name": "Ball Lightning of Static",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9CYWxsTGlnaHRuaW5nIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsImdkIjoxNH1d/dacaea8e33/BallLightning.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Bane of Condemnation": {
    "gemId": "bane_of_condemnation",
    "name": "Bane of Condemnation",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9EYXJrUml0dWFsR2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsImdkIjoxM31d/c65d24377a/DarkRitualGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Barrage": {
    "gemId": "barrage",
    "name": "Barrage",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9CYXJyYWdlIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/8b4b4d2552/Barrage.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 12
  },
  "Barrage of Volley Fire": {
    "gemId": "barrage_of_volley_fire",
    "name": "Barrage of Volley Fire",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9CYXJyYWdlIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsImdkIjo5fV0/3cad97b913/Barrage.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Bear Trap of Skewers": {
    "gemId": "bear_trap_of_skewers",
    "name": "Bear Trap of Skewers",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9CZWFyVHJhcCIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6OX1d/e71db24214/BearTrap.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Blade Blast of Dagger Detonation": {
    "gemId": "blade_blast_of_dagger_detonation",
    "name": "Blade Blast of Dagger Detonation",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9CbGFkZUJ1cnN0IiwidyI6MSwiaCI6MSwic2NhbGUiOjEsImdkIjoxMH1d/04652b5c02/BladeBurst.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Blade Blast of Unloading": {
    "gemId": "blade_blast_of_unloading",
    "name": "Blade Blast of Unloading",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9CbGFkZUJ1cnN0IiwidyI6MSwiaCI6MSwic2NhbGUiOjEsImdkIjo5fV0/7b302e477a/BladeBurst.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 16
  },
  "Blade Flurry of Incision": {
    "gemId": "blade_flurry_of_incision",
    "name": "Blade Flurry of Incision",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9DaGFyZ2VkQXR0YWNrIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsImdkIjo5fV0/8099df35d6/ChargedAttack.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Blade Trap": {
    "gemId": "blade_trap",
    "name": "Blade Trap",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9CbGFkZVRyYXBTa2lsbEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/dee7aad991/BladeTrapSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 12
  },
  "Blade Trap of Greatswords": {
    "gemId": "blade_trap_of_greatswords",
    "name": "Blade Trap of Greatswords",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9CbGFkZVRyYXBTa2lsbEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6OX1d/ac220aa8cb/BladeTrapSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Blade Trap of Laceration": {
    "gemId": "blade_trap_of_laceration",
    "name": "Blade Trap of Laceration",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9CbGFkZVRyYXBTa2lsbEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6MTB9XQ/2611a82b34/BladeTrapSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Blade Vortex of the Scythe": {
    "gemId": "blade_vortex_of_the_scythe",
    "name": "Blade Vortex of the Scythe",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TcGlubmluZ0V0aGVyZWFsQmxhZGVzR2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsImdkIjo5fV0/3fe816b4af/SpinningEtherealBladesGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Bladefall of Impaling": {
    "gemId": "bladefall_of_impaling",
    "name": "Bladefall of Impaling",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9SYWluT2ZCbGFkZXMiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjEwfV0/49bf23bcb1/RainOfBlades.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Bladefall of Trarthus": {
    "gemId": "bladefall_of_trarthus",
    "name": "Bladefall of Trarthus",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9SYWluT2ZCbGFkZXMiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ3QiOnRydWV9XQ/92b0a3ac60/RainOfBlades.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Bladefall of Volleys": {
    "gemId": "bladefall_of_volleys",
    "name": "Bladefall of Volleys",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9SYWluT2ZCbGFkZXMiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjl9XQ/f604cb7cc9/RainOfBlades.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Bladestorm of Uncertainty": {
    "gemId": "bladestorm_of_uncertainty",
    "name": "Bladestorm of Uncertainty",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9CbGFkZXN0b3JtR2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsImdkIjo1fV0/3305a19567/BladestormGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Blast Rain of Trarthus": {
    "gemId": "blast_rain_of_trarthus",
    "name": "Blast Rain of Trarthus",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9CbGFzdFJhaW5HZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ3QiOnRydWV9XQ/bd0287a3be/BlastRainGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Blight of Atrophy": {
    "gemId": "blight_of_atrophy",
    "name": "Blight of Atrophy",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9CbGlnaHRHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjE0fV0/c6d2731ddb/BlightGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Blight of Contagion": {
    "gemId": "blight_of_contagion",
    "name": "Blight of Contagion",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9CbGlnaHRHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjEzfV0/74d16034f8/BlightGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Blink Arrow of Bombarding Clones": {
    "gemId": "blink_arrow_of_bombarding_clones",
    "name": "Blink Arrow of Bombarding Clones",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9CbGlua0Fycm93IiwidyI6MSwiaCI6MSwic2NhbGUiOjEsImdkIjo5fV0/98192f7c10/BlinkArrow.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Blink Arrow of Prismatic Clones": {
    "gemId": "blink_arrow_of_prismatic_clones",
    "name": "Blink Arrow of Prismatic Clones",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9CbGlua0Fycm93IiwidyI6MSwiaCI6MSwic2NhbGUiOjEsImdkIjoxMH1d/716b9cebef/BlinkArrow.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Bodyswap of Sacrifice": {
    "gemId": "bodyswap_of_sacrifice",
    "name": "Bodyswap of Sacrifice",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Db3Jwc2VXYXJwIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsImdkIjoxM31d/1a05887b28/CorpseWarp.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Bone Offering": {
    "gemId": "bone_offering",
    "name": "Bone Offering",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Cb25lT2ZmZXJpbmciLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/56bfbd6835/BoneOffering.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 12
  },
  "Boneshatter": {
    "gemId": "boneshatter",
    "name": "Boneshatter",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Cb25lc2hhdHRlclNraWxsR2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/d2b3689b1c/BoneshatterSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Boneshatter of Carnage": {
    "gemId": "boneshatter_of_carnage",
    "name": "Boneshatter of Carnage",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Cb25lc2hhdHRlclNraWxsR2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsImdkIjo2fV0/de9498b11b/BoneshatterSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Boneshatter of Complex Trauma": {
    "gemId": "boneshatter_of_complex_trauma",
    "name": "Boneshatter of Complex Trauma",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Cb25lc2hhdHRlclNraWxsR2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsImdkIjo1fV0/881022f834/BoneshatterSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Burning Arrow": {
    "gemId": "burning_arrow",
    "name": "Burning Arrow",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9CdXJuaW5nQXJyb3ciLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/a254cbdcb2/BurningArrow.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Burning Arrow of Vigour": {
    "gemId": "burning_arrow_of_vigour",
    "name": "Burning Arrow of Vigour",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9CdXJuaW5nQXJyb3ciLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjl9XQ/e1638b35dc/BurningArrow.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Caustic Arrow of Poison": {
    "gemId": "caustic_arrow_of_poison",
    "name": "Caustic Arrow of Poison",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Qb2lzb25BcnJvdyIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6OX1d/a8fe13d1a6/PoisonArrow.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Chain Hook of Trarthus": {
    "gemId": "chain_hook_of_trarthus",
    "name": "Chain Hook of Trarthus",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9DaGFpblN0cmlrZUdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJndCI6dHJ1ZX1d/46b9a12655/ChainStrikeGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Cleave of Rage": {
    "gemId": "cleave_of_rage",
    "name": "Cleave of Rage",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9DbGVhdmUiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjV9XQ/48d223a640/Cleave.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Cold Snap of Power": {
    "gemId": "cold_snap_of_power",
    "name": "Cold Snap of Power",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Db2xkU25hcCIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6MTN9XQ/1dab8db034/ColdSnap.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Consecrated Path of Endurance": {
    "gemId": "consecrated_path_of_endurance",
    "name": "Consecrated Path of Endurance",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Ib2x5UGF0aEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6NX1d/5474e7b0fd/HolyPathGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Contagion of Subsiding": {
    "gemId": "contagion_of_subsiding",
    "name": "Contagion of Subsiding",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Db250YWdpb25HZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjEzfV0/4534bc8660/ContagionGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Contagion of Transference": {
    "gemId": "contagion_of_transference",
    "name": "Contagion of Transference",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Db250YWdpb25HZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjE0fV0/2681eccd19/ContagionGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Conversion Trap": {
    "gemId": "conversion_trap",
    "name": "Conversion Trap",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Db252ZXJzaW9uVHJhcCIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/8da2b2bfe3/ConversionTrap.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 4
  },
  "Convocation": {
    "gemId": "convocation",
    "name": "Convocation",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Db252b2NhdGlvbldoaXRlIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/b6e7d44c90/ConvocationWhite.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 31
  },
  "Crackling Lance of Branching": {
    "gemId": "crackling_lance_of_branching",
    "name": "Crackling Lance of Branching",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9EaXNlbnRlZ3JhdGVHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjEzfV0/c7d53f959b/DisentegrateGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Crackling Lance of Disintegration": {
    "gemId": "crackling_lance_of_disintegration",
    "name": "Crackling Lance of Disintegration",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9EaXNlbnRlZ3JhdGVHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjE0fV0/0e342c3036/DisentegrateGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Cremation of Exhuming": {
    "gemId": "cremation_of_exhuming",
    "name": "Cremation of Exhuming",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Db3Jwc2VFcnVwdGlvbiIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6OX1d/3fcacffdca/CorpseEruption.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Cremation of the Volcano": {
    "gemId": "cremation_of_the_volcano",
    "name": "Cremation of the Volcano",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Db3Jwc2VFcnVwdGlvbiIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6MTB9XQ/3032c6861b/CorpseEruption.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Cyclone of Tumult": {
    "gemId": "cyclone_of_tumult",
    "name": "Cyclone of Tumult",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9DeWNsb25lIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsImdkIjo5fV0/c2e959cfba/Cyclone.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Dark Pact": {
    "gemId": "dark_pact",
    "name": "Dark Pact",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Ta2VsZXRhbENoYWlucyIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/c6d86dd2b0/SkeletalChains.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Dark Pact of Trarthus": {
    "gemId": "dark_pact_of_trarthus",
    "name": "Dark Pact of Trarthus",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Ta2VsZXRhbENoYWlucyIsInciOjEsImgiOjEsInNjYWxlIjoxLCJndCI6dHJ1ZX1d/c287db047a/SkeletalChains.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Destructive Link": {
    "gemId": "destructive_link",
    "name": "Destructive Link",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Dcml0aWNhbExpbmtHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/7d9090dbef/CriticalLinkGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 34
  },
  "Detonate Dead of Chain Reaction": {
    "gemId": "detonate_dead_of_chain_reaction",
    "name": "Detonate Dead of Chain Reaction",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9EZXRvbmF0ZURlYWQiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjEwfV0/e29c99d1a1/DetonateDead.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Detonate Dead of Scavenging": {
    "gemId": "detonate_dead_of_scavenging",
    "name": "Detonate Dead of Scavenging",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9EZXRvbmF0ZURlYWQiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjl9XQ/ce6c88958c/DetonateDead.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Detonate Mines": {
    "gemId": "detonate_mines",
    "name": "Detonate Mines",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9EZXRvbmF0ZU1pbmVzIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/9f863ba7ae/DetonateMines.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 8
  },
  "Devouring Totem": {
    "gemId": "devouring_totem",
    "name": "Devouring Totem",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9EZXZvdXJpbmdUb3RlbSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/c51be24ef9/DevouringTotem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 4
  },
  "Discharge": {
    "gemId": "discharge",
    "name": "Discharge",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9EaXNjaGFyZ2UiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/cbbb607f6c/Discharge.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Discharge of Misery": {
    "gemId": "discharge_of_misery",
    "name": "Discharge of Misery",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9EaXNjaGFyZ2UiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjEzfV0/7cdd0e61a1/Discharge.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Divine Ire of Disintegration": {
    "gemId": "divine_ire_of_disintegration",
    "name": "Divine Ire of Disintegration",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9EaXZpbmVUZW1wZXN0IiwidyI6MSwiaCI6MSwic2NhbGUiOjEsImdkIjoxNH1d/29f1a5c604/DivineTempest.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Divine Ire of Holy Lightning": {
    "gemId": "divine_ire_of_holy_lightning",
    "name": "Divine Ire of Holy Lightning",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9EaXZpbmVUZW1wZXN0IiwidyI6MSwiaCI6MSwic2NhbGUiOjEsImdkIjoxM31d/ef06110c42/DivineTempest.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Dominating Blow of Inspiring": {
    "gemId": "dominating_blow_of_inspiring",
    "name": "Dominating Blow of Inspiring",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Eb21pbmF0aW5nQmxvdyIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6NX1d/3cc6aea460/DominatingBlow.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Double Strike": {
    "gemId": "double_strike",
    "name": "Double Strike",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Eb3VibGVTdHJpa2UiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/d2864a8617/DoubleStrike.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Double Strike of Impaling": {
    "gemId": "double_strike_of_impaling",
    "name": "Double Strike of Impaling",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Eb3VibGVTdHJpa2UiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjl9XQ/e0c9064ba9/DoubleStrike.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Double Strike of Momentum": {
    "gemId": "double_strike_of_momentum",
    "name": "Double Strike of Momentum",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Eb3VibGVTdHJpa2UiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjEwfV0/056ab66fc5/DoubleStrike.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Dual Strike": {
    "gemId": "dual_strike",
    "name": "Dual Strike",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9EdWFsU3RyaWtlIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/656ab2fb9f/DualStrike.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Dual Strike of Ambidexterity": {
    "gemId": "dual_strike_of_ambidexterity",
    "name": "Dual Strike of Ambidexterity",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9EdWFsU3RyaWtlIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsImdkIjo5fV0/789379cc39/DualStrike.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Earthquake of Amplification": {
    "gemId": "earthquake_of_amplification",
    "name": "Earthquake of Amplification",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9RdWFrZVNsYW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjV9XQ/fd9da35922/QuakeSlam.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Earthshatter of Fragility": {
    "gemId": "earthshatter_of_fragility",
    "name": "Earthshatter of Fragility",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TcGlrZVNsYW1HZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjV9XQ/719e28e8b7/SpikeSlamGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Earthshatter of Prominence": {
    "gemId": "earthshatter_of_prominence",
    "name": "Earthshatter of Prominence",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TcGlrZVNsYW1HZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjZ9XQ/7d3bf54abd/SpikeSlamGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Elemental Hit of the Spectrum": {
    "gemId": "elemental_hit_of_the_spectrum",
    "name": "Elemental Hit of the Spectrum",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9FbGVtZW50YWxoaXQiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjl9XQ/00d78f19d4/Elementalhit.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Energy Blade": {
    "gemId": "energy_blade",
    "name": "Energy Blade",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdG9ybUJsYWRlR2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/aa45718a55/StormBladeGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 24
  },
  "Essence Drain of Desperation": {
    "gemId": "essence_drain_of_desperation",
    "name": "Essence Drain of Desperation",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TaXBob25HZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjEzfV0/63377d297a/SiphonGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Essence Drain of Wickedness": {
    "gemId": "essence_drain_of_wickedness",
    "name": "Essence Drain of Wickedness",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TaXBob25HZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjE0fV0/377468f380/SiphonGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Ethereal Knives of Lingering Blades": {
    "gemId": "ethereal_knives_of_lingering_blades",
    "name": "Ethereal Knives of Lingering Blades",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9FdGhlcmVhbEtuaXZlcyIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6OX1d/2f04083038/EtherealKnives.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Ethereal Knives of the Massacre": {
    "gemId": "ethereal_knives_of_the_massacre",
    "name": "Ethereal Knives of the Massacre",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9FdGhlcmVhbEtuaXZlcyIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6MTB9XQ/b708279dd5/EtherealKnives.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Explosive Arrow": {
    "gemId": "explosive_arrow",
    "name": "Explosive Arrow",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9FeHBsb3NpdmVBcnJvdyIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/ba64eb9241/ExplosiveArrow.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Explosive Concoction of Destruction": {
    "gemId": "explosive_concoction_of_destruction",
    "name": "Explosive Concoction of Destruction",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9FeHBsb3NpdmVGbGFza1NraWxsR2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsImdkIjo5fV0/8d3288a261/ExplosiveFlaskSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Explosive Trap of Magnitude": {
    "gemId": "explosive_trap_of_magnitude",
    "name": "Explosive Trap of Magnitude",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TaHJhcG5lbFRyYXAiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjEwfV0/d0bf7f4688/ShrapnelTrap.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Explosive Trap of Shrapnel": {
    "gemId": "explosive_trap_of_shrapnel",
    "name": "Explosive Trap of Shrapnel",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TaHJhcG5lbFRyYXAiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjl9XQ/013168ae27/ShrapnelTrap.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Exsanguinate": {
    "gemId": "exsanguinate",
    "name": "Exsanguinate",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9CbG9vZFRlbmRyaWxzU2tpbGxHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/8e4ee17442/BloodTendrilsSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 12
  },
  "Exsanguinate of Transmission": {
    "gemId": "exsanguinate_of_transmission",
    "name": "Exsanguinate of Transmission",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9CbG9vZFRlbmRyaWxzU2tpbGxHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjV9XQ/8f6e1aa8be/BloodTendrilsSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Eye of Winter of Finality": {
    "gemId": "eye_of_winter_of_finality",
    "name": "Eye of Winter of Finality",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Gcm96ZW5TcGhlcmVTa2lsbEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6MTN9XQ/5a6f36fe20/FrozenSphereSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Eye of Winter of Transience": {
    "gemId": "eye_of_winter_of_transience",
    "name": "Eye of Winter of Transience",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Gcm96ZW5TcGhlcmVTa2lsbEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6MTR9XQ/0da0a5b41b/FrozenSphereSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Fire Trap of Blasting": {
    "gemId": "fire_trap_of_blasting",
    "name": "Fire Trap of Blasting",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9GaXJlVHJhcCIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6OX1d/b4a580c3cb/FireTrap.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Fireball": {
    "gemId": "fireball",
    "name": "Fireball",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9GaXJlYmFsbCIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/5460095431/Fireball.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Firestorm of Meteors": {
    "gemId": "firestorm_of_meteors",
    "name": "Firestorm of Meteors",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9GaXJlc3Rvcm0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjEzfV0/63124fa60c/Firestorm.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Firestorm of Pelting": {
    "gemId": "firestorm_of_pelting",
    "name": "Firestorm of Pelting",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9GaXJlc3Rvcm0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjE0fV0/ac42f6b194/Firestorm.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Flame Dash of Return": {
    "gemId": "flame_dash_of_return",
    "name": "Flame Dash of Return",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9GbGFtZURhc2giLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjE0fV0/e6b9e5df02/FlameDash.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Flame Surge": {
    "gemId": "flame_surge",
    "name": "Flame Surge",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9GbGFtZXdoaXAiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/73a74427e7/Flamewhip.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 12
  },
  "Flame Surge of Combusting": {
    "gemId": "flame_surge_of_combusting",
    "name": "Flame Surge of Combusting",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9GbGFtZXdoaXAiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjEzfV0/2d4a7d80c5/Flamewhip.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Flameblast of Celerity": {
    "gemId": "flameblast_of_celerity",
    "name": "Flameblast of Celerity",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9DaGFyZ2VkQmxhc3QiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjEzfV0/e2efcceaa3/ChargedBlast.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Flameblast of Contraction": {
    "gemId": "flameblast_of_contraction",
    "name": "Flameblast of Contraction",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9DaGFyZ2VkQmxhc3QiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjE0fV0/02d446cfdb/ChargedBlast.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Flicker Strike": {
    "gemId": "flicker_strike",
    "name": "Flicker Strike",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9GbGlja2VyU3RyaWtlIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/57ce9eec7e/FlickerStrike.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 10
  },
  "Flicker Strike of Power": {
    "gemId": "flicker_strike_of_power",
    "name": "Flicker Strike of Power",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9GbGlja2VyU3RyaWtlIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsImdkIjo5fV0/eefb04528a/FlickerStrike.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Forbidden Rite": {
    "gemId": "forbidden_rite",
    "name": "Forbidden Rite",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Tb3VsZmVhc3RHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/ccd4f76a04/SoulfeastGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 16
  },
  "Forbidden Rite of Soul Sacrifice": {
    "gemId": "forbidden_rite_of_soul_sacrifice",
    "name": "Forbidden Rite of Soul Sacrifice",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Tb3VsZmVhc3RHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjEzfV0/9209c2ea6e/SoulfeastGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Frenzy of Onslaught": {
    "gemId": "frenzy_of_onslaught",
    "name": "Frenzy of Onslaught",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9GcmVuenkiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjl9XQ/c087dc0ba2/Frenzy.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Frost Blades of Katabasis": {
    "gemId": "frost_blades_of_katabasis",
    "name": "Frost Blades of Katabasis",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9JY2VTdHJpa2UiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjl9XQ/c9324f1032/IceStrike.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Frost Bomb of Forthcoming": {
    "gemId": "frost_bomb_of_forthcoming",
    "name": "Frost Bomb of Forthcoming",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Gcm9zdEJvbWIiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjE0fV0/1eb63730d3/FrostBomb.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Frost Bomb of Instability": {
    "gemId": "frost_bomb_of_instability",
    "name": "Frost Bomb of Instability",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Gcm9zdEJvbWIiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjEzfV0/158322e3c6/FrostBomb.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Frost Wall": {
    "gemId": "frost_wall",
    "name": "Frost Wall",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Gcm9zdFdhbGwiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/455d201c66/FrostWall.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 4
  },
  "Frostblink of Wintry Blast": {
    "gemId": "frostblink_of_wintry_blast",
    "name": "Frostblink of Wintry Blast",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Gcm9zdGJsaW5rU2tpbGxHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjEzfV0/e6977ed1a4/FrostblinkSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Frozen Legion of Rallying": {
    "gemId": "frozen_legion_of_rallying",
    "name": "Frozen Legion of Rallying",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Gcm96ZW5MZWdpb25Ta2lsbEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6NX1d/32b9a066fb/FrozenLegionSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Galvanic Arrow of Energy": {
    "gemId": "galvanic_arrow_of_energy",
    "name": "Galvanic Arrow of Energy",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TaHJhcG5lbFNob3QiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjl9XQ/c7cea34a8c/ShrapnelShot.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Galvanic Arrow of Surging": {
    "gemId": "galvanic_arrow_of_surging",
    "name": "Galvanic Arrow of Surging",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TaHJhcG5lbFNob3QiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjEwfV0/52156cae29/ShrapnelShot.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Galvanic Field of Intensity": {
    "gemId": "galvanic_field_of_intensity",
    "name": "Galvanic Field of Intensity",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9HYWx2YW5pY0ZpZWxkU2tpbGxHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjEzfV0/cd15bd11a6/GalvanicFieldSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Glacial Cascade of the Fissure": {
    "gemId": "glacial_cascade_of_the_fissure",
    "name": "Glacial Cascade of the Fissure",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9VcGhlYXZhbCIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6MTN9XQ/84a7302fa4/Upheaval.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Glacial Hammer": {
    "gemId": "glacial_hammer",
    "name": "Glacial Hammer",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9HbGFjaWFsSGFtbWVyIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/982000b6af/GlacialHammer.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Glacial Hammer of Shattering": {
    "gemId": "glacial_hammer_of_shattering",
    "name": "Glacial Hammer of Shattering",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9HbGFjaWFsSGFtbWVyIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsImdkIjo1fV0/6299d455c0/GlacialHammer.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Ground Slam of Earthshaking": {
    "gemId": "ground_slam_of_earthshaking",
    "name": "Ground Slam of Earthshaking",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Hcm91bmRzbGFtIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsImdkIjo1fV0/eb48a25784/Groundslam.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Haste": {
    "gemId": "haste",
    "name": "Haste",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9IYXN0ZSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/e0a8c148fc/Haste.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 24
  },
  "Heavy Strike": {
    "gemId": "heavy_strike",
    "name": "Heavy Strike",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9IZWF2eVN0cmlrZSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/d42c7dbd54/HeavyStrike.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Heavy Strike of Trarthus": {
    "gemId": "heavy_strike_of_trarthus",
    "name": "Heavy Strike of Trarthus",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9IZWF2eVN0cmlrZSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJndCI6dHJ1ZX1d/06d94c8603/HeavyStrike.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Hexblast of Contradiction": {
    "gemId": "hexblast_of_contradiction",
    "name": "Hexblast of Contradiction",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Eb29tQmxhc3RTa2lsbEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6MTN9XQ/5fcb8ae77b/DoomBlastSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Hexblast of Havoc": {
    "gemId": "hexblast_of_havoc",
    "name": "Hexblast of Havoc",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Eb29tQmxhc3RTa2lsbEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6MTR9XQ/e053e2a437/DoomBlastSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Holy Flame Totem of Ire": {
    "gemId": "holy_flame_totem_of_ire",
    "name": "Holy Flame Totem of Ire",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9GbGFtZVRvdGVtIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsImdkIjo1fV0/34273a491a/FlameTotem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Ice Crash of Cadence": {
    "gemId": "ice_crash_of_cadence",
    "name": "Ice Crash of Cadence",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9JY2VDcmFzaEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6NX1d/6696511683/IceCrashGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Ice Nova of Deep Freeze": {
    "gemId": "ice_nova_of_deep_freeze",
    "name": "Ice Nova of Deep Freeze",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9JY2VOb3ZhIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsImdkIjoxNH1d/ae240ae12b/IceNova.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Ice Nova of Frostbolts": {
    "gemId": "ice_nova_of_frostbolts",
    "name": "Ice Nova of Frostbolts",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9JY2VOb3ZhIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsImdkIjoxM31d/22ca4fa2fa/IceNova.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Ice Shot of Penetration": {
    "gemId": "ice_shot_of_penetration",
    "name": "Ice Shot of Penetration",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9JY2VTaG90IiwidyI6MSwiaCI6MSwic2NhbGUiOjEsImdkIjo5fV0/2c87d9084f/IceShot.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Ice Spear": {
    "gemId": "ice_spear",
    "name": "Ice Spear",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9JY2VTcGVhciIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/1fd37590ac/IceSpear.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 12
  },
  "Ice Spear of Splitting": {
    "gemId": "ice_spear_of_splitting",
    "name": "Ice Spear of Splitting",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9JY2VTcGVhciIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6MTN9XQ/1cd4d303ae/IceSpear.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Ice Trap": {
    "gemId": "ice_trap",
    "name": "Ice Trap",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9JY2VUcmFwUnVuZSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/907319c43a/IceTrapRune.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Ice Trap of Hollowness": {
    "gemId": "ice_trap_of_hollowness",
    "name": "Ice Trap of Hollowness",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9JY2VUcmFwUnVuZSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6OX1d/79f9d4f61c/IceTrapRune.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Icicle Mine of Fanning": {
    "gemId": "icicle_mine_of_fanning",
    "name": "Icicle Mine of Fanning",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Db2xkUHJvamVjdGlsZU1pbmVTa2lsbEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6MTN9XQ/1a0b277e6f/ColdProjectileMineSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Icicle Mine of Sabotage": {
    "gemId": "icicle_mine_of_sabotage",
    "name": "Icicle Mine of Sabotage",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Db2xkUHJvamVjdGlsZU1pbmVTa2lsbEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6MTR9XQ/13ffcaec85/ColdProjectileMineSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Immortal Call": {
    "gemId": "immortal_call",
    "name": "Immortal Call",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9JbW1vcnRhbENhbGwiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/a88b3eb5d4/ImmortalCall.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 34
  },
  "Incinerate": {
    "gemId": "incinerate",
    "name": "Incinerate",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9GbGFtZXRocm93ZXIiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/8266e1aebc/Flamethrower.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 12
  },
  "Incinerate of Expanse": {
    "gemId": "incinerate_of_expanse",
    "name": "Incinerate of Expanse",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9GbGFtZXRocm93ZXIiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjEzfV0/35d6eb7cf1/Flamethrower.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Incinerate of Venting": {
    "gemId": "incinerate_of_venting",
    "name": "Incinerate of Venting",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9GbGFtZXRocm93ZXIiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjE0fV0/072e37882c/Flamethrower.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Infernal Blow of Immolation": {
    "gemId": "infernal_blow_of_immolation",
    "name": "Infernal Blow of Immolation",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9JbmZlcm5hbEJsb3ciLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjV9XQ/e5ace170af/InfernalBlow.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Kinetic Blast of Clustering": {
    "gemId": "kinetic_blast_of_clustering",
    "name": "Kinetic Blast of Clustering",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9DbHVzdGVyQnVyc3QiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjEzfV0/4fcc032863/ClusterBurst.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Kinetic Bolt of Fragmentation": {
    "gemId": "kinetic_bolt_of_fragmentation",
    "name": "Kinetic Bolt of Fragmentation",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9aaWdaYWdXYW5kU2tpbGwiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjEzfV0/8c92beaa2c/ZigZagWandSkill.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Kinetic Fusillade": {
    "gemId": "kinetic_fusillade",
    "name": "Kinetic Fusillade",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9LaW5ldGljRnVsbGlzYWRlU2tpbGxHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/78f8aa0e70/KineticFullisadeSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 12
  },
  "Kinetic Rain of Impact": {
    "gemId": "kinetic_rain_of_impact",
    "name": "Kinetic Rain of Impact",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9LaW5ldGljUmFpblNraWxsR2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsImdkIjoxM31d/5a555ab9ac/KineticRainSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Lacerate of Butchering": {
    "gemId": "lacerate_of_butchering",
    "name": "Lacerate of Butchering",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Eb3VibGVTbGFzaCIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6OX1d/8440460326/DoubleSlash.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Lacerate of Haemorrhage": {
    "gemId": "lacerate_of_haemorrhage",
    "name": "Lacerate of Haemorrhage",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Eb3VibGVTbGFzaCIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6MTB9XQ/931e532347/DoubleSlash.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Lancing Steel of Spraying": {
    "gemId": "lancing_steel_of_spraying",
    "name": "Lancing Steel of Spraying",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9MYW5jaW5nU3RlZWwiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjl9XQ/f755bdcf2c/LancingSteel.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Leap Slam of Groundbreaking": {
    "gemId": "leap_slam_of_groundbreaking",
    "name": "Leap Slam of Groundbreaking",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9MZWFwU2xhbSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6NX1d/9b42ed4bfc/LeapSlam.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Lightning Arrow of Electrocution": {
    "gemId": "lightning_arrow_of_electrocution",
    "name": "Lightning Arrow of Electrocution",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9MaWdodG5pbmdBcnJvdyIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6OX1d/3e146857f2/LightningArrow.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Lightning Conduit of the Heavens": {
    "gemId": "lightning_conduit_of_the_heavens",
    "name": "Lightning Conduit of the Heavens",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9FbmVyZ3lSZWxlYXNlU2tpbGxHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjEzfV0/df017c2286/EnergyReleaseSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Lightning Spire Trap of Overloading": {
    "gemId": "lightning_spire_trap_of_overloading",
    "name": "Lightning Spire Trap of Overloading",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9MaWdodG5pbmdTcGlyZSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6MTR9XQ/a565caace5/LightningSpire.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Lightning Spire Trap of Zapping": {
    "gemId": "lightning_spire_trap_of_zapping",
    "name": "Lightning Spire Trap of Zapping",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9MaWdodG5pbmdTcGlyZSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6MTN9XQ/3c2674f634/LightningSpire.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Lightning Strike of Arcing": {
    "gemId": "lightning_strike_of_arcing",
    "name": "Lightning Strike of Arcing",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9MaWdodG5pbmdTdHJpa2UiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjl9XQ/b466cc29d6/LightningStrike.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Lightning Tendrils of Eccentricity": {
    "gemId": "lightning_tendrils_of_eccentricity",
    "name": "Lightning Tendrils of Eccentricity",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9MaWdodGVuaW5nVG91Y2giLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjEzfV0/03796ed741/LighteningTouch.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Lightning Tendrils of Escalation": {
    "gemId": "lightning_tendrils_of_escalation",
    "name": "Lightning Tendrils of Escalation",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9MaWdodGVuaW5nVG91Y2giLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjE0fV0/5bce26a397/LighteningTouch.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Lightning Trap of Sparking": {
    "gemId": "lightning_trap_of_sparking",
    "name": "Lightning Trap of Sparking",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9MaWdodG5pbmdUcmFwIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsImdkIjoxM31d/a07a38d411/LightningTrap.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Mirror Arrow": {
    "gemId": "mirror_arrow",
    "name": "Mirror Arrow",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9NaXJyb3JBcnJvdyIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/2c76b112a2/MirrorArrow.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 10
  },
  "Mirror Arrow of Bombarding Clones": {
    "gemId": "mirror_arrow_of_bombarding_clones",
    "name": "Mirror Arrow of Bombarding Clones",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9NaXJyb3JBcnJvdyIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6OX1d/33e5e2d0d5/MirrorArrow.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Mirror Arrow of Prismatic Clones": {
    "gemId": "mirror_arrow_of_prismatic_clones",
    "name": "Mirror Arrow of Prismatic Clones",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9NaXJyb3JBcnJvdyIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6MTB9XQ/cb537f28a3/MirrorArrow.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Molten Strike of the Zenith": {
    "gemId": "molten_strike_of_the_zenith",
    "name": "Molten Strike of the Zenith",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Nb2x0ZW5TdHJpa2UiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjV9XQ/b3e2ef9d6c/MoltenStrike.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Penance Brand of Conduction": {
    "gemId": "penance_brand_of_conduction",
    "name": "Penance Brand of Conduction",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9QZW5hbmNlQnJhbmRHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjE0fV0/a5c492a55a/PenanceBrandGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Penance Brand of Dissipation": {
    "gemId": "penance_brand_of_dissipation",
    "name": "Penance Brand of Dissipation",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9QZW5hbmNlQnJhbmRHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjEzfV0/a0d9631880/PenanceBrandGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Perforate of Bloodshed": {
    "gemId": "perforate_of_bloodshed",
    "name": "Perforate of Bloodshed",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9CbG9vZFNhbmRTcGVhcnNTa2lsbEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6Nn1d/a677bc0c97/BloodSandSpearsSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Perforate of Duality": {
    "gemId": "perforate_of_duality",
    "name": "Perforate of Duality",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9CbG9vZFNhbmRTcGVhcnNTa2lsbEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6NX1d/87d5f52ec4/BloodSandSpearsSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Phase Run": {
    "gemId": "phase_run",
    "name": "Phase Run",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9QaGFzZVJ1biIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/b4c9b05661/PhaseRun.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 34
  },
  "Poisonous Concoction of Bouncing": {
    "gemId": "poisonous_concoction_of_bouncing",
    "name": "Poisonous Concoction of Bouncing",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Qb2lzb25vdXNDb25jb2N0aW9uIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsImdkIjo5fV0/125fe1e7b6/PoisonousConcoction.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Portal": {
    "gemId": "portal",
    "name": "Portal",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Qb3J0YWwiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/9afa7db328/Portal.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 10
  },
  "Power Siphon": {
    "gemId": "power_siphon",
    "name": "Power Siphon",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Qb3dlclNpcGhvbiIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/4cb2c0df9d/PowerSiphon.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 12
  },
  "Power Siphon of the Archmage": {
    "gemId": "power_siphon_of_the_archmage",
    "name": "Power Siphon of the Archmage",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Qb3dlclNpcGhvbiIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6MTN9XQ/aa42d339c4/PowerSiphon.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Protective Link": {
    "gemId": "protective_link",
    "name": "Protective Link",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9CbG9ja0xpbmtHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/43e3851a27/BlockLinkGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 34
  },
  "Puncture of Shanking": {
    "gemId": "puncture_of_shanking",
    "name": "Puncture of Shanking",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9QdW5jdHVyZSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6OX1d/257ebcabf5/Puncture.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Purifying Flame of Revelations": {
    "gemId": "purifying_flame_of_revelations",
    "name": "Purifying Flame of Revelations",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9QdXJpZnlpbmdGbGFtZSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6MTN9XQ/eed5940b77/PurifyingFlame.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Purity of Fire": {
    "gemId": "purity_of_fire",
    "name": "Purity of Fire",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9GaXJlUmVzaXN0QXVyYSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/c2ab10c400/FireResistAura.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 24
  },
  "Purity of Ice": {
    "gemId": "purity_of_ice",
    "name": "Purity of Ice",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Db2xkUmVzaXN0QXVyYSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/563af20d28/ColdResistAura.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 24
  },
  "Purity of Lightning": {
    "gemId": "purity_of_lightning",
    "name": "Purity of Lightning",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9MaWdodG5pbmdSZXNpc3RBdXJhIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/98fde57b81/LightningResistAura.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 24
  },
  "Pyroclast Mine of Sabotage": {
    "gemId": "pyroclast_mine_of_sabotage",
    "name": "Pyroclast Mine of Sabotage",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9GaXJlTW9ydGFyQmFycmFnZU1pbmVTa2lsbEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6MTN9XQ/497e84f1f6/FireMortarBarrageMineSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Rage Vortex of Berserking": {
    "gemId": "rage_vortex_of_berserking",
    "name": "Rage Vortex of Berserking",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9SYWdlVm9ydGV4IiwidyI6MSwiaCI6MSwic2NhbGUiOjEsImdkIjo1fV0/3c7c199775/RageVortex.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Rain of Arrows of Artillery": {
    "gemId": "rain_of_arrows_of_artillery",
    "name": "Rain of Arrows of Artillery",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9SYWlub2ZBcnJvd3MiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjl9XQ/c10cb98a5d/RainofArrows.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Rain of Arrows of Saturation": {
    "gemId": "rain_of_arrows_of_saturation",
    "name": "Rain of Arrows of Saturation",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9SYWlub2ZBcnJvd3MiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjEwfV0/85c345921f/RainofArrows.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Raise Spectre of Transience": {
    "gemId": "raise_spectre_of_transience",
    "name": "Raise Spectre of Transience",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9SYWlzZVNwZWN0cmUiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjEzfV0/04b2979ba3/RaiseSpectre.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Raise Zombie of Falling": {
    "gemId": "raise_zombie_of_falling",
    "name": "Raise Zombie of Falling",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9SYWlzZVpvbWJpZSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6MTR9XQ/f849e6401e/RaiseZombie.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Raise Zombie of Slamming": {
    "gemId": "raise_zombie_of_slamming",
    "name": "Raise Zombie of Slamming",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9SYWlzZVpvbWJpZSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6MTN9XQ/6a83fc03fb/RaiseZombie.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Reave of Refraction": {
    "gemId": "reave_of_refraction",
    "name": "Reave of Refraction",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9SZWF2ZSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6OX1d/f6e2b07d1c/Reave.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Rejuvenation Totem": {
    "gemId": "rejuvenation_totem",
    "name": "Rejuvenation Totem",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9SZWp1dmluYXRpb25Ub3RlbSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/76ea0aa4da/RejuvinationTotem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 4
  },
  "Righteous Fire": {
    "gemId": "righteous_fire",
    "name": "Righteous Fire",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9SaWdodGVvdXNGaXJlIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/8bef0b9592/RighteousFire.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 16
  },
  "Righteous Fire of Arcane Devotion": {
    "gemId": "righteous_fire_of_arcane_devotion",
    "name": "Righteous Fire of Arcane Devotion",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9SaWdodGVvdXNGaXJlIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsImdkIjoxM31d/c5e70b8417/RighteousFire.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Scorching Ray of Immolation": {
    "gemId": "scorching_ray_of_immolation",
    "name": "Scorching Ray of Immolation",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9GaXJlQmVhbSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6MTN9XQ/57e949a46a/FireBeam.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Scourge Arrow of Menace": {
    "gemId": "scourge_arrow_of_menace",
    "name": "Scourge Arrow of Menace",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WaXJ1bGVudEFycm93IiwidyI6MSwiaCI6MSwic2NhbGUiOjEsImdkIjo5fV0/564fcac0e9/VirulentArrow.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Searing Bond": {
    "gemId": "searing_bond",
    "name": "Searing Bond",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TZWFyaW5nQm9uZCIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/8414473137/SearingBond.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 12
  },
  "Seismic Trap of Swells": {
    "gemId": "seismic_trap_of_swells",
    "name": "Seismic Trap of Swells",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdWJ0ZXJyYW5lYW5UcmFwIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsImdkIjo5fV0/3c9d6cd1fa/SubterraneanTrap.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Shattering Steel of Ammunition": {
    "gemId": "shattering_steel_of_ammunition",
    "name": "Shattering Steel of Ammunition",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TaGF0dGVyaW5nU3RlZWwiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjl9XQ/c4d7985f24/ShatteringSteel.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Shield Crush of the Chieftain": {
    "gemId": "shield_crush_of_the_chieftain",
    "name": "Shield Crush of the Chieftain",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TaGllbGRDcnVzaCIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6NX1d/b555b42bfa/ShieldCrush.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Shrapnel Ballista of Steel": {
    "gemId": "shrapnel_ballista_of_steel",
    "name": "Shrapnel Ballista of Steel",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TaG90Z3VuVG90ZW1Cb3dTa2lsbEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6OX1d/1e34356e1d/ShotgunTotemBowSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Siege Ballista of Splintering": {
    "gemId": "siege_ballista_of_splintering",
    "name": "Siege Ballista of Splintering",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Dcm9zc0Jvd1RvdGVtR2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsImdkIjo5fV0/fb56475b7d/CrossBowTotemGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Siege Ballista of Trarthus": {
    "gemId": "siege_ballista_of_trarthus",
    "name": "Siege Ballista of Trarthus",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Dcm9zc0Jvd1RvdGVtR2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsImd0Ijp0cnVlfV0/0c75ef5367/CrossBowTotemGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Smite of Divine Judgement": {
    "gemId": "smite_of_divine_judgement",
    "name": "Smite of Divine Judgement",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TbWl0ZUdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6NX1d/6921be17d6/SmiteGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Soulrend of Reaping": {
    "gemId": "soulrend_of_reaping",
    "name": "Soulrend of Reaping",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Tb3VscmVuZCIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6MTN9XQ/5d31d5ec7d/Soulrend.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Soulrend of the Spiral": {
    "gemId": "soulrend_of_the_spiral",
    "name": "Soulrend of the Spiral",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Tb3VscmVuZCIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6MTR9XQ/15d9e2b375/Soulrend.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Spark": {
    "gemId": "spark",
    "name": "Spark",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TcGFyayIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/0c52dd0d69/Spark.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Spark of Unpredictability": {
    "gemId": "spark_of_unpredictability",
    "name": "Spark of Unpredictability",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TcGFyayIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6MTR9XQ/c9038eb883/Spark.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Spark of the Nova": {
    "gemId": "spark_of_the_nova",
    "name": "Spark of the Nova",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TcGFyayIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6MTN9XQ/8b3cd63467/Spark.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Spectral Helix": {
    "gemId": "spectral_helix",
    "name": "Spectral Helix",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TcGVjdHJhbFNwaXJhbEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/c1526f01fa/SpectralSpiralGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 12
  },
  "Spectral Helix of Trarthus": {
    "gemId": "spectral_helix_of_trarthus",
    "name": "Spectral Helix of Trarthus",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TcGVjdHJhbFNwaXJhbEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJndCI6dHJ1ZX1d/42fb1ea51d/SpectralSpiralGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Spectral Shield Throw of Shattering": {
    "gemId": "spectral_shield_throw_of_shattering",
    "name": "Spectral Shield Throw of Shattering",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9UaHJvd25TaGllbGQiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjl9XQ/b6e9811268/ThrownShield.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Spectral Shield Throw of Trarthus": {
    "gemId": "spectral_shield_throw_of_trarthus",
    "name": "Spectral Shield Throw of Trarthus",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9UaHJvd25TaGllbGQiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ3QiOnRydWV9XQ/18316db2ac/ThrownShield.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Spectral Throw": {
    "gemId": "spectral_throw",
    "name": "Spectral Throw",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9HaG9zdGx5VGhyb3ciLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/474ffdaf57/GhostlyThrow.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Spectral Throw of Materialising": {
    "gemId": "spectral_throw_of_materialising",
    "name": "Spectral Throw of Materialising",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9HaG9zdGx5VGhyb3ciLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjl9XQ/26dfa91607/GhostlyThrow.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Spectral Throw of Trarthus": {
    "gemId": "spectral_throw_of_trarthus",
    "name": "Spectral Throw of Trarthus",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9HaG9zdGx5VGhyb3ciLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ3QiOnRydWV9XQ/627ba7bb1a/GhostlyThrow.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Spirit Offering": {
    "gemId": "spirit_offering",
    "name": "Spirit Offering",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TcGlyaXRPZmZlcmluZyIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/cb2d2e421c/SpiritOffering.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 12
  },
  "Split Arrow of Splitting": {
    "gemId": "split_arrow_of_splitting",
    "name": "Split Arrow of Splitting",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TcGxpdEFycm93IiwidyI6MSwiaCI6MSwic2NhbGUiOjEsImdkIjo5fV0/db4008064f/SplitArrow.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Splitting Steel of Ammunition": {
    "gemId": "splitting_steel_of_ammunition",
    "name": "Splitting Steel of Ammunition",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9JbXBhY3RpbmdTdGVlbEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6OX1d/6351a48174/ImpactingSteelGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Storm Brand": {
    "gemId": "storm_brand",
    "name": "Storm Brand",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Db25kdWl0U2lnaWwiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/72d6224653/ConduitSigil.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 12
  },
  "Storm Brand of Indecision": {
    "gemId": "storm_brand_of_indecision",
    "name": "Storm Brand of Indecision",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Db25kdWl0U2lnaWwiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjEzfV0/59360c08b4/ConduitSigil.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Storm Burst": {
    "gemId": "storm_burst",
    "name": "Storm Burst",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdG9ybUJ1cnN0IiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/242bf124f5/StormBurst.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 12
  },
  "Storm Call": {
    "gemId": "storm_call",
    "name": "Storm Call",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdG9ybWNhbGwiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/3977a4d592/Stormcall.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 12
  },
  "Storm Call of Trarthus": {
    "gemId": "storm_call_of_trarthus",
    "name": "Storm Call of Trarthus",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdG9ybWNhbGwiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ3QiOnRydWV9XQ/6d240f9029/Stormcall.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Storm Rain of the Conduit": {
    "gemId": "storm_rain_of_the_conduit",
    "name": "Storm Rain of the Conduit",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9QcmlzbWF0aWNSYWluIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsImdkIjo5fV0/27f34997b3/PrismaticRain.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Storm Rain of the Fence": {
    "gemId": "storm_rain_of_the_fence",
    "name": "Storm Rain of the Fence",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9QcmlzbWF0aWNSYWluIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsImdkIjoxMH1d/ff90e16a53/PrismaticRain.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Stormbind of Teleportation": {
    "gemId": "stormbind_of_teleportation",
    "name": "Stormbind of Teleportation",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdG9ybWJpbmRTa2lsbEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6MTN9XQ/c0dae7ab69/StormbindSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Summon Carrion Golem of Hordes": {
    "gemId": "summon_carrion_golem_of_hordes",
    "name": "Summon Carrion Golem of Hordes",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdW1tb25DYXJyaW9uR29sZW1HZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjEzfV0/07d6da0052/SummonCarrionGolemGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Summon Carrion Golem of Scavenging": {
    "gemId": "summon_carrion_golem_of_scavenging",
    "name": "Summon Carrion Golem of Scavenging",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdW1tb25DYXJyaW9uR29sZW1HZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjE0fV0/99681fd238/SummonCarrionGolemGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Summon Chaos Golem of Hordes": {
    "gemId": "summon_chaos_golem_of_hordes",
    "name": "Summon Chaos Golem of Hordes",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9DaGFvc0VsZW1lbnRhbFN1bW1vbiIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6MTN9XQ/0c3e1f211a/ChaosElementalSummon.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Summon Chaos Golem of the Maelström": {
    "gemId": "summon_chaos_golem_of_the_maelstr_m",
    "name": "Summon Chaos Golem of the Maelström",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9DaGFvc0VsZW1lbnRhbFN1bW1vbiIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6MTR9XQ/72255f972c/ChaosElementalSummon.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Summon Flame Golem of Hordes": {
    "gemId": "summon_flame_golem_of_hordes",
    "name": "Summon Flame Golem of Hordes",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9GaXJlRWxlbWVudGFsU3VtbW9uIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsImdkIjo1fV0/2dd4c82e82/FireElementalSummon.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Summon Flame Golem of the Meteor": {
    "gemId": "summon_flame_golem_of_the_meteor",
    "name": "Summon Flame Golem of the Meteor",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9GaXJlRWxlbWVudGFsU3VtbW9uIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsImdkIjo2fV0/5ce1412a0b/FireElementalSummon.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Summon Holy Relic of Conviction": {
    "gemId": "summon_holy_relic_of_conviction",
    "name": "Summon Holy Relic of Conviction",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Ib2x5UmVsaWMiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjEzfV0/e1765b396e/HolyRelic.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Summon Ice Golem of Hordes": {
    "gemId": "summon_ice_golem_of_hordes",
    "name": "Summon Ice Golem of Hordes",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9JY2VFbGVtZW50YWxTdW1tb24iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjl9XQ/e910741c11/IceElementalSummon.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Summon Ice Golem of Shattering": {
    "gemId": "summon_ice_golem_of_shattering",
    "name": "Summon Ice Golem of Shattering",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9JY2VFbGVtZW50YWxTdW1tb24iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjEwfV0/d5b30759bf/IceElementalSummon.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Summon Lightning Golem of Hordes": {
    "gemId": "summon_lightning_golem_of_hordes",
    "name": "Summon Lightning Golem of Hordes",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9MaWdodG5pbmdHb2xlbSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6MTN9XQ/2fcd39c368/LightningGolem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Summon Raging Spirit of Enormity": {
    "gemId": "summon_raging_spirit_of_enormity",
    "name": "Summon Raging Spirit of Enormity",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdW1tb25FbGVtZW50YWwiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjEzfV0/fb1da2a0cc/SummonElemental.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Summon Reaper of Eviscerating": {
    "gemId": "summon_reaper_of_eviscerating",
    "name": "Summon Reaper of Eviscerating",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdW1tb25SZWFwZXJTa2lsbEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6MTR9XQ/b737f5e913/SummonReaperSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Summon Reaper of Revenants": {
    "gemId": "summon_reaper_of_revenants",
    "name": "Summon Reaper of Revenants",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdW1tb25SZWFwZXJTa2lsbEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6MTN9XQ/d12fd09c37/SummonReaperSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Summon Skeletons of Archers": {
    "gemId": "summon_skeletons_of_archers",
    "name": "Summon Skeletons of Archers",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdW1tb25Ta2VsZXRvbnMiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjEzfV0/395d22f13f/SummonSkeletons.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Summon Skeletons of Mages": {
    "gemId": "summon_skeletons_of_mages",
    "name": "Summon Skeletons of Mages",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdW1tb25Ta2VsZXRvbnMiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjE0fV0/9be85a0cf8/SummonSkeletons.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Summon Stone Golem of Hordes": {
    "gemId": "summon_stone_golem_of_hordes",
    "name": "Summon Stone Golem of Hordes",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Sb2NrR29sZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjV9XQ/617f4db947/RockGolem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Summon Stone Golem of Safeguarding": {
    "gemId": "summon_stone_golem_of_safeguarding",
    "name": "Summon Stone Golem of Safeguarding",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Sb2NrR29sZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjZ9XQ/d7a7ac4f62/RockGolem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Sunder of Earthbreaking": {
    "gemId": "sunder_of_earthbreaking",
    "name": "Sunder of Earthbreaking",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TaG9ja3dhdmVTbGFtIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsImdkIjo1fV0/76fd849b32/ShockwaveSlam.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Sunder of Trarthus": {
    "gemId": "sunder_of_trarthus",
    "name": "Sunder of Trarthus",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TaG9ja3dhdmVTbGFtIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsImd0Ijp0cnVlfV0/eb6d5aa07f/ShockwaveSlam.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Tectonic Slam of Cataclysm": {
    "gemId": "tectonic_slam_of_cataclysm",
    "name": "Tectonic Slam of Cataclysm",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9UZWN0b25pY1NsYW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjV9XQ/51d5a34075/TectonicSlam.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Tempest Shield": {
    "gemId": "tempest_shield",
    "name": "Tempest Shield",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9UZW1wZXN0U2hpZWxkIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/df5de3f529/TempestShield.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 16
  },
  "Tornado Shot of Cloudburst": {
    "gemId": "tornado_shot_of_cloudburst",
    "name": "Tornado Shot of Cloudburst",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Ub3JuYWRvU2hvdCIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6OX1d/7f4c99a985/TornadoShot.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Tornado of Elemental Turbulence": {
    "gemId": "tornado_of_elemental_turbulence",
    "name": "Tornado of Elemental Turbulence",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Ub3JuYWRvR2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsImdkIjoxMH1d/dc3b2e243b/TornadoGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Toxic Rain of Sporeburst": {
    "gemId": "toxic_rain_of_sporeburst",
    "name": "Toxic Rain of Sporeburst",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9SYWlub2ZTcG9yZXNHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjl9XQ/668eb196ac/RainofSporesGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Toxic Rain of Withering": {
    "gemId": "toxic_rain_of_withering",
    "name": "Toxic Rain of Withering",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9SYWlub2ZTcG9yZXNHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjEwfV0/e602ae817b/RainofSporesGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vaal Absolution": {
    "gemId": "vaal_absolution",
    "name": "Vaal Absolution",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WYWFsR2Vtcy9WYWFsQWJzb2x1dGlvbkJsYXN0R2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/78d6158d9a/VaalAbsolutionBlastGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vaal Animate Weapon": {
    "gemId": "vaal_animate_weapon",
    "name": "Vaal Animate Weapon",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WYWFsR2Vtcy9WYWFsQW5pbWF0ZVdlYXBvbiIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/1fbfb80825/VaalAnimateWeapon.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vaal Arc": {
    "gemId": "vaal_arc",
    "name": "Vaal Arc",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WYWFsR2Vtcy9WYWFsQXJjIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/72aafca740/VaalArc.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vaal Arctic Armour": {
    "gemId": "vaal_arctic_armour",
    "name": "Vaal Arctic Armour",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WYWFsR2Vtcy9WYWFsSWNlU2hpZWxkIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/d40d65ac7d/VaalIceShield.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vaal Blade Flurry": {
    "gemId": "vaal_blade_flurry",
    "name": "Vaal Blade Flurry",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WYWFsR2Vtcy9WYWFsQmxhZGVGbHVycnkiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/a06a3de124/VaalBladeFlurry.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vaal Blade Vortex": {
    "gemId": "vaal_blade_vortex",
    "name": "Vaal Blade Vortex",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WYWFsR2Vtcy9WYWFsU3Bpbm5pbmdFdGhlcmVhbEJsYWRlc0dlbSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/f922713a8d/VaalSpinningEtherealBladesGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vaal Blight": {
    "gemId": "vaal_blight",
    "name": "Vaal Blight",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WYWFsR2Vtcy9WYWFsQmxpZ2h0R2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsImdkIjoxM31d/5a27b85a70/VaalBlightGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vaal Breach": {
    "gemId": "vaal_breach",
    "name": "Vaal Breach",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WYWFsR2Vtcy9WYWFsQnJlYWNoUG9ydGFsIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/17bcbe1a68/VaalBreachPortal.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vaal Burning Arrow": {
    "gemId": "vaal_burning_arrow",
    "name": "Vaal Burning Arrow",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WYWFsR2Vtcy9WYWFsQnVybmluZ0Fycm93IiwidyI6MSwiaCI6MSwic2NhbGUiOjEsImdkIjo5fV0/d5a5baaba6/VaalBurningArrow.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vaal Caustic Arrow": {
    "gemId": "vaal_caustic_arrow",
    "name": "Vaal Caustic Arrow",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WYWFsR2Vtcy9WYWFsUG9pc29uQXJyb3ciLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/6cf894e43f/VaalPoisonArrow.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vaal Clarity": {
    "gemId": "vaal_clarity",
    "name": "Vaal Clarity",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WYWFsR2Vtcy9WYWFsQ2xhcml0eSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/e480915860/VaalClarity.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vaal Cleave": {
    "gemId": "vaal_cleave",
    "name": "Vaal Cleave",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WYWFsR2Vtcy9WYWFsQ2xlYXZlIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/523e4d4879/VaalCleave.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vaal Cold Snap": {
    "gemId": "vaal_cold_snap",
    "name": "Vaal Cold Snap",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WYWFsR2Vtcy9WYWFsQ29sZFNuYXAiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjEzfV0/5abbc2483c/VaalColdSnap.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vaal Cyclone": {
    "gemId": "vaal_cyclone",
    "name": "Vaal Cyclone",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WYWFsR2Vtcy9WYWFsQ3ljbG9uZSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/4e0f690af9/VaalCyclone.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vaal Detonate Dead": {
    "gemId": "vaal_detonate_dead",
    "name": "Vaal Detonate Dead",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WYWFsR2Vtcy9WYWFsRGV0b25hdGVEZWFkIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/28db5033a3/VaalDetonateDead.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vaal Discipline": {
    "gemId": "vaal_discipline",
    "name": "Vaal Discipline",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WYWFsR2Vtcy9WYWFsRGlzY2lwbGluZSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/abe73da97d/VaalDiscipline.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vaal Domination": {
    "gemId": "vaal_domination",
    "name": "Vaal Domination",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WYWFsR2Vtcy9WYWFsRG9taW5hdGluZ0Jsb3ciLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/0e5a55c90e/VaalDominatingBlow.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vaal Double Strike": {
    "gemId": "vaal_double_strike",
    "name": "Vaal Double Strike",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WYWFsR2Vtcy9WYWFsRG91YmxlU3RyaWtlIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/b3997a2170/VaalDoubleStrike.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vaal Earthquake": {
    "gemId": "vaal_earthquake",
    "name": "Vaal Earthquake",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WYWFsR2Vtcy9WYWFsUXVha2VTbGFtIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/d76352b29f/VaalQuakeSlam.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vaal Fireball": {
    "gemId": "vaal_fireball",
    "name": "Vaal Fireball",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WYWFsR2Vtcy9WYWFsRmlyZWJhbGwiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/a5d62b561c/VaalFireball.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vaal Firestorm": {
    "gemId": "vaal_firestorm",
    "name": "Vaal Firestorm",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WYWFsR2Vtcy9WYWFsRmlyZXN0b3JtIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/1a96e3e91d/VaalFirestorm.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vaal Flameblast": {
    "gemId": "vaal_flameblast",
    "name": "Vaal Flameblast",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WYWFsR2Vtcy9WYWFsQ2hhcmdlZEJsYXN0IiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/30f8fb7bf0/VaalChargedBlast.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vaal Flicker Strike": {
    "gemId": "vaal_flicker_strike",
    "name": "Vaal Flicker Strike",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WYWFsR2Vtcy9WYWFsRmxpY2tlclN0cmlrZSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/c1883edcc5/VaalFlickerStrike.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vaal Glacial Hammer": {
    "gemId": "vaal_glacial_hammer",
    "name": "Vaal Glacial Hammer",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WYWFsR2Vtcy9WYWFsR2xhY2lhbEhhbW1lciIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/522b22ffed/VaalGlacialHammer.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vaal Grace": {
    "gemId": "vaal_grace",
    "name": "Vaal Grace",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WYWFsR2Vtcy9WYWFsR3JhY2UiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/bbbc8bdd9c/VaalGrace.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vaal Ground Slam": {
    "gemId": "vaal_ground_slam",
    "name": "Vaal Ground Slam",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WYWFsR2Vtcy9WYWFsR3JvdW5kc2xhbSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6NX1d/c5327fae52/VaalGroundslam.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vaal Haste": {
    "gemId": "vaal_haste",
    "name": "Vaal Haste",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WYWFsR2Vtcy9WYWFsSGFzdGUiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/f19f4c8a3f/VaalHaste.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vaal Ice Nova": {
    "gemId": "vaal_ice_nova",
    "name": "Vaal Ice Nova",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WYWFsR2Vtcy9WYWFsSWNlTm92YSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/5a5edc499a/VaalIceNova.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vaal Ice Shot": {
    "gemId": "vaal_ice_shot",
    "name": "Vaal Ice Shot",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WYWFsR2Vtcy9WYWFsSWNlU2hvdCIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6OX1d/e7f31dd1c1/VaalIceShot.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vaal Impurity of Fire": {
    "gemId": "vaal_impurity_of_fire",
    "name": "Vaal Impurity of Fire",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WYWFsR2Vtcy9WYWFsRmlyZVJlc2lzdEF1cmEiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/0cf5d8a3a1/VaalFireResistAura.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vaal Impurity of Ice": {
    "gemId": "vaal_impurity_of_ice",
    "name": "Vaal Impurity of Ice",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WYWFsR2Vtcy9WYWFsQ29sZFJlc2lzdEF1cmEiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/7526b46b7e/VaalColdResistAura.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vaal Impurity of Lightning": {
    "gemId": "vaal_impurity_of_lightning",
    "name": "Vaal Impurity of Lightning",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WYWFsR2Vtcy9WYWFsTGlnaHRuaW5nUmVzaXN0QXVyYSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/20a88ab436/VaalLightningResistAura.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vaal Lightning Arrow": {
    "gemId": "vaal_lightning_arrow",
    "name": "Vaal Lightning Arrow",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WYWFsR2Vtcy9WYWFsTGlnaHRuaW5nQXJyb3ciLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/46f597549d/VaalLightningArrow.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vaal Lightning Strike": {
    "gemId": "vaal_lightning_strike",
    "name": "Vaal Lightning Strike",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WYWFsR2Vtcy9WYWFsTGlnaHRuaW5nU3RyaWtlIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsImdkIjo5fV0/a8d3077fca/VaalLightningStrike.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vaal Lightning Trap": {
    "gemId": "vaal_lightning_trap",
    "name": "Vaal Lightning Trap",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WYWFsR2Vtcy9WYWFsTGlnaHRuaW5nVHJhcCIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/0ce2176d9d/VaalLightningTrap.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vaal Molten Shell": {
    "gemId": "vaal_molten_shell",
    "name": "Vaal Molten Shell",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WYWFsR2Vtcy9WYWFsTW9sdGVuU2hlbGwiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/d46606b4d4/VaalMoltenShell.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vaal Molten Strike": {
    "gemId": "vaal_molten_strike",
    "name": "Vaal Molten Strike",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WYWFsR2Vtcy9WYWFsTW9sdGVuU3RyaWtlIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/bd762b5841/VaalMoltenStrike.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vaal Power Siphon": {
    "gemId": "vaal_power_siphon",
    "name": "Vaal Power Siphon",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WYWFsR2Vtcy9WYWFsUG93ZXJTaXBob24iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjEzfV0/3ed71d8bc9/VaalPowerSiphon.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vaal Rain of Arrows": {
    "gemId": "vaal_rain_of_arrows",
    "name": "Vaal Rain of Arrows",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WYWFsR2Vtcy9WYWFsUmFpbm9mQXJyb3dzIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsImdkIjo5fV0/b534e6d63a/VaalRainofArrows.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vaal Reap": {
    "gemId": "vaal_reap",
    "name": "Vaal Reap",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WYWFsR2Vtcy9WYWFsQmxvb2RyZWFwR2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/38da6f12d9/VaalBloodreapGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vaal Reave": {
    "gemId": "vaal_reave",
    "name": "Vaal Reave",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WYWFsR2Vtcy9WYWFsUmVhdmUiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/5d13f4fd51/VaalReave.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vaal Rejuvenation Totem": {
    "gemId": "vaal_rejuvenation_totem",
    "name": "Vaal Rejuvenation Totem",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WYWFsR2Vtcy9WYWFsUmVqdXZpbmF0aW9uVG90ZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/3469a69816/VaalRejuvinationTotem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vaal Righteous Fire": {
    "gemId": "vaal_righteous_fire",
    "name": "Vaal Righteous Fire",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WYWFsR2Vtcy9WYWFsUmlnaHRlb3VzRmlyZSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/a59a827cc2/VaalRighteousFire.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vaal Smite": {
    "gemId": "vaal_smite",
    "name": "Vaal Smite",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WYWFsR2Vtcy9WYWFsU21pdGUiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/f770b31aad/VaalSmite.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vaal Spark": {
    "gemId": "vaal_spark",
    "name": "Vaal Spark",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WYWFsR2Vtcy9WYWFsU3BhcmsiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/c709d19b86/VaalSpark.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vaal Spectral Throw": {
    "gemId": "vaal_spectral_throw",
    "name": "Vaal Spectral Throw",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WYWFsR2Vtcy9WYWFsR2hvc3RseVRocm93IiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/6ad4bbb77d/VaalGhostlyThrow.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vaal Storm Call": {
    "gemId": "vaal_storm_call",
    "name": "Vaal Storm Call",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WYWFsR2Vtcy9WYWFsU3Rvcm1jYWxsIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsImdkIjoxM31d/4612e8b97f/VaalStormcall.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vaal Summon Skeletons": {
    "gemId": "vaal_summon_skeletons",
    "name": "Vaal Summon Skeletons",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WYWFsR2Vtcy9WYWFsU3VtbW9uU2tlbGV0b25zIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsImdkIjoxM31d/1ae2ef61bb/VaalSummonSkeletons.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vaal Venom Gyre": {
    "gemId": "vaal_venom_gyre",
    "name": "Vaal Venom Gyre",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WYWFsR2Vtcy9WYWFsU25hcHBpbmdBZGRlciIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/4102e69dad/VaalSnappingAdder.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vaal Volcanic Fissure": {
    "gemId": "vaal_volcanic_fissure",
    "name": "Vaal Volcanic Fissure",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WYWFsR2Vtcy9WYWFsVm9sY2FuaWNGaXNzdXJlU2tpbGxHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjV9XQ/5986f49b6a/VaalVolcanicFissureSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vampiric Link": {
    "gemId": "vampiric_link",
    "name": "Vampiric Link",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9MZWVjaExpbmtHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/344750af0c/LeechLinkGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 34
  },
  "Viper Strike": {
    "gemId": "viper_strike",
    "name": "Viper Strike",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WaXBlclN0cmlrZSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/269332c5f1/ViperStrike.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Viper Strike of the Mamba": {
    "gemId": "viper_strike_of_the_mamba",
    "name": "Viper Strike of the Mamba",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9WaXBlclN0cmlrZSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6OX1d/8b37a8f02e/ViperStrike.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Void Sphere of Rending": {
    "gemId": "void_sphere_of_rending",
    "name": "Void Sphere of Rending",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9CbGFja0hvbGUiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjEzfV0/24b8de3b3b/BlackHole.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Volatile Dead of Confinement": {
    "gemId": "volatile_dead_of_confinement",
    "name": "Volatile Dead of Confinement",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Wb2xhdGlsZURlYWQiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjl9XQ/8438dce15b/VolatileDead.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Volatile Dead of Seething": {
    "gemId": "volatile_dead_of_seething",
    "name": "Volatile Dead of Seething",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Wb2xhdGlsZURlYWQiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjEwfV0/b467137e39/VolatileDead.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Volcanic Fissure of Snaking": {
    "gemId": "volcanic_fissure_of_snaking",
    "name": "Volcanic Fissure of Snaking",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Wb2xjYW5pY0Zpc3N1cmVTa2lsbEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6NX1d/dd1c9ae7c3/VolcanicFissureSkillGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vortex": {
    "gemId": "vortex",
    "name": "Vortex",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Gcm9zdFZvcnRleCIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/042fdadf6b/FrostVortex.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Vortex of Projection": {
    "gemId": "vortex_of_projection",
    "name": "Vortex of Projection",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Gcm9zdFZvcnRleCIsInciOjEsImgiOjEsInNjYWxlIjoxLCJnZCI6MTN9XQ/f9d53f3fbb/FrostVortex.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Wave of Conviction of Trarthus": {
    "gemId": "wave_of_conviction_of_trarthus",
    "name": "Wave of Conviction of Trarthus",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9QdXJnZSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJndCI6dHJ1ZX1d/f52c324a26/Purge.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Wild Strike of Extremes": {
    "gemId": "wild_strike_of_extremes",
    "name": "Wild Strike of Extremes",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9FbGVtZW50YWxTdHJpa2UiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwiZ2QiOjl9XQ/0a871cd87f/ElementalStrike.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Winter Orb": {
    "gemId": "winter_orb",
    "name": "Winter Orb",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9Gcm9zdEZ1cnkiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/97ad77aa8e/FrostFury.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 28
  },
  "Wintertide Brand": {
    "gemId": "wintertide_brand",
    "name": "Wintertide Brand",
    "icon": "https://web.poecdn.com/gen/image/WzMwLDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9XaW50ZXJ0aWRlQnJhbmRHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/fe8af7f277/WintertideBrandGem.png",
    "type": "active",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ],
    "requiredLevel": 12
  },
  "Added Chaos Damage Support": {
    "gemId": "added_chaos_damage_support",
    "name": "Added Chaos Damage Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0FkZGVkQ2hhb3NEYW1hZ2UiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/a89e2281e4/AddedChaosDamage.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Additional Accuracy Support": {
    "gemId": "additional_accuracy_support",
    "name": "Additional Accuracy Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0luY3JlYXNlZEFjY3VyYWN5IiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/6c436c2a7c/IncreasedAccuracy.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Advanced Traps Support": {
    "gemId": "advanced_traps_support",
    "name": "Advanced Traps Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1RyYXBDb29sZG93blJlY292ZXJ5IiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/30ba703ddf/TrapCooldownRecovery.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Ancestral Call Support": {
    "gemId": "ancestral_call_support",
    "name": "Ancestral Call Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L01pcmFnZVN0cmlrZSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/e51b75463c/MirageStrike.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Arcane Surge Support": {
    "gemId": "arcane_surge_support",
    "name": "Arcane Surge Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0FyY2FuZVN1cmdlIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/d3d0499c29/ArcaneSurge.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Ballista Totem Support": {
    "gemId": "ballista_totem_support",
    "name": "Ballista Totem Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1JhbmdlZEF0dGFja1RvdGVtIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/b7ee0c564e/RangedAttackTotem.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Blastchain Mine Support": {
    "gemId": "blastchain_mine_support",
    "name": "Blastchain Mine Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1JlbW90ZU1pbmUiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/6a62456c74/RemoteMine.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Blind Support": {
    "gemId": "blind_support",
    "name": "Blind Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0JsaW5kIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/06f95114ae/Blind.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Block Chance Reduction Support": {
    "gemId": "block_chance_reduction_support",
    "name": "Block Chance Reduction Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0JyZWFrQmxvY2siLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/18132535a7/BreakBlock.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Bloodlust Support": {
    "gemId": "bloodlust_support",
    "name": "Bloodlust Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0Jsb29kbHVzdCIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/0f21ba16fe/Bloodlust.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Cast On Critical Strike Support": {
    "gemId": "cast_on_critical_strike_support",
    "name": "Cast On Critical Strike Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0Nhc3RPbkNyaXQiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/8ebad1afae/CastOnCrit.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Cast on Death Support": {
    "gemId": "cast_on_death_support",
    "name": "Cast on Death Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0Nhc3RPbkRlYXRoIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/7a8f023bcf/CastOnDeath.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Cast on Melee Kill Support": {
    "gemId": "cast_on_melee_kill_support",
    "name": "Cast on Melee Kill Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0Nhc3RPbk1lbGVlS2lsbCIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/cbebb42cbc/CastOnMeleeKill.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Cast when Damage Taken Support": {
    "gemId": "cast_when_damage_taken_support",
    "name": "Cast when Damage Taken Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0Nhc3RPbkRtZ1Rha2VuIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/2f075f5964/CastOnDmgTaken.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Cast when Stunned Support": {
    "gemId": "cast_when_stunned_support",
    "name": "Cast when Stunned Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0Nhc3RPblN0dW4iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/12b3b0fdfc/CastOnStun.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Cast while Channelling Support": {
    "gemId": "cast_while_channelling_support",
    "name": "Cast while Channelling Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0Nhc3RXaGlsZUNoYW5uZWxpbmciLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/7a6045467d/CastWhileChanneling.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Chance to Bleed Support": {
    "gemId": "chance_to_bleed_support",
    "name": "Chance to Bleed Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0NoYW5jZVRvQmxlZWQiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/51506e2da6/ChanceToBleed.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Chance to Flee Support": {
    "gemId": "chance_to_flee_support",
    "name": "Chance to Flee Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0NoYW5jZXRvRmxlZSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/ae4e560cd8/ChancetoFlee.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Chance to Poison Support": {
    "gemId": "chance_to_poison_support",
    "name": "Chance to Poison Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0xlc3NlclBvaXNvbiIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/9cce1eb7ef/LesserPoison.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Cold to Fire Support": {
    "gemId": "cold_to_fire_support",
    "name": "Cold to Fire Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0NvbGR0b0ZpcmUiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/cc186488fc/ColdtoFire.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Culling Strike Support": {
    "gemId": "culling_strike_support",
    "name": "Culling Strike Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0N1bGxpbmdTdHJpa2UiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/328a156075/CullingStrike.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Cursed Ground Support": {
    "gemId": "cursed_ground_support",
    "name": "Cursed Ground Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0hleFpvbmVTdXBwb3J0IiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/63e77cc4ae/HexZoneSupport.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Damage on Full Life Support": {
    "gemId": "damage_on_full_life_support",
    "name": "Damage on Full Life Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L01lbGVlRGFtYWdlb25GdWxsTGlmZSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/487b8dcafd/MeleeDamageonFullLife.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Elemental Army Support": {
    "gemId": "elemental_army_support",
    "name": "Elemental Army Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1N1bW1vbnNFbGVtZW50YWxSZXNpc3RzIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/db4dac7400/SummonsElementalResists.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Elemental Penetration Support": {
    "gemId": "elemental_penetration_support",
    "name": "Elemental Penetration Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0VsZW1lbnRhbFBlbmV0cmF0aW9uIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/36b75b1496/ElementalPenetration.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Elemental Proliferation Support": {
    "gemId": "elemental_proliferation_support",
    "name": "Elemental Proliferation Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0VsZW1lbnRhbFByb2xpZmVyYXRpb24iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/820a3ee1f5/ElementalProliferation.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Empower Support": {
    "gemId": "empower_support",
    "name": "Empower Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0VtcG93ZXIiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/c2b1b38b15/Empower.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Endurance Charge on Melee Stun Support": {
    "gemId": "endurance_charge_on_melee_stun_support",
    "name": "Endurance Charge on Melee Stun Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0VuZHVyYW5jZUNoYXJnZVN0dW4iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/e3b4ca1900/EnduranceChargeStun.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Enhance Support": {
    "gemId": "enhance_support",
    "name": "Enhance Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L2VuaGFuY2UiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/9f8df30377/enhance.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Enlighten Support": {
    "gemId": "enlighten_support",
    "name": "Enlighten Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0VubGlnaHRlbiIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/05a949e270/Enlighten.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Flamewood Support": {
    "gemId": "flamewood_support",
    "name": "Flamewood Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0ZsYW1ld29vZCIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/83ebdeea1c/Flamewood.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Generosity Support": {
    "gemId": "generosity_support",
    "name": "Generosity Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0dlbmVyb3NpdHlTdXBwb3J0IiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/a32a095b6b/GenerositySupport.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Hextouch Support": {
    "gemId": "hextouch_support",
    "name": "Hextouch Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0N1cnNlT25IaXQiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/da0ae156c5/CurseOnHit.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Increased Critical Damage Support": {
    "gemId": "increased_critical_damage_support",
    "name": "Increased Critical Damage Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0luY3JlYXNlZENyaXRpY2FsRGFtYWdlIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/74164474d1/IncreasedCriticalDamage.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Increased Critical Strikes Support": {
    "gemId": "increased_critical_strikes_support",
    "name": "Increased Critical Strikes Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0luY3JlYXNlZENyaXRpY2FsU3RyaWtlcyIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/afc7a604cf/IncreasedCriticalStrikes.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Infused Channelling Support": {
    "gemId": "infused_channelling_support",
    "name": "Infused Channelling Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1N0b3JtQmFycmllciIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/7db72233e9/StormBarrier.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Inspiration Support": {
    "gemId": "inspiration_support",
    "name": "Inspiration Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1JlZHVjZWRNYW5hQ29zdCIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/f9f7503054/ReducedManaCost.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Iron Grip Support": {
    "gemId": "iron_grip_support",
    "name": "Iron Grip Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0lyb25HcmlwIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/e4644c9b8b/IronGrip.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Iron Will Support": {
    "gemId": "iron_will_support",
    "name": "Iron Will Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0lyb25XaWxsIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/fe7bad1137/IronWill.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Item Rarity Support": {
    "gemId": "item_rarity_support",
    "name": "Item Rarity Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0luY3JlYXNlZFF1YWxpdHkiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/3419db9edf/IncreasedQuality.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Knockback Support": {
    "gemId": "knockback_support",
    "name": "Knockback Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0tub2NrYmFjayIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/682a61d0bb/Knockback.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Less Duration Support": {
    "gemId": "less_duration_support",
    "name": "Less Duration Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1JlZHVjZUR1cmF0aW9uIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/ab88044f5f/ReduceDuration.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Life Gain on Hit Support": {
    "gemId": "life_gain_on_hit_support",
    "name": "Life Gain on Hit Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0xpZmVvbkhpdCIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/7f577bed88/LifeonHit.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Locus Mine Support": {
    "gemId": "locus_mine_support",
    "name": "Locus Mine Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0xvY3VzTWluZSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/81e9dcb0a5/LocusMine.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Mana Leech Support": {
    "gemId": "mana_leech_support",
    "name": "Mana Leech Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L01hbmFMZWVjaCIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/d7f54dd2b1/ManaLeech.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Mark On Hit Support": {
    "gemId": "mark_on_hit_support",
    "name": "Mark On Hit Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L01hcmtPbkhpdHRpbmciLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/082becefa3/MarkOnHitting.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Minion Life Support": {
    "gemId": "minion_life_support",
    "name": "Minion Life Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L01pbmlvbkxpZmUiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/efcc549806/MinionLife.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Mirage Archer Support": {
    "gemId": "mirage_archer_support",
    "name": "Mirage Archer Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L01pcmFnZUFyY2hlciIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/4f37cfb6a7/MirageArcher.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Momentum Support": {
    "gemId": "momentum_support",
    "name": "Momentum Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L01vbWVudHVtU3VwcG9ydEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/ccdd57e05a/MomentumSupportGem.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Physical to Lightning Support": {
    "gemId": "physical_to_lightning_support",
    "name": "Physical to Lightning Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1BoeXNpY2FsVG9MaWdodG5pbmciLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/5f0b03c090/PhysicalToLightning.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Pierce Support": {
    "gemId": "pierce_support",
    "name": "Pierce Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1BpZXJjZSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/9cceecca83/Pierce.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Point Blank Support": {
    "gemId": "point_blank_support",
    "name": "Point Blank Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1BvaW50QmxhbmsiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/23dd6314d7/PointBlank.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Power Charge On Critical Support": {
    "gemId": "power_charge_on_critical_support",
    "name": "Power Charge On Critical Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1Bvd2VyQ2hhcmdlcyIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/d65c84e89f/PowerCharges.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Prismatic Burst Support": {
    "gemId": "prismatic_burst_support",
    "name": "Prismatic Burst Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L0VsZW1lbnRhbEJ1cnN0U3VwcG9ydEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/717e468ab8/ElementalBurstSupportGem.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Ruthless Support": {
    "gemId": "ruthless_support",
    "name": "Ruthless Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1J1dGhsZXNzIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/d8a9bf875d/Ruthless.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Slower Projectiles Support": {
    "gemId": "slower_projectiles_support",
    "name": "Slower Projectiles Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1Nsb3dlclByb2plY3RpbGVzIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/2192faa440/SlowerProjectiles.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Spell Cascade Support": {
    "gemId": "spell_cascade_support",
    "name": "Spell Cascade Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1NwZWxsQ2FzY2FkZSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/c72a3fbf82/SpellCascade.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Spell Totem Support": {
    "gemId": "spell_totem_support",
    "name": "Spell Totem Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1RvdGVtIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/e168c87ee6/Totem.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Stun Support": {
    "gemId": "stun_support",
    "name": "Stun Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1N0dW4iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/38371dbefc/Stun.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Summon Phantasm Support": {
    "gemId": "summon_phantasm_support",
    "name": "Summon Phantasm Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1N1bW1vblBoYW50YXNtIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/beef708237/SummonPhantasm.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Swift Assembly Support": {
    "gemId": "swift_assembly_support",
    "name": "Swift Assembly Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1RyYXBNaW5lU3VwcG9ydEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/809e461b30/TrapMineSupportGem.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Trap Support": {
    "gemId": "trap_support",
    "name": "Trap Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1RyYXAiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/8893adb50f/Trap.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Volley Support": {
    "gemId": "volley_support",
    "name": "Volley Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1BhcmFsbGVsUHJvamVjdGlsZSIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/814ab0a18f/ParallelProjectile.png",
    "type": "support",
    "availability": [
      {
        "act": 3,
        "source": "siosa",
        "questName": "A Fixture of Fate",
        "classes": []
      },
      {
        "act": 6,
        "source": "lilly",
        "questName": "Fallen from Grace",
        "classes": []
      }
    ]
  },
  "Vaal Immortal Call": {
    "gemId": "vaal_immortal_call",
    "name": "Vaal Immortal Call",
    "icon": null,
    "type": "active",
    "availability": []
  },
  "Vaal Lightning Warp": {
    "gemId": "vaal_lightning_warp",
    "name": "Vaal Lightning Warp",
    "icon": null,
    "type": "active",
    "availability": []
  },
  "Awakened Added Fire Damage Support": {
    "gemId": "awakened_added_fire_damage_support",
    "name": "Awakened Added Fire Damage Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1N1cHBvcnRQbHVzL0FkZGVkRmlyZURhbWFnZVBsdXMiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/c1135da118/AddedFireDamagePlus.png",
    "type": "support",
    "availability": []
  },
  "Awakened Ancestral Call Support": {
    "gemId": "awakened_ancestral_call_support",
    "name": "Awakened Ancestral Call Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1N1cHBvcnRQbHVzL01pcmFnZVN0cmlrZVBsdXMiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/f7a05689d9/MirageStrikePlus.png",
    "type": "support",
    "availability": []
  },
  "Awakened Brutality Support": {
    "gemId": "awakened_brutality_support",
    "name": "Awakened Brutality Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1N1cHBvcnRQbHVzL0JydXRhbGl0eVBsdXMiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/9553670260/BrutalityPlus.png",
    "type": "support",
    "availability": []
  },
  "Awakened Burning Damage Support": {
    "gemId": "awakened_burning_damage_support",
    "name": "Awakened Burning Damage Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1N1cHBvcnRQbHVzL0luY3JlYXNlZEJ1cm5EdXJhdGlvblBsdXMiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/021c221c69/IncreasedBurnDurationPlus.png",
    "type": "support",
    "availability": []
  },
  "Awakened Elemental Damage with Attacks Support": {
    "gemId": "awakened_elemental_damage_with_attacks_support",
    "name": "Awakened Elemental Damage with Attacks Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1N1cHBvcnRQbHVzL1dlYXBvbkVsZW1lbnRhbERhbWFnZVBsdXMiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/2d6aa43759/WeaponElementalDamagePlus.png",
    "type": "support",
    "availability": []
  },
  "Awakened Fire Penetration Support": {
    "gemId": "awakened_fire_penetration_support",
    "name": "Awakened Fire Penetration Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1N1cHBvcnRQbHVzL0ZpcmVQZW5ldHJhdGlvblBsdXMiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/b1308cf253/FirePenetrationPlus.png",
    "type": "support",
    "availability": []
  },
  "Awakened Generosity Support": {
    "gemId": "awakened_generosity_support",
    "name": "Awakened Generosity Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1N1cHBvcnRQbHVzL0dlbmVyb3NpdHlQbHVzIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/14d887c794/GenerosityPlus.png",
    "type": "support",
    "availability": []
  },
  "Awakened Melee Physical Damage Support": {
    "gemId": "awakened_melee_physical_damage_support",
    "name": "Awakened Melee Physical Damage Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1N1cHBvcnRQbHVzL0luY3JlYXNlZFBoeXNjaWFsRGFtYWdlUGx1cyIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/b5d08a6777/IncreasedPhyscialDamagePlus.png",
    "type": "support",
    "availability": []
  },
  "Awakened Melee Splash Support": {
    "gemId": "awakened_melee_splash_support",
    "name": "Awakened Melee Splash Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1N1cHBvcnRQbHVzL1NwbGFzaFBsdXMiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/8c6dd76bf4/SplashPlus.png",
    "type": "support",
    "availability": []
  },
  "Awakened Multistrike Support": {
    "gemId": "awakened_multistrike_support",
    "name": "Awakened Multistrike Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1N1cHBvcnRQbHVzL011bHRpcGxlQXR0YWNrc1BsdXMiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/c32ddc2121/MultipleAttacksPlus.png",
    "type": "support",
    "availability": []
  },
  "Awakened Added Cold Damage Support": {
    "gemId": "awakened_added_cold_damage_support",
    "name": "Awakened Added Cold Damage Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1N1cHBvcnRQbHVzL0FkZGVkQ29sZERhbWFnZVBsdXMiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/8fef150dd7/AddedColdDamagePlus.png",
    "type": "support",
    "availability": []
  },
  "Awakened Arrow Nova Support": {
    "gemId": "awakened_arrow_nova_support",
    "name": "Awakened Arrow Nova Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1N1cHBvcnRQbHVzL0dyZWVuUmFpblBsdXMiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/84da19af8c/GreenRainPlus.png",
    "type": "support",
    "availability": []
  },
  "Awakened Cast On Critical Strike Support": {
    "gemId": "awakened_cast_on_critical_strike_support",
    "name": "Awakened Cast On Critical Strike Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1N1cHBvcnRQbHVzL0Nhc3RPbkNyaXRQbHVzIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/928b624b08/CastOnCritPlus.png",
    "type": "support",
    "availability": []
  },
  "Awakened Chain Support": {
    "gemId": "awakened_chain_support",
    "name": "Awakened Chain Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1N1cHBvcnRQbHVzL0NoYWluUGx1cyIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/b328b4615c/ChainPlus.png",
    "type": "support",
    "availability": []
  },
  "Awakened Cold Penetration Support": {
    "gemId": "awakened_cold_penetration_support",
    "name": "Awakened Cold Penetration Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1N1cHBvcnRQbHVzL0NvbGRQZW5ldHJhdGlvblBsdXMiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/52ac74cbd4/ColdPenetrationPlus.png",
    "type": "support",
    "availability": []
  },
  "Awakened Deadly Ailments Support": {
    "gemId": "awakened_deadly_ailments_support",
    "name": "Awakened Deadly Ailments Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1N1cHBvcnRQbHVzL0RlYWRseUFpbG1lbnRzUGx1cyIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/68c620c3dc/DeadlyAilmentsPlus.png",
    "type": "support",
    "availability": []
  },
  "Awakened Fork Support": {
    "gemId": "awakened_fork_support",
    "name": "Awakened Fork Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1N1cHBvcnRQbHVzL0ZvcmtQbHVzIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/664ffa6acd/ForkPlus.png",
    "type": "support",
    "availability": []
  },
  "Awakened Greater Multiple Projectiles Support": {
    "gemId": "awakened_greater_multiple_projectiles_support",
    "name": "Awakened Greater Multiple Projectiles Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1N1cHBvcnRQbHVzL0dyZWF0ZXJNdWx0aXBsZVByb2plY3RpbGVzUGx1cyIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/720eb18ad1/GreaterMultipleProjectilesPlus.png",
    "type": "support",
    "availability": []
  },
  "Awakened Swift Affliction Support": {
    "gemId": "awakened_swift_affliction_support",
    "name": "Awakened Swift Affliction Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1N1cHBvcnRQbHVzL1N1cHBvcnRSYXBpZERlY2F5UGx1cyIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/275f8da8d1/SupportRapidDecayPlus.png",
    "type": "support",
    "availability": []
  },
  "Awakened Void Manipulation Support": {
    "gemId": "awakened_void_manipulation_support",
    "name": "Awakened Void Manipulation Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1N1cHBvcnRQbHVzL1ZvaWRNYW5pcHVsYXRpb25QbHVzIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/9223d42a35/VoidManipulationPlus.png",
    "type": "support",
    "availability": []
  },
  "Awakened Vicious Projectiles Support": {
    "gemId": "awakened_vicious_projectiles_support",
    "name": "Awakened Vicious Projectiles Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1N1cHBvcnRQbHVzL1JhbmdlZFBoeXNpY2FsQXR0YWNrRGFtYWdlUGx1cyIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/982ca84dbe/RangedPhysicalAttackDamagePlus.png",
    "type": "support",
    "availability": []
  },
  "Awakened Added Chaos Damage Support": {
    "gemId": "awakened_added_chaos_damage_support",
    "name": "Awakened Added Chaos Damage Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1N1cHBvcnRQbHVzL0FkZGVkQ2hhb3NEYW1hZ2VQbHVzIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/61d2d11bfb/AddedChaosDamagePlus.png",
    "type": "support",
    "availability": []
  },
  "Awakened Added Lightning Damage Support": {
    "gemId": "awakened_added_lightning_damage_support",
    "name": "Awakened Added Lightning Damage Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1N1cHBvcnRQbHVzL0FkZGVkTGlnaHRuaW5nRGFtYWdlUGx1cyIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/12f4edd322/AddedLightningDamagePlus.png",
    "type": "support",
    "availability": []
  },
  "Awakened Blasphemy Support": {
    "gemId": "awakened_blasphemy_support",
    "name": "Awakened Blasphemy Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1N1cHBvcnRQbHVzL0F1cmlmeVBsdXMiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/fbdc11b158/AurifyPlus.png",
    "type": "support",
    "availability": []
  },
  "Awakened Cast While Channelling Support": {
    "gemId": "awakened_cast_while_channelling_support",
    "name": "Awakened Cast While Channelling Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1N1cHBvcnRQbHVzL0Nhc3RXaGlsZUNoYW5uZWxpbmdQbHVzIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/b6365df6cb/CastWhileChannelingPlus.png",
    "type": "support",
    "availability": []
  },
  "Awakened Controlled Destruction Support": {
    "gemId": "awakened_controlled_destruction_support",
    "name": "Awakened Controlled Destruction Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1N1cHBvcnRQbHVzL0NvbnRyb2xsZWREZXN0cnVjdGlvblBsdXMiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/e545c985d0/ControlledDestructionPlus.png",
    "type": "support",
    "availability": []
  },
  "Awakened Hextouch Support": {
    "gemId": "awakened_hextouch_support",
    "name": "Awakened Hextouch Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1N1cHBvcnRQbHVzL0N1cnNlT25IaXRQbHVzIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/bae0341d74/CurseOnHitPlus.png",
    "type": "support",
    "availability": []
  },
  "Awakened Elemental Focus Support": {
    "gemId": "awakened_elemental_focus_support",
    "name": "Awakened Elemental Focus Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1N1cHBvcnRQbHVzL0VsZW1lbnRhbEZvY3VzUGx1cyIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/a84d493e28/ElementalFocusPlus.png",
    "type": "support",
    "availability": []
  },
  "Awakened Increased Area of Effect Support": {
    "gemId": "awakened_increased_area_of_effect_support",
    "name": "Awakened Increased Area of Effect Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1N1cHBvcnRQbHVzL0luY3JlYXNlZEFPRVBsdXMiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/360e9e4ed5/IncreasedAOEPlus.png",
    "type": "support",
    "availability": []
  },
  "Awakened Lightning Penetration Support": {
    "gemId": "awakened_lightning_penetration_support",
    "name": "Awakened Lightning Penetration Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1N1cHBvcnRQbHVzL0xpZ2h0bmluZ1BlbmV0cmF0aW9uUGx1cyIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/163f40e5e5/LightningPenetrationPlus.png",
    "type": "support",
    "availability": []
  },
  "Awakened Minion Damage Support": {
    "gemId": "awakened_minion_damage_support",
    "name": "Awakened Minion Damage Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1N1cHBvcnRQbHVzL01pbmlvbkRhbWFnZVBsdXMiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/5a905affec/MinionDamagePlus.png",
    "type": "support",
    "availability": []
  },
  "Awakened Spell Cascade Support": {
    "gemId": "awakened_spell_cascade_support",
    "name": "Awakened Spell Cascade Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1N1cHBvcnRQbHVzL1NwZWxsQ2FzY2FkZVBsdXMiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/7a316ceb5c/SpellCascadePlus.png",
    "type": "support",
    "availability": []
  },
  "Awakened Spell Echo Support": {
    "gemId": "awakened_spell_echo_support",
    "name": "Awakened Spell Echo Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1N1cHBvcnRQbHVzL0VjaG9QbHVzIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/9cccabda03/EchoPlus.png",
    "type": "support",
    "availability": []
  },
  "Awakened Unbound Ailments Support": {
    "gemId": "awakened_unbound_ailments_support",
    "name": "Awakened Unbound Ailments Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1N1cHBvcnRQbHVzL1VuYm91bmRBaWxtZW50UGx1cyIsInciOjEsImgiOjEsInNjYWxlIjoxfV0/41b8082cb4/UnboundAilmentPlus.png",
    "type": "support",
    "availability": []
  },
  "Awakened Unleash Support": {
    "gemId": "awakened_unleash_support",
    "name": "Awakened Unleash Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1N1cHBvcnRQbHVzL1VubGVhc2hQbHVzIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/107949fc2b/UnleashPlus.png",
    "type": "support",
    "availability": []
  },
  "Awakened Empower Support": {
    "gemId": "awakened_empower_support",
    "name": "Awakened Empower Support",
    "icon": null,
    "type": "support",
    "availability": []
  },
  "Awakened Enlighten Support": {
    "gemId": "awakened_enlighten_support",
    "name": "Awakened Enlighten Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1N1cHBvcnRQbHVzL0VubGlnaHRlbnBsdXMiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MX1d/7ec7d0544d/Enlightenplus.png",
    "type": "support",
    "availability": []
  },
  "Awakened Enhance Support": {
    "gemId": "awakened_enhance_support",
    "name": "Awakened Enhance Support",
    "icon": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9TdXBwb3J0L1N1cHBvcnRQbHVzL2VuaGFuY2VwbHVzIiwidyI6MSwiaCI6MSwic2NhbGUiOjF9XQ/d3de7b3bd1/enhanceplus.png",
    "type": "support",
    "availability": []
  },
  "Earthbreaker Support": {
    "gemId": "earthbreaker_support",
    "name": "Earthbreaker Support",
    "icon": null,
    "type": "support",
    "availability": []
  },
  "Divine Blessing Support": {
    "gemId": "divine_blessing_support",
    "name": "Divine Blessing Support",
    "icon": null,
    "type": "support",
    "availability": []
  },
  "Greater Spell Cascade Support": {
    "gemId": "greater_spell_cascade_support",
    "name": "Greater Spell Cascade Support",
    "icon": null,
    "type": "support",
    "availability": []
  },
  "Eclipse Support": {
    "gemId": "eclipse_support",
    "name": "Eclipse Support",
    "icon": null,
    "type": "support",
    "availability": []
  },
  "Invert the Rules Support": {
    "gemId": "invert_the_rules_support",
    "name": "Invert the Rules Support",
    "icon": null,
    "type": "support",
    "availability": []
  },
  "Cast on Ward Break Support": {
    "gemId": "cast_on_ward_break_support",
    "name": "Cast on Ward Break Support",
    "icon": null,
    "type": "support",
    "availability": []
  },
  "Vaal Sacrifice Support": {
    "gemId": "vaal_sacrifice_support",
    "name": "Vaal Sacrifice Support",
    "icon": null,
    "type": "support",
    "availability": []
  },
  "Greater Spell Echo Support": {
    "gemId": "greater_spell_echo_support",
    "name": "Greater Spell Echo Support",
    "icon": null,
    "type": "support",
    "availability": []
  },
  "Vaal Temptation Support": {
    "gemId": "vaal_temptation_support",
    "name": "Vaal Temptation Support",
    "icon": null,
    "type": "support",
    "availability": []
  },
  "Machinations Support": {
    "gemId": "machinations_support",
    "name": "Machinations Support",
    "icon": null,
    "type": "support",
    "availability": []
  },
  "Pyre Support": {
    "gemId": "pyre_support",
    "name": "Pyre Support",
    "icon": null,
    "type": "support",
    "availability": []
  },
  "Bonespire Support": {
    "gemId": "bonespire_support",
    "name": "Bonespire Support",
    "icon": null,
    "type": "support",
    "availability": []
  },
  "Foulgrasp Support": {
    "gemId": "foulgrasp_support",
    "name": "Foulgrasp Support",
    "icon": null,
    "type": "support",
    "availability": []
  },
  "Hiveborn Support": {
    "gemId": "hiveborn_support",
    "name": "Hiveborn Support",
    "icon": null,
    "type": "support",
    "availability": []
  },
  "Scornful Herald Support": {
    "gemId": "scornful_herald_support",
    "name": "Scornful Herald Support",
    "icon": null,
    "type": "support",
    "availability": []
  },
  "Cull the Weak Support": {
    "gemId": "cull_the_weak_support",
    "name": "Cull the Weak Support",
    "icon": null,
    "type": "support",
    "availability": []
  },
  "Greater Ancestral Call Support": {
    "gemId": "greater_ancestral_call_support",
    "name": "Greater Ancestral Call Support",
    "icon": null,
    "type": "support",
    "availability": []
  },
  "Fissure Support": {
    "gemId": "fissure_support",
    "name": "Fissure Support",
    "icon": null,
    "type": "support",
    "availability": []
  },
  "Hextoad Support": {
    "gemId": "hextoad_support",
    "name": "Hextoad Support",
    "icon": null,
    "type": "support",
    "availability": []
  },
  "Hexpass Support": {
    "gemId": "hexpass_support",
    "name": "Hexpass Support",
    "icon": null,
    "type": "support",
    "availability": []
  },
  "Greater Fork Support": {
    "gemId": "greater_fork_support",
    "name": "Greater Fork Support",
    "icon": null,
    "type": "support",
    "availability": []
  },
  "Greater Chain Support": {
    "gemId": "greater_chain_support",
    "name": "Greater Chain Support",
    "icon": null,
    "type": "support",
    "availability": []
  },
  "Lethal Dose Support": {
    "gemId": "lethal_dose_support",
    "name": "Lethal Dose Support",
    "icon": null,
    "type": "support",
    "availability": []
  },
  "Companionship Support": {
    "gemId": "companionship_support",
    "name": "Companionship Support",
    "icon": null,
    "type": "support",
    "availability": []
  },
  "Divine Sentinel Support": {
    "gemId": "divine_sentinel_support",
    "name": "Divine Sentinel Support",
    "icon": null,
    "type": "support",
    "availability": []
  },
  "Annihilation Support": {
    "gemId": "annihilation_support",
    "name": "Annihilation Support",
    "icon": null,
    "type": "support",
    "availability": []
  },
  "Invention Support": {
    "gemId": "invention_support",
    "name": "Invention Support",
    "icon": null,
    "type": "support",
    "availability": []
  },
  "Greater Kinetic Instability Support": {
    "gemId": "greater_kinetic_instability_support",
    "name": "Greater Kinetic Instability Support",
    "icon": null,
    "type": "support",
    "availability": []
  },
  "Cooldown Recovery Support": {
    "gemId": "cooldown_recovery_support",
    "name": "Cooldown Recovery Support",
    "icon": null,
    "type": "support",
    "availability": []
  },
  "Voidstorm Support": {
    "gemId": "voidstorm_support",
    "name": "Voidstorm Support",
    "icon": null,
    "type": "support",
    "availability": []
  },
  "Void Shockwave Support": {
    "gemId": "void_shockwave_support",
    "name": "Void Shockwave Support",
    "icon": null,
    "type": "support",
    "availability": []
  },
  "Eldritch Blasphemy Support": {
    "gemId": "eldritch_blasphemy_support",
    "name": "Eldritch Blasphemy Support",
    "icon": null,
    "type": "support",
    "availability": []
  },
  "Gluttony Support": {
    "gemId": "gluttony_support",
    "name": "Gluttony Support",
    "icon": null,
    "type": "support",
    "availability": []
  },
  "Overheat Support": {
    "gemId": "overheat_support",
    "name": "Overheat Support",
    "icon": null,
    "type": "support",
    "availability": []
  },
  "Greater Multistrike Support": {
    "gemId": "greater_multistrike_support",
    "name": "Greater Multistrike Support",
    "icon": null,
    "type": "support",
    "availability": []
  },
  "Congregation Support": {
    "gemId": "congregation_support",
    "name": "Congregation Support",
    "icon": null,
    "type": "support",
    "availability": []
  },
  "Frostmage Support": {
    "gemId": "frostmage_support",
    "name": "Frostmage Support",
    "icon": null,
    "type": "support",
    "availability": []
  },
  "Greater Devour Support": {
    "gemId": "greater_devour_support",
    "name": "Greater Devour Support",
    "icon": null,
    "type": "support",
    "availability": []
  },
  "Greater Unleash Support": {
    "gemId": "greater_unleash_support",
    "name": "Greater Unleash Support",
    "icon": null,
    "type": "support",
    "availability": []
  },
  "Pacifism Support": {
    "gemId": "pacifism_support",
    "name": "Pacifism Support",
    "icon": null,
    "type": "support",
    "availability": []
  },
  "Bloodsoaked Banner Support": {
    "gemId": "bloodsoaked_banner_support",
    "name": "Bloodsoaked Banner Support",
    "icon": null,
    "type": "support",
    "availability": []
  },
  "Communion Support": {
    "gemId": "communion_support",
    "name": "Communion Support",
    "icon": null,
    "type": "support",
    "availability": []
  },
  "Unholy Trinity Support": {
    "gemId": "unholy_trinity_support",
    "name": "Unholy Trinity Support",
    "icon": null,
    "type": "support",
    "availability": []
  },
  "Overloaded Intensity Support": {
    "gemId": "overloaded_intensity_support",
    "name": "Overloaded Intensity Support",
    "icon": null,
    "type": "support",
    "availability": []
  },
  "Transfusion Support": {
    "gemId": "transfusion_support",
    "name": "Transfusion Support",
    "icon": null,
    "type": "support",
    "availability": []
  },
  "Coursing Current Support": {
    "gemId": "coursing_current_support",
    "name": "Coursing Current Support",
    "icon": null,
    "type": "support",
    "availability": []
  },
  "Crystalfall Support": {
    "gemId": "crystalfall_support",
    "name": "Crystalfall Support",
    "icon": null,
    "type": "support",
    "availability": []
  },
  "Pact of Beidat": {
    "gemId": "pact_of_beidat",
    "name": "Pact of Beidat",
    "icon": null,
    "type": "active",
    "availability": []
  },
  "Pact of Ghorr": {
    "gemId": "pact_of_ghorr",
    "name": "Pact of Ghorr",
    "icon": null,
    "type": "active",
    "availability": []
  },
  "Pact of K'Tash": {
    "gemId": "pact_of_k_tash",
    "name": "Pact of K'Tash",
    "icon": null,
    "type": "active",
    "availability": []
  },
  "Pact of Lycia": {
    "gemId": "pact_of_lycia",
    "name": "Pact of Lycia",
    "icon": null,
    "type": "active",
    "availability": []
  }
};

/**
 * Special vendors data
 */
export const specialVendors = [
  {
    "npcId": "siosa",
    "name": "Siosa",
    "act": 3,
    "unlockQuest": "A Fixture of Fate",
    "location": "The Library",
    "description": "Removes class restrictions for gems unlocked via quests",
    "provides": "cross_class"
  },
  {
    "npcId": "lilly_roth",
    "name": "Lilly Roth",
    "act": 6,
    "unlockQuest": "Fallen from Grace",
    "location": "Lioneye's Watch (Act 6+)",
    "description": "Unlocks all gems regardless of class or quest completion",
    "provides": "all_gems"
  }
];

/**
 * Get gem availability for specific class
 */
export function getGemAvailabilityForClass(gemName, className) {
  const gem = gemAvailabilityData[gemName];
  if (!gem) return null;

  // Filter sources available to this class
  return gem.availability.filter(source =>
    source.classes.length === 0 || source.classes.includes(className)
  );
}

/**
 * Get earliest act where gem is available for class
 */
export function getEarliestAct(gemName, className) {
  const availability = getGemAvailabilityForClass(gemName, className);
  if (!availability || availability.length === 0) return null;

  return Math.min(...availability.map(a => a.act));
}

/**
 * Check if gem is available as quest reward for class
 */
export function isQuestReward(gemName, className) {
  const availability = getGemAvailabilityForClass(gemName, className);
  return availability && availability.some(a =>
    a.source === 'quest' &&
    (a.classes.length === 0 || a.classes.includes(className))
  );
}

/**
 * Get all gems available in specific act
 */
export function getGemsForAct(actNumber, className) {
  const actGems = [];

  for (const [gemName, gemData] of Object.entries(gemAvailabilityData)) {
    const availability = gemData.availability.filter(a =>
      a.act === actNumber &&
      (a.classes.length === 0 || a.classes.includes(className))
    );

    if (availability.length > 0) {
      actGems.push({
        ...gemData,
        actAvailability: availability
      });
    }
  }

  return actGems;
}

export default gemAvailabilityData;
