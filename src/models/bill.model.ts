import { Schema, model, InferSchemaType } from "mongoose";
import { randomUUID } from "crypto";

const tbBillSchema = new Schema(
  {
    _id:         { type: String, default: () => randomUUID() }, // UUID PK
    user_id:     { type: String, required: true, index: true }, // FK -> sys_user._id
    item:        { type: String, required: true, trim: true },
    amount:      { type: Schema.Types.Decimal128, required: true }, // decimal(10,2)
    due_date:    { type: Date,   required: true },
    status:      { type: String, enum: ["paid", "pending", "cancelled"], default: "pending", required: true },
    recurrence:  { type: String, enum: ["weekly", "biweekly", "monthly", "quarterly", "semiannual", "annual"], default: "monthly", required: true }
  },
  { collection: "tb_bill", timestamps: false }
);

tbBillSchema.index({ user_id: 1, due_date: 1 });

export type TbBill = InferSchemaType<typeof tbBillSchema>;
export const TbBillModel = model<TbBill>("TbBill", tbBillSchema);