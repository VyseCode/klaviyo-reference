import { segmentSchema } from "@/lib/schemas";
import { apiError, createRecord, listRecords } from "@/lib/services";
import Segment from "@/models/Segment";
export async function GET(request: Request) { try { return Response.json(await listRecords(Segment, new URL(request.url).searchParams.get("q") ?? "")); } catch (error) { return apiError(error, 503); } }
export async function POST(request: Request) { try { const parsed = segmentSchema.safeParse(await request.json()); if (!parsed.success) return Response.json({ error: parsed.error.issues[0]?.message ?? "Invalid segment" }, { status: 400 }); return Response.json(await createRecord(Segment, parsed.data), { status: 201 }); } catch (error) { return apiError(error); } }
