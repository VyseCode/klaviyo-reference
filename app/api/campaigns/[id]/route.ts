import { campaignSchema } from "@/lib/schemas";
import { apiError, deleteRecord, updateRecord } from "@/lib/services";
import Campaign from "@/models/Campaign";
type Context = { params: Promise<{ id: string }> };
export async function PUT(request: Request, context: Context) { try { const parsed = campaignSchema.safeParse(await request.json()); if (!parsed.success) return Response.json({ error: parsed.error.issues[0]?.message ?? "Invalid campaign" }, { status: 400 }); const result = await updateRecord(Campaign, (await context.params).id, parsed.data); return result ? Response.json(result) : Response.json({ error: "Campaign not found" }, { status: 404 }); } catch (error) { return apiError(error); } }
export async function DELETE(_request: Request, context: Context) { try { const result = await deleteRecord(Campaign, (await context.params).id); return result ? Response.json({ ok: true }) : Response.json({ error: "Campaign not found" }, { status: 404 }); } catch (error) { return apiError(error); } }
