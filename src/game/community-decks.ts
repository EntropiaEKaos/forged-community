export const COMMUNITY_DECK_IDS = ["ember_aggro", "tide_control"] as const;

export function isCommunityDeck(id: string) {
  return COMMUNITY_DECK_IDS.some((allowed) => allowed === id);
}
