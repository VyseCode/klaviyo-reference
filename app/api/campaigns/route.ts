import { campaignSchema } from "@/lib/schemas";
import { apiError, createRecord, listRecords } from "@/lib/services";
import Campaign from "@/models/Campaign";
export async function GET(request: Request) { try { return Response.json(await listRecords(Campaign, new URL(request.url).searchParams.get("q") ?? "")); } catch (error) { return apiError(error, 503); } }
export async function POST(request: Request) { try { const parsed = campaignSchema.safeParse(await request.json()); if (!parsed.success) return Response.json({ error: parsed.error.issues[0]?.message ?? "Invalid campaign" }, { status: 400 }); return Response.json(await createRecord(Campaign, parsed.data), { status: 201 }); } catch (error) { return apiError(error); } }
