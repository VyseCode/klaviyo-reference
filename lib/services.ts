import type { Model } from "mongoose";
import { connectDb } from "@/lib/db";

type RecordModel = Model<Record<string, unknown>>;
export async function listRecords(model: RecordModel, search = "") {
  await connectDb();
  const clean = search.trim();
  const searchable = ["key", "name", "email", "subject", "category", "channel", "status", "description", "city", "lifecycle", "trigger"];
  const fields = searchable.filter((field) => model.schema.path(field));
  const filter = clean && fields.length ? { $or: fields.map((field) => ({ [field]: { $regex: clean, $options: "i" } })) } : {};
  return model.find(filter).sort({ updatedAt: -1, createdAt: -1 }).lean().exec();
}
export async function createRecord(model: RecordModel, data: Record<string, unknown>) {
  await connectDb();
  return model.create(data);
}
export async function updateRecord(model: RecordModel, id: string, data: Record<string, unknown>) {
  await connectDb();
  return model.findByIdAndUpdate(id, { $set: data }, { new: true, runValidators: true }).lean().exec();
}
export async function deleteRecord(model: RecordModel, id: string) {
  await connectDb();
  return model.findByIdAndDelete(id).lean().exec();
}
export function apiError(error: unknown, status = 400) {
  const message = error instanceof Error ? error.message : "Unable to complete this demo action";
  return Response.json({ error: message }, { status });
}
