import { apiError, listRecords } from "@/lib/services";
import Profile from "@/models/Profile";
export async function GET(request: Request) { try { return Response.json(await listRecords(Profile, new URL(request.url).searchParams.get("q") ?? "")); } catch (error) { return apiError(error, 503); } }
