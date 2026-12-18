import type { CardRegionIdentity } from "./types";

/**
 * Browser-safe metadata for the built-in preset deck selector.
 *
 * Authoritative deck contents and validation remain in decks.ts/server paths.
 * Keeping the selector metadata isolated prevents client components from
 * pulling server runtime settings and PostgreSQL into the browser bundle.
 */
export interface PresetDeckOption {
  id: string;
  name: string;
  regions: CardRegionIdentity;
  emoji: string;
}

export const PRESET_DECK_OPTIONS: readonly PresetDeckOption[] = [
  { id: "ember_aggro", name: "Emberhold Blitz", regions: ["Emberhold"], emoji: "🔥" },
  { id: "tide_control", name: "Tidecall Control", regions: ["Tidecall"], emoji: "🌊" },
];
