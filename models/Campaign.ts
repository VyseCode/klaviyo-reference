import { model, models, Schema } from "mongoose";

const CampaignSchema = new Schema({
  key: { type: String, required: true, unique: true, index: true }, name: { type: String, required: true }, channel: { type: String, enum: ["Email", "SMS"], required: true },
  status: { type: String, enum: ["Draft", "Scheduled", "Sent"], default: "Draft" }, subject: { type: String, default: "" }, previewText: { type: String, default: "" }, content: { type: String, required: true },
  audienceKey: { type: String, required: true }, audienceName: { type: String, required: true }, scheduledAt: String, sentAt: String,
  variants: [{ name: String, subject: String, content: String, split: Number }],
  stats: { recipients: { type: Number, default: 0 }, delivered: { type: Number, default: 0 }, opens: { type: Number, default: 0 }, clicks: { type: Number, default: 0 }, conversions: { type: Number, default: 0 }, revenue: { type: Number, default: 0 } },
  tags: [String],
}, { timestamps: true });
export default models.Campaign || model("Campaign", CampaignSchema);
