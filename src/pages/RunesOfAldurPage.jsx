/**
 * RunesOfAldurPage — Long-form summary of PoE 2 patch 0.5
 * ("Return of the Ancients" / Runes of Aldur).
 *
 * Sanitized render of the cached patch-notes summary at
 * .claude/knowledge/poe2/cached/0.5-announcement.md (gitignored, internal).
 * Content pass 2026-05-22 against the official 0.5 patch notes (forum thread
 * 3932540, published 2026-05-21). Summary + attribution only — never a
 * verbatim repost of GGG's patch notes.
 *
 * Pattern mirrors PrivacyPage — flat document, max-w-3xl, zinc styling,
 * inline Section / Callout / ExtLink helpers. No league theming yet.
 */
import { Link } from 'react-router-dom';

const LAUNCH_DATE = '2026-05-29 13:00 PDT';
const PATCH_NOTES_URL = 'https://www.pathofexile.com/forum/view-thread/3932540';

export default function RunesOfAldurPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-10 pb-12">
      {/* Header */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-cyan-500/20 text-cyan-300">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" aria-hidden="true" />
            Path of Exile 2 · 0.5
          </span>
        </div>
        <h1 className="text-3xl font-bold text-zinc-100 leading-tight">
          Runes of Aldur — Path of Exile 2 patch 0.5, explained
        </h1>
        <p className="text-sm text-zinc-500">
          Updated 2026-05-22 from the{' '}
          <a href={PATCH_NOTES_URL} target="_blank" rel="noopener noreferrer" className="text-cyan-400/80 hover:text-cyan-300">
            official 0.5 patch notes
          </a>{' '}
          (published 2026-05-21). A plain-language digest with sources — not a copy of GGG's full notes.
          Launched <strong className="text-zinc-300">{LAUNCH_DATE}</strong>.
        </p>
      </div>

      <Callout color="amber">
        <strong>Archived:</strong> this page covers patch 0.5. The Runes of Aldur and
        Forbidden Rites leagues ended on 2026-12-07, and Path of Exile 2 1.0 launched
        on 2026-12-11 with the Conquerors of Wraeclast league. Some of what follows
        changed in 1.0, including the Atlas tree and the campaign, which no longer
        has Interludes.
      </Callout>

      <Callout color="cyan">
        <strong>The headline:</strong> 0.5 ("Return of the Ancients") launched{' '}
        <strong>{LAUNCH_DATE}</strong> on PC and consoles. The league was{' '}
        <strong>Runes of Aldur</strong>. The Atlas tree expanded to 300+ allocatable
        nodes. It added two new ascendancies (Spirit Walker for Huntress, Martial Artist
        for Monk), a new defensive resource called Runic Ward, a new family of
        Kalguuran skill gems that consumed it, and 100+ new runes powering the
        league's crafting loop. It was the final major Early Access patch before 1.0.
      </Callout>

      {/* ═══ Headline facts ═══ */}
      <Section title="Headline facts">
        <table className="w-full text-sm">
          <tbody className="divide-y divide-white/[0.04]">
            <Row label="League name" value="Runes of Aldur" />
            <Row label="Patch number" value="0.5.0" />
            <Row label="Patch nickname" value="Return of the Ancients" />
            <Row label="Reveal date" value="2026-05-07 13:00 PDT (GGG Live on Twitch)" />
            <Row label="Launch date" value="2026-05-29 13:00 PDT / 20:00 UTC" />
            <Row label="Full patch notes" value="Published 2026-05-21 04:00 UTC (official forum)" />
            <Row label="Pre-1.0 status" value="Final major Early Access patch before 1.0, which launched 2026-12-11" />
            <Row
              label="Total content scale"
              value={`50+ hours of new endgame content · 5 storylines · 15 bosses (4 Pinnacle) · 40+ new uniques`}
            />
          </tbody>
        </table>
      </Section>

      {/* ═══ New ascendancies ═══ */}
      <Section title="New ascendancies in 0.5">
        <p>
          At the time, GGG said all classes then in the game would have full
          ascendancy sets by 1.0; only these two shipped in 0.5.
        </p>
        <div className="bg-zinc-900/60 border border-white/[0.06] rounded-lg divide-y divide-white/[0.04]">
          <AscendancyRow
            name="Spirit Walker"
            klass="Huntress"
            identity="Communes with Azmerian animal spirits — Stag, Owl, Bear. Specialize in one or combine all three. Signature ability The Natural Order allows taming unique boss beasts as companions. Idolatry notable buffs based on socketed Idols."
          />
          <AscendancyRow
            name="Martial Artist"
            klass="Monk"
            identity="Channels to spawn mirages that mimic skills, generates damaging bells, sockets up to 5 additional Runes, augments glove stats. Two notable paths — Way of the Mountain (stone-based mitigation) and Way of the Stonefist (gloves transform into stone variants with stronger mods)."
          />
        </div>
        <p className="text-xs text-zinc-500">
          During 0.5, poe2db.tw briefly listed two additional ascendancies (Divinity,
          Bloodreaver). They were data-mined from the GGPK, not part of GGG's 0.5
          announcements, so this page left them out.
        </p>
      </Section>

      {/* ═══ Atlas overhaul ═══ */}
      <Section title="Atlas tree — completely rebuilt">
        <p>
          0.5 fully rebuilt the atlas passive tree. It contained{' '}
          <strong className="text-zinc-100">300+ nodes</strong>, and every node
          could eventually be allocated — no more permanent respec lockouts.
          Multi-choice nodes functioned as build-defining options rather than
          mandatory respecs.
        </p>
        <p>
          The layout shifted from open exploration to a quest-based structure:
          questlines led to all endgame bosses, removing the need to farm keys.
        </p>
        <p>
          Three new <strong className="text-zinc-100">Atlas Masters</strong>{' '}
          offered ascendancy-style trees on the atlas itself. Each Master had a{' '}
          <strong className="text-zinc-100">12-node sub-tree of which only 4 could be selected at a time</strong>
          — but all three Masters could be active simultaneously, and you could change
          the 4-of-12 selection at any time with no respec cost. Each was unlocked
          by its own questline:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>Jado's Spycraft</strong> — unlocked by clearing an anomaly map near the start. Options included more Rares, more Uniques, or an extra modifier on corrupted Waystones.</li>
          <li><strong>Hilda's Hunting</strong> — unlocked at Hilda's Campsite. Bossing-focused, e.g. a chance to upgrade Map Bosses to Powerful Map Bosses.</li>
          <li><strong>Doryani's Science</strong> — unlocked by clearing a corruption nexus. Node-level bonuses were not fully enumerated in the 0.5 coverage.</li>
        </ul>
        <p>
          The endgame was restructured around a fortress at the atlas centre — its maps
          granted the atlas passive points, and clearing them all gave enough to
          fully allocate the tree. The fortress housed the returning Arbiter of
          Ash and an unnamed deeper pinnacle boss at its core.
        </p>
        <Callout color="amber">
          Pre-announcement chatter said the atlas would expand from ~8 to 40+
          nodes. The actual number was <strong>300+</strong> — about 7× bigger
          than expected.
        </Callout>
      </Section>

      {/* ═══ Runes of Aldur (league mechanic) ═══ */}
      <Section title="Runes of Aldur — Ezomyte Runesmithing">
        <p>
          Introduced via NPC <strong className="text-zinc-100">Farrow</strong>,
          a young Ezomyte blacksmith rescued early in the campaign. After
          rescue, every area contained an{' '}
          <strong className="text-zinc-100">Ezomyte Remnant</strong> — an
          ancient stone with pre-inscribed rune slots. Players filled the
          remaining slots with their own rune choices to determine rewards.
        </p>
        <Section title="The loop" level={3}>
          <ol className="list-decimal pl-5 space-y-1">
            <li>Find a Remnant guarded by monsters; pre-inscribed slots were already populated.</li>
            <li>Fill remaining slots with chosen runes — different combinations yielded different rewards, tracked in the UI.</li>
            <li>Activating the Remnant resurrected the nearby dead with buffs corresponding to your rune choices. Re-engage the empowered enemies to claim rewards.</li>
            <li>Rewards ranged from basic currency to socketable runes with specific properties.</li>
          </ol>
          <p>
            Rune slot count and reward quality scaled with{' '}
            <strong>area level and monster density</strong>.
          </p>
        </Section>
        <Section title="Persistent progression" level={3}>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Permanent Runebook</strong> recorded every discovered rune combination.</li>
            <li><strong>Runeforging</strong> — a crafting system using Remnant materials (notably Verisium).</li>
            <li><strong>8-challenge reward path</strong> culminated in a full microtransaction armour set.</li>
          </ul>
        </Section>
      </Section>

      {/* ═══ Runic Ward & Kalguuran gems ═══ */}
      <Section title="Runic Ward — a new defensive resource">
        <p>
          In 0.5, Runic Ward was a new defence layer alongside health, mana, and energy shield. It{' '}
          <strong className="text-zinc-100">kicked in once you reached 1 life</strong>,
          letting you keep surviving while the Ward took damage, and it{' '}
          <strong className="text-zinc-100">regenerated independently of your life</strong>.
          It was added to gear through Verisium Runeforging (unlocked in Act 1).
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Armours <strong>below item level 55</strong> gained Runic Ward with no downside.</li>
          <li>Armours <strong>at or above item level 55</strong> traded some of their regular base defences for it.</li>
          <li>Runeforging could either <em>add</em> Runic Ward to an item or <em>replace</em> its defensive mods for a large amount of Ward.</li>
        </ul>
      </Section>

      <Section title="Kalguuran skill gems">
        <p>
          A new family of <strong className="text-zinc-100">21 skill gems + 8 support gems</strong>{' '}
          shipped with 0.5. They:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>Consumed Runic Ward instead of mana.</strong></li>
          <li><strong>Had no attribute or weapon requirements</strong> — colorless and any-build accessible, on any class. A meaningful break from PoE 2's typical attribute gating.</li>
        </ul>
        <p className="text-xs text-zinc-500">
          The confirmed roster includes Frostflame Nova, Conductive Runes, Runic
          Reprieve, Skyfall, Triskelion Cascade, and Voltaic Barrier, among
          others. (Two early data-mined names — "Runic Infusion" and "Concussive
          Runes" — didn't survive verbatim into the final list.)
        </p>
      </Section>

      {/* ═══ Crafting expansion ═══ */}
      <Section title="Crafting expansion">
        <p>
          0.5 brought a substantial crafting expansion centred on the league's runes.
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong>Over 100 new runes / crafting currencies</strong> in total.</li>
          <li>
            <strong>Runeforging</strong> (Verisium-based + others). Outcomes
            included adding Runic Ward to items, replacing defensive modifiers
            with substantial Runic Ward, adding new modifiers to existing
            uniques, and{' '}
            <strong>upgrading low-tier uniques into late-game-viable versions</strong>.
          </li>
          <li><strong>Mystic Refuge in Act 3</strong> — a unique-upgrade station gated through the campaign.</li>
          <li><strong>Alloys</strong> — added atypical / normally-unavailable modifiers to items. Same shape as a targeted Chaos Orb.</li>
          <li><strong>Liquid Emotions</strong> — the existing amulet-anointing currency (3 emotions enchant a passive-tree notable onto your amulet) could, from 0.5, <em>also</em> craft modifiers on Jewels.</li>
          <li>
            <strong>Timelost Jewels</strong> — a new jewel class crafted with the new emotion families:{' '}
            <strong>10 Ancient Emotions</strong> (Atlas-tree-gated) crafted them,{' '}
            <strong>3 Potent Emotions</strong> (from Delirious map bosses) crafted off-pool mods on normal Jewels, and{' '}
            <strong>3 Ancient Potent Emotions</strong> crafted off-pool mods on Timelost Jewels. Potent Emotions could also instill off-tree notables onto amulets.
          </li>
          <li>Augment Kalguuran uniques in new ways (specific mechanics not detailed).</li>
        </ul>
      </Section>

      {/* ═══ Endgame mechanic reworks ═══ */}
      <Section title="Endgame mechanic reworks">
        <p>
          All five major atlas mechanics got questlines, new pinnacle bosses,
          and atlas-tree integration:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>Delirium</strong> — added visible depth indicator.</li>
          <li><strong>Breach</strong> — redesigned to reward sustained engagement; new enrage phases.</li>
          <li><strong>Ritual</strong> — restricted to <em>Uniques and Omens only</em> (significant scope cut).</li>
          <li><strong>Expedition</strong> — expanded into an ocean exploration system.</li>
          <li><strong>Abyss</strong> — extended with questlines and Abyssal Depths boss encounters.</li>
        </ul>
      </Section>

      {/* ═══ QoL & other ═══ */}
      <Section title="Quality of life">
        <ul className="list-disc pl-5 space-y-1">
          <li>
            <strong>In-game Build Guide system</strong> — community creators
            publish <code>.build</code> files (passive trees, gem selections,
            item suggestions, level notes) that import directly in-client. The{' '}
            <code>.build</code> JSON format is publicly documented in GGG's
            developer docs; in 0.5 the client read these files but couldn't author
            them in-game.
          </li>
          <li><strong>Campaign difficulty reduced</strong> with better navigation aids (signs, environmental cues, cracks/trails).</li>
          <li><strong>Dreadnought mission shortened</strong> to a single map.</li>
          <li>Infinite Atlas gained fixed points of interest.</li>
        </ul>
      </Section>

      {/* ═══ What the patch notes resolved ═══ */}
      <Section title="What the patch notes settled">
        <p>
          Open questions from the announcement era, now answered by the 0.5
          patch notes:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>
            <strong className="text-zinc-200">Waystones — changed, not overhauled.</strong>{' '}
            11 modifiers removed from the pool, ~18 moved between prefix and
            suffix, and bonus values retuned (more Monster Effectiveness, Pack
            Size, Rarity, etc.). The T1–T16 tier structure stayed intact. Waystones
            also had to be identified before use.
          </li>
          <li>
            <strong className="text-zinc-200">Spirit, weapon sets, and charms — unchanged at the system level.</strong>{' '}
            No reworks; only a few item/keystone tweaks (e.g. Soul Mantle
            granted +75 Spirit in 0.5, Eternal Rage had to be active in both weapon sets).
          </li>
        </ul>
        <p className="text-xs text-zinc-500">
          Still not addressed in these notes: a PoE 1-style Currency Exchange,
          auction-house-equivalent trade improvements, and any Trial of the
          Sekhemas / Trial of Chaos changes.
        </p>
      </Section>

      {/* ═══ Sources ═══ */}
      <Section title="Sources">
        <p className="text-xs">
          Primary source is GGG's official 0.5 patch notes, cross-checked
          against Maxroll's patch-notes coverage and poe2db data-mining. Earlier
          announcement recaps retained for the reveal-livestream details.
        </p>
        <div className="bg-zinc-900/60 border border-white/[0.06] rounded-lg divide-y divide-white/[0.04]">
          <SourceRow name="Official — Content Update 0.5.0 patch notes" href={PATCH_NOTES_URL} />
          <SourceRow name="Official — PoE 2 developer docs (.build format)" href="https://www.pathofexile.com/developer/docs/game" />
          <SourceRow name="Maxroll PoE 2 — 0.5.0 patch notes" href="https://maxroll.gg/poe2/news/0-5-0-patch-notes-return-of-the-ancients" />
          <SourceRow name="poe2db.tw — data-mined 0.5 content" href="https://poe2db.tw/us/" />
          <SourceRow name="Maxroll PoE 2 — patch 0.5 reveal summary" href="https://maxroll.gg/poe2/news/patch-0-5-return-of-the-ancients-reveal-summary" />
          <SourceRow name="Mobalytics — 0.5 livestream summary" href="https://mobalytics.gg/poe-2/guides/0-5-return-of-the-ancients-content-livestream-summary" />
          <SourceRow name="PCGamesN — endgame rework" href="https://www.pcgamesn.com/path-of-exile-2/patch-0-5-return-of-the-ancients-endgame-rework" />
          <SourceRow name="aRPG Timeline — PoE 2 page" href="https://www.arpg-timeline.com/game/path-of-exile2" />
        </div>
      </Section>

      {/* Footer */}
      <div className="border-t border-white/5 pt-6 flex items-center justify-between text-xs text-zinc-600">
        <Link to="/poe2" className="text-cyan-400/80 hover:text-cyan-300">← Back to PoE 2 home</Link>
        <span>Fan-made · not affiliated with Grinding Gear Games</span>
      </div>
    </div>
  );
}

// ─── Reusable sub-components ─────────────────────────────────────────────────

function Section({ title, level = 2, children }) {
  const Tag = level === 2 ? 'h2' : 'h3';
  const size = level === 2 ? 'text-xl' : 'text-base';
  return (
    <section>
      <Tag className={`${size} font-semibold text-zinc-200 mb-3`}>{title}</Tag>
      <div className="text-sm leading-relaxed text-zinc-300 space-y-3">{children}</div>
    </section>
  );
}

function Callout({ color, children }) {
  const colors = {
    cyan: 'bg-cyan-500/10 border-cyan-500/30 text-cyan-200',
    amber: 'bg-amber-500/10 border-amber-500/30 text-amber-200',
  };
  return (
    <div className={`border rounded-lg p-4 text-sm leading-relaxed ${colors[color]}`}>
      {children}
    </div>
  );
}

function Row({ label, value }) {
  return (
    <tr>
      <td className="py-2 pr-4 text-zinc-500 align-top text-xs uppercase tracking-wider sm:whitespace-nowrap">{label}</td>
      <td className="py-2 text-zinc-300">{value}</td>
    </tr>
  );
}

function AscendancyRow({ name, klass, identity }) {
  return (
    <div className="p-4">
      <div className="flex items-baseline gap-2">
        <strong className="text-zinc-100">{name}</strong>
        <span className="text-xs text-zinc-500">·</span>
        <span className="text-xs text-cyan-300/80">{klass}</span>
      </div>
      <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">{identity}</p>
    </div>
  );
}

function SourceRow({ name, href }) {
  return (
    <div className="px-4 py-2.5 flex items-center justify-between gap-4">
      <span className="text-xs text-zinc-300 truncate">{name}</span>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-xs text-amber-400 hover:text-amber-300 whitespace-nowrap flex-shrink-0"
      >
        Source &rarr;
      </a>
    </div>
  );
}
