import { model, models, Schema } from "mongoose";
const ProfileSchema = new Schema({ key: { type: String, required: true, unique: true, index: true }, name: String, email: String, city: String, lifecycle: String, lastOrder: String, totalSpent: Number, orders: Number, tags: [String] }, { timestamps: true });
export default models.Profile || model("Profile", ProfileSchema);
