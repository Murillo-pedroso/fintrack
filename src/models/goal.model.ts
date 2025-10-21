import { Schema, model, InferSchemaType } from "mongoose";
import { randomUUID } from "crypto";

const tbGoalSchema = new Schema(
  {
    _id:            { type: String, default: () => randomUUID() }, // UUID PK
    user_id:        { type: String, required: true, index: true }, // FK -> sys_user._id
    category_id:    { type: String, required: true, index: true }, // FK -> tb_category._id
    month:          { type: Number, required: true, min: 1, max: 12 },
    year:           { type: Number, required: true },
    target_amount:  { type: Schema.Types.Decimal128, required: true },           // decimal(10,2)
    current_amount: { type: Schema.Types.Decimal128, required: true, default: () => "0" }, // default 0
    status:         { type: String, enum: ["on_track", "exceeded", "achieved"], default: "on_track", required: true }
  },
  { collection: "tb_goal", timestamps: false }
);

// única meta por (user, category, month, year)
tbGoalSchema.index({ user_id: 1, category_id: 1, month: 1, year: 1 }, { unique: true });

export type TbGoal = InferSchemaType<typeof tbGoalSchema>;
export const TbGoalModel = model<TbGoal>("TbGoal", tbGoalSchema);