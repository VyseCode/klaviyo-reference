import { model, models, Schema } from "mongoose";
const FlowStepSchema = new Schema({ id: String, type: String, title: String, delay: String, body: String }, { _id: false });
const FlowSchema = new Schema({ key: { type: String, required: true, unique: true, index: true }, name: { type: String, required: true }, status: { type: String, enum: ["Draft", "Live", "Paused"], default: "Draft" }, trigger: { type: String, required: true }, audienceKey: { type: String, required: true }, steps: { type: [FlowStepSchema], default: [] }, metrics: { active: { type: Number, default: 0 }, revenue: { type: Number, default: 0 }, conversion: { type: Number, default: 0 } } }, { timestamps: true });
export default models.Flow || model("Flow", FlowSchema);
