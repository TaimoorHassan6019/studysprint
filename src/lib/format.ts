/** "0 cards", "1 card", "12 cards" */
export function formatCardCount(count: number): string {
  return `${count} ${count === 1 ? "card" : "cards"}`;
}
