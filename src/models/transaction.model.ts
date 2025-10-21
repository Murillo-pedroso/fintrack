import { Schema, model, InferSchemaType } from "mongoose";
import { randomUUID } from "crypto";

const tbTransactionSchema = new Schema(
  {
    _id:               { type: String, default: () => randomUUID() }, // UUID PK
    user_id:           { type: String, required: true, index: true }, // FK -> sys_user._id
    card_id:           { type: String, required: false },             // FK -> tb_card._id (opcional)
    transaction_date:  { type: Date,   required: true },
    category_id:       { type: String, required: true, index: true }, // FK -> tb_category._id
    description:       { type: String, required: true, trim: true },
    // decimal(10,2) — usar Decimal128 para fidelidade
    amount:            { type: Schema.Types.Decimal128, required: true }
  },
  { collection: "tb_transaction", timestamps: false }
);

// consultas por usuário e ordem cronológica
tbTransactionSchema.index({ user_id: 1, transaction_date: -1 });

export type TbTransaction = InferSchemaType<typeof tbTransactionSchema>;
export const TbTransactionModel = model<TbTransaction>("TbTransaction", tbTransactionSchema);