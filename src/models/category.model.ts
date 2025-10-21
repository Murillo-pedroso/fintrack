import { Schema, model, InferSchemaType } from "mongoose";
import { randomUUID } from "crypto";

const tbCategorySchema = new Schema(
  {
    _id:     { type: String, default: () => randomUUID() }, // UUID PK
    user_id: { type: String, required: true, index: true }, // FK -> sys_user._id
    name:    { type: String, required: true, trim: true }
  },
  { collection: "tb_category", timestamps: false }
);

// evita duplicar categoria por usuário
tbCategorySchema.index({ user_id: 1, name: 1 }, { unique: true });

export type TbCategory = InferSchemaType<typeof tbCategorySchema>;
export const TbCategoryModel = model<TbCategory>("TbCategory", tbCategorySchema);