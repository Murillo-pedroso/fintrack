import { Schema, model, InferSchemaType } from "mongoose";
import { randomUUID } from "crypto";

const tbCardSchema = new Schema(
  {
    _id:      { type: String, default: () => randomUUID() },   // UUID PK
    user_id:  { type: String, required: true, index: true },   // FK -> sys_user._id
    name:     { type: String, required: true, trim: true },
    flag:     { type: String, enum: ["visa", "mastercard", "elo", "american_express", "maestro", "banco_do_brasil"], required: true },
    type:     { type: String, enum: ["credit", "debit"], required: true },
    due_date: { type: Date,   required: true }
  },
  { collection: "tb_card", timestamps: false }
);

// Ex.: evitar nomes duplicados por usuário (opcional)
// tbCardSchema.index({ user_id: 1, name: 1 }, { unique: false });

export type TbCard = InferSchemaType<typeof tbCardSchema>;
export const TbCardModel = model<TbCard>("TbCard", tbCardSchema);