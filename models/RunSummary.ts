import { model, models, Schema } from "mongoose";
const RunSummarySchema = new Schema({ campaignKey: { type: String, required: true, index: true }, campaignName: String, channel: String, runAt: { type: Date, default: Date.now }, metrics: { recipients: Number, delivered: Number, opens: Number, clicks: Number, conversions: Number, revenue: Number } }, { timestamps: true });
export default models.RunSummary || model("RunSummary", RunSummarySchema);
