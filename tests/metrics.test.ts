import { describe, expect, it } from "vitest";
import { deterministicMetrics } from "../lib/metrics";

describe("deterministic demo metrics", () => {
  it("returns the same metrics for repeated runs of the same campaign", () => {
    expect(deterministicMetrics("summer-edit", 12000)).toEqual(deterministicMetrics("summer-edit", 12000));
  });
  it("keeps delivery and engagement counts within their parent counts", () => {
    const result = deterministicMetrics("welcome", 1000);
    expect(result.delivered).toBeLessThanOrEqual(result.recipients);
    expect(result.opens).toBeLessThanOrEqual(result.delivered);
    expect(result.clicks).toBeLessThanOrEqual(result.opens);
    expect(result.conversions).toBeLessThanOrEqual(result.clicks);
    expect(result.revenue).toBeGreaterThan(0);
  });
  it("returns zero conversions for an empty audience", () => {
    expect(deterministicMetrics("empty", 0)).toMatchObject({ recipients: 0, delivered: 0, conversions: 0, revenue: 0 });
    expect(deterministicMetrics("one-profile", 1).conversions).toBe(0);
  });
});
