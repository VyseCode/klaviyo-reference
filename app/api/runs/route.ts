import { runSchema } from "@/lib/schemas";
import { connectDb } from "@/lib/db";
import { apiError, listRecords } from "@/lib/services";
import { simulateCampaign } from "@/lib/simulation";
import RunSummary from "@/models/RunSummary";
export async function GET() { try { return Response.json(await listRecords(RunSummary)); } catch (error) { return apiError(error, 503); } }
export async function POST(request: Request) { try { const parsed = runSchema.safeParse(await request.json()); if (!parsed.success) return Response.json({ error: "Select a campaign to simulate" }, { status: 400 }); await connectDb(); return Response.json(await simulateCampaign(parsed.data.campaignKey)); } catch (error) { return apiError(error); } }
