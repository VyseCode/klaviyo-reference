export type SimulatedMetrics = { recipients: number; delivered: number; opens: number; clicks: number; conversions: number; revenue: number };
export function deterministicMetrics(key: string, recipients: number): SimulatedMetrics {
  const hash = [...key].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  const delivered = Math.floor(recipients * 0.985);
  const opens = Math.floor(delivered * (0.31 + (hash % 11) / 100));
  const clicks = Math.floor(opens * (0.16 + (hash % 7) / 100));
  const conversions = recipients === 0 ? 0 : Math.max(1, Math.floor(clicks * (0.12 + (hash % 5) / 100)));
  return { recipients, delivered, opens, clicks, conversions, revenue: conversions * (72 + (hash % 49)) };
}
