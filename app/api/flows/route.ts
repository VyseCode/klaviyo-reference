import { flowSchema } from "@/lib/schemas";
import { apiError, createRecord, listRecords } from "@/lib/services";
import Flow from "@/models/Flow";
export async function GET(request: Request) { try { return Response.json(await listRecords(Flow, new URL(request.url).searchParams.get("q") ?? "")); } catch (error) { return apiError(error, 503); } }
export async function POST(request: Request) { try { const parsed = flowSchema.safeParse(await request.json()); if (!parsed.success) return Response.json({ error: parsed.error.issues[0]?.message ?? "Invalid flow" }, { status: 400 }); return Response.json(await createRecord(Flow, parsed.data), { status: 201 }); } catch (error) { return apiError(error); } }
