#!/usr/bin/env python3
"""
Parse poe2db.tw/us/Liquid_Emotions raw HTML into structured anointing data.

Source : poe2db.tw/us/Liquid_Emotions (datamined)
Outputs:
  - src/data/poe2/anointing/emotions.json      (10 base + 3 Potent emotions)
  - src/data/poe2/anointing/combinations.json   (ordered triple -> notable)

Re-run: fetch the page to scripts/poe2-data/.cache/liquid_emotions.html, then

    python parse-liquid-emotions.py [--date YYYY-MM-DD] [--patch X.Y.Z]
                                    [--tree data.json --tree-ref owner/repo@sha]

It is idempotent and overwrites the JSON outputs. --date is the day the page was
fetched (default: the cached file's modified date). --tree is GGG's passive tree
export (grindinggear/poe2-skilltree-export data.json): its nodes carry the same
ordered recipes, so every scraped triple is checked against it, the effect text
is taken from the node (the game's wording; the page has plural slips and hidden
stats), and the script stops if a triple names a different passive.

Provenance: every output carries _meta with scrapedAt. ORDERED triples are preserved verbatim from the page (slot sequence kept).

`effect` holds one stat line per row, joined with "\\n".
"""
import datetime
import json
import os
import re
import sys
from html import unescape

REPO = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
HTML_PATH = os.path.join(REPO, "scripts", "poe2-data", ".cache", "liquid_emotions.html")
OUT_DIR = os.path.join(REPO, "src", "data", "poe2", "anointing")
# The patch the page shows. poe2db prints no version, so confirm with --tree.
PATCH = "1.0.1"


def arg(name, default=None):
    return sys.argv[sys.argv.index(name) + 1] if name in sys.argv else default

# Emotion item-page slug (the href on each emotion link) -> (slug, displayName, tier).
# Potent emotions (Contempt / Ferocity / Melancholy) also instill amulets.
EMOTION_META = {
    "Diluted_Liquid_Ire":            ("ire",        "Ire",        "diluted"),
    "Diluted_Liquid_Guilt":          ("guilt",      "Guilt",      "diluted"),
    "Diluted_Liquid_Greed":          ("greed",      "Greed",      "diluted"),
    "Liquid_Paranoia":               ("paranoia",   "Paranoia",   "standard"),
    "Liquid_Envy":                   ("envy",       "Envy",       "standard"),
    "Liquid_Disgust":                ("disgust",    "Disgust",    "standard"),
    "Liquid_Despair":                ("despair",    "Despair",    "standard"),
    "Concentrated_Liquid_Fear":      ("fear",       "Fear",       "concentrated"),
    "Concentrated_Liquid_Suffering": ("suffering",  "Suffering",  "concentrated"),
    "Concentrated_Liquid_Isolation": ("isolation",  "Isolation",  "concentrated"),
    "Potent_Liquid_Contempt":        ("contempt",   "Contempt",   "potent"),
    "Potent_Liquid_Ferocity":        ("ferocity",   "Ferocity",   "potent"),
    "Potent_Liquid_Melancholy":      ("melancholy", "Melancholy", "potent"),
}


def strip_tags(s):
    return unescape(re.sub(r"<[^>]+>", "", s)).strip()


def collapse_ws(s):
    return re.sub(r"\s+", " ", s).strip()


def effect_lines(html):
    """One entry per stat line. Each line is its own <div>; a <br> inside one is
    only a wrap in the middle of a sentence."""
    lines = []
    for m in re.finditer(r'<div class="[^"]*">((?:(?!<div).)*?)</div>', html, re.S):
        text = collapse_ws(strip_tags(re.sub(r"<br\s*/?>", " ", m.group(1))))
        if text:
            lines.append(text)
    return lines


# poe2db prints stats the game hides as their internal id and value,
# e.g. "can see monster categories [1]". They are not tooltip text.
HIDDEN_STAT = re.compile(r"^[a-z][^A-Z]* \[-?\d+\]$")


def tree_lines(stats):
    """Tooltip lines from a tree node's stats: "[Tag|shown text]" markup removed.
    A newline inside a stat is a wrap in mid-sentence, except before a bullet or
    after a blank line, where it starts a new line."""
    lines = []
    for stat in stats:
        text = re.sub(r"\[([^\]|]*\|)?([^\]]*)\]", r"\2", stat)
        text = re.sub(r"\n{2,}|\n+(?=\u2022)", "\x00", text).replace("\n", " ")
        lines += [collapse_ws(part) for part in text.split("\x00") if part.strip()]
    return lines


def check_against_tree(recipes, tree_path):
    """Compare each triple with the recipe on GGG's tree node, and take the effect
    text from the node: it is the game's own wording. Returns a summary."""
    tree_id = {href: href.replace("_", "") for href in EMOTION_META}
    slug_to_tree = {meta[0]: tree_id[href] for href, meta in EMOTION_META.items()}
    nodes = json.load(open(tree_path, "r", encoding="utf-8"))["nodes"]
    nodes = nodes.values() if isinstance(nodes, dict) else nodes
    by_triple = {}
    for n in nodes:
        if n.get("recipe"):
            by_triple.setdefault("|".join(n["recipe"]), []).append(n)
    if len(by_triple) < 500:
        sys.exit(f"tree export has only {len(by_triple)} recipes - wrong file or format changed?")

    wrong, missing, seen, reworded = [], [], set(), 0
    for r in recipes:
        key = "|".join(slug_to_tree[s] for s in r["e"])
        seen.add(key)
        hits = by_triple.get(key)
        node = next((n for n in hits or [] if n["name"].strip() == r["notable"]), None)
        if not hits:
            missing.append(f'{"/".join(r["e"])}: {r["notable"]}')
        elif not node:
            wrong.append(f'{"/".join(r["e"])}: page "{r["notable"]}", tree "{hits[0]["name"].strip()}"')
        elif node.get("stats"):
            effect = "\n".join(tree_lines(node["stats"]))
            reworded += effect != r.get("effect")
            r["effect"] = effect
    tree_only = sorted(
        f'{n["name"].strip()} ({", ".join(n["recipe"])})'
        for key, hits in by_triple.items() if key not in seen for n in hits
    )
    return {"treeRecipes": sum(len(h) for h in by_triple.values()),
            "matched": len(recipes) - len(wrong) - len(missing),
            "effectTextFromTree": reworded,
            "differentPassive": wrong, "notInTree": missing, "treeOnly": tree_only}


def main():
    if not os.path.exists(HTML_PATH):
        sys.exit(f"HTML fixture not found: {HTML_PATH}\n"
                 "Fetch it first: curl -L -A '<UA>' "
                 "https://poe2db.tw/us/Liquid_Emotions -o " + HTML_PATH)

    html = open(HTML_PATH, "r", encoding="utf-8").read()
    scraped_at = arg("--date") or datetime.date.fromtimestamp(os.path.getmtime(HTML_PATH)).isoformat()
    patch = arg("--patch", PATCH)
    provenance = f"datamined, patch {patch}"

    # Isolate the "Liquid Emotions Passives" tab pane to avoid catching the
    # 10 item-definition cards / unrelated PassiveSkills links elsewhere.
    start = html.find('id="LiquidEmotionsPassives"')
    if start == -1:
        sys.exit("Could not locate LiquidEmotionsPassives section.")
    # The section runs to the next top-level tab-pane id (or EOF). Find the
    # next `tab-pane` after a healthy offset.
    nxt = html.find('class="tab-pane fade"', start + 50)
    # Cut before the next pane's own opening tag, not in the middle of it.
    if nxt != -1:
        nxt = html.rfind("<div", start, nxt)
    section = html[start:nxt] if nxt != -1 else html[start:]

    # Header count.
    m = re.search(r"Liquid Emotions Passives\s*/(\d+)", section)
    header_count = int(m.group(1)) if m else None

    # Each recipe is a <div class="col"> ... </div> card. Split on the col
    # boundary; each card holds one PassiveSkills anchor + one property block
    # with three emotion anchors (emotion item links).
    cards = re.split(r'<div class="col">', section)[1:]

    recipes = []
    by_triple = {}
    notable_ids_seen = {}
    skipped = 0
    repeated = 0
    multi_emotion_anchor_warn = 0

    for card in cards:
        # Notable name + skill id.
        nm = re.search(
            r'<a class="PassiveSkills"\s+data-hover="[^"]*"\s+href="([^"]*)">([^<]+)</a>',
            card,
        )
        if not nm:
            skipped += 1
            continue
        skill_id = nm.group(1)
        notable = unescape(nm.group(2)).strip()

        # Ordered emotion sequence: every emotion item link inside the
        # property block, in document order = slot order.
        prop = re.search(r'<div class="property">(.*?)<div class="separator">', card, re.S)
        prop_html = prop.group(1) if prop else card
        emo_ids = re.findall(r'class="BlightCraftingItems" href="([^"]+)"', prop_html)
        if len(emo_ids) != 3:
            # If not exactly 3, skip honestly rather than guess.
            skipped += 1
            multi_emotion_anchor_warn += 1
            continue
        try:
            seq = [EMOTION_META[e][0] for e in emo_ids]
        except KeyError:
            skipped += 1
            continue

        # Effect text: the mod div(s) after the separator, one stat line each.
        eff = re.search(r'<div class="separator"></div>(.*)$', card, re.S)
        lines = effect_lines(eff.group(1)) if eff else []
        flat = collapse_ws(strip_tags(re.sub(r"</div>|<br\s*/?>", " ", eff.group(1)))) if eff else ""
        if " ".join(lines) != flat:
            sys.exit(f'"{notable}": stat lines lose or add text - card layout changed?\n'
                     f"  lines: {lines}\n  all text: {flat}")

        lines = [l for l in lines if not HIDDEN_STAT.match(l)]
        rec = {"e": seq, "notable": notable, "id": skill_id}
        if lines:
            rec["effect"] = "\n".join(lines)

        # One triple gives one passive. The page repeating a card is harmless;
        # the same triple with a different passive is not.
        key = "|".join(seq)
        if key in by_triple:
            if by_triple[key] != rec:
                sys.exit(f'{key} is listed twice with different results: '
                         f'"{by_triple[key]["notable"]}" and "{notable}"')
            repeated += 1
            continue
        by_triple[key] = rec
        recipes.append(rec)
        notable_ids_seen[skill_id] = notable

    if len(recipes) < 500:
        sys.exit(f"only {len(recipes)} recipes parsed ({skipped} cards skipped) - page layout changed?")

    # Two triples sharing a name is fine when they are two passives (the tree has
    # a few namesakes). Sharing a name AND differing in effect is listed so a
    # placeholder name on the page ("Puppet Master chance", 0.5.5) gets noticed.
    by_name = {}
    for r in recipes:
        by_name.setdefault(r["notable"], []).append(r)
    namesakes = sorted(n for n, rs in by_name.items() if len({r.get("effect") for r in rs}) > 1)

    tree_path = arg("--tree")
    tree_check = check_against_tree(recipes, tree_path) if tree_path else None
    if tree_check:
        tree_check = {"export": arg("--tree-ref", os.path.basename(tree_path)), **tree_check}

    meta_common = {
        "source": "poe2db.tw/us/Liquid_Emotions",
        "scrapedAt": scraped_at,
        "patch": patch,
        "provenance": provenance,
    }

    # ---- emotions.json ----
    emotions = [
        {"id": slug, "displayName": disp, "tier": tier}
        for (slug, disp, tier) in EMOTION_META.values()
    ]

    os.makedirs(OUT_DIR, exist_ok=True)
    with open(os.path.join(OUT_DIR, "emotions.json"), "w", encoding="utf-8", newline="\n") as f:
        json.dump(
            {
                "_meta": {**meta_common, "count": len(emotions)},
                "emotions": emotions,
            },
            f,
            indent=2,
            ensure_ascii=False,
        )

    # ---- combinations.json ----
    with open(os.path.join(OUT_DIR, "combinations.json"), "w", encoding="utf-8", newline="\n") as f:
        json.dump(
            {
                "_meta": {
                    **meta_common,
                    "ordered": True,
                    "headerCount": header_count,
                    "count": len(recipes),
                    "sameNameDifferentPassive": namesakes,
                    **({"treeCheck": tree_check} if tree_check else {}),
                },
                "recipes": recipes,
            },
            f,
            indent=0,
            ensure_ascii=False,
            separators=(",", ":"),
        )

    print(f"header /{header_count} -> captured {len(recipes)} recipes "
          f"({len(notable_ids_seen)} distinct notable ids); skipped {skipped} cards "
          f"({multi_emotion_anchor_warn} not-exactly-3-emotion); {repeated} repeated cards dropped")
    print(f"same name, different passive: {namesakes or 'none'}")
    if tree_check:
        print(f"effect text taken from the tree; it differs from the page on {tree_check['effectTextFromTree']} recipes")
        print(f"tree check vs {tree_check['export']}: {tree_check['matched']}/{len(recipes)} match; "
              f"{len(tree_check['differentPassive'])} different passive, "
              f"{len(tree_check['notInTree'])} not in tree, {len(tree_check['treeOnly'])} only in tree")
        for label in ("differentPassive", "notInTree", "treeOnly"):
            for row in tree_check[label]:
                print(f"  {label}: {row}")
        if tree_check["differentPassive"]:
            sys.exit("page and tree disagree - outputs written, do not ship them unchecked")


if __name__ == "__main__":
    main()
