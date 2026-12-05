import { model, models, Schema } from "mongoose";
const TemplateSchema = new Schema({ key: { type: String, required: true, unique: true, index: true }, name: { type: String, required: true }, category: { type: String, required: true }, channel: { type: String, enum: ["Email", "SMS"], required: true }, subject: { type: String, default: "" }, previewText: { type: String, default: "" }, content: { type: String, required: true } }, { timestamps: true });
export default models.Template || model("Template", TemplateSchema);
