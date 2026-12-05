import { flowSchema } from "@/lib/schemas";
import { apiError, deleteRecord, updateRecord } from "@/lib/services";
import Flow from "@/models/Flow";
type Context = { params: Promise<{ id: string }> };
export async function PUT(request: Request, context: Context) { try { const parsed = flowSchema.safeParse(await request.json()); if (!parsed.success) return Response.json({ error: parsed.error.issues[0]?.message ?? "Invalid flow" }, { status: 400 }); const result = await updateRecord(Flow, (await context.params).id, parsed.data); return result ? Response.json(result) : Response.json({ error: "Flow not found" }, { status: 404 }); } catch (error) { return apiError(error); } }
export async function DELETE(_request: Request, context: Context) { try { const result = await deleteRecord(Flow, (await context.params).id); return result ? Response.json({ ok: true }) : Response.json({ error: "Flow not found" }, { status: 404 }); } catch (error) { return apiError(error); } }
