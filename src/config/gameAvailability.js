/*
 * gameAvailability.js — which game the site is built around right now.
 *
 * A legacy game still works, but it is not being kept up to date, so the UI
 * steers away from it:
 *   - every visit starts in DEFAULT_GAME; a legacy game is never remembered
 *     as the visitor's pick (GameContext);
 *   - `/` opens the default game's home;
 *   - its tab in the game switcher is muted and tagged "Legacy";
 *   - every page of it carries LegacyGameBanner, with one click back.
 * Opening a legacy tool's link directly still works: the URL wins, the banner
 * says what the visitor is looking at.
 *
 * To make PoE 1 a first-class game again, empty LEGACY_GAMES and set
 * DEFAULT_GAME back to 'poe1'. Nothing else changes.
 */
export const LEGACY_GAMES = ['poe1'];
export const DEFAULT_GAME = 'poe2';

export function isGameLegacy(game) {
  return LEGACY_GAMES.includes(game);
}
