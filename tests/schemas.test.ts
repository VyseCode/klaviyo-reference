import { describe, expect, it } from "vitest";
import { campaignSchema, flowSchema } from "../lib/schemas";

describe("marketing input validation", () => {
  it("accepts text-only email campaigns and default values", () => {
    const parsed = campaignSchema.parse({ key: "welcome", name: "Welcome note", channel: "Email", content: "Hi {{ first_name }}", audienceKey: "recent-buyers", audienceName: "Recent buyers" });
    expect(parsed.status).toBe("Draft");
    expect(parsed.variants).toEqual([]);
  });
  it("rejects unsafe split percentages and missing campaign copy", () => {
    expect(campaignSchema.safeParse({ key: "x", name: "Bad", channel: "Email", content: "Copy", audienceKey: "vip", audienceName: "VIP", variants: [{ name: "A", subject: "a", content: "a", split: 100 }] }).success).toBe(false);
    expect(campaignSchema.safeParse({ key: "x", name: "Bad", channel: "Email", audienceKey: "vip", audienceName: "VIP" }).success).toBe(false);
  });
  it("requires at least one visual flow step", () => {
    expect(flowSchema.safeParse({ key: "flow", name: "Welcome flow", status: "Draft", trigger: "Signup", audienceKey: "vip", steps: [] }).success).toBe(false);
  });
});
