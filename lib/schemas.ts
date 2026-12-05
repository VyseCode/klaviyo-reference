import { z } from "zod";

const channel = z.enum(["Email", "SMS"]);
const condition = z.object({ field: z.string().min(1), operator: z.string().min(1), value: z.string().min(1) });
const variant = z.object({ name: z.string().min(1), subject: z.string(), content: z.string(), split: z.number().min(1).max(99) });
export const campaignSchema = z.object({
  key: z.string().min(1), name: z.string().min(2), channel, status: z.enum(["Draft", "Scheduled", "Sent"]).default("Draft"),
  subject: z.string().default(""), previewText: z.string().default(""), content: z.string().min(1), audienceKey: z.string().min(1), audienceName: z.string().min(1),
  scheduledAt: z.string().optional(), variants: z.array(variant).default([]), tags: z.array(z.string()).default([]),
});
export const segmentSchema = z.object({ key: z.string().min(1), name: z.string().min(2), description: z.string().default(""), conditions: z.array(condition).default([]), profileCount: z.number().int().nonnegative().default(0) });
export const flowSchema = z.object({ key: z.string().min(1), name: z.string().min(2), status: z.enum(["Draft", "Live", "Paused"]).default("Draft"), trigger: z.string().min(1), audienceKey: z.string().min(1), steps: z.array(z.object({ id: z.string(), type: z.string(), title: z.string().min(1), delay: z.string(), body: z.string() })).min(1), metrics: z.object({ active: z.number().default(0), revenue: z.number().default(0), conversion: z.number().default(0) }).default({ active: 0, revenue: 0, conversion: 0 }) });
export const templateSchema = z.object({ key: z.string().min(1), name: z.string().min(2), category: z.string().min(1), channel, subject: z.string().default(""), previewText: z.string().default(""), content: z.string().min(1) });
export const runSchema = z.object({ campaignKey: z.string().min(1) });
