import { model, models, Schema } from "mongoose";
const SegmentSchema = new Schema({ key: { type: String, required: true, unique: true, index: true }, name: { type: String, required: true }, description: { type: String, default: "" }, conditions: [{ field: String, operator: String, value: String }], profileCount: { type: Number, default: 0 } }, { timestamps: true });
export default models.Segment || model("Segment", SegmentSchema);
