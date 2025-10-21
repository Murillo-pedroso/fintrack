import { Schema, model, InferSchemaType } from "mongoose";
import { randomUUID } from "crypto";

const sysUserSchema = new Schema(
  {
    _id:           { type: String, default: () => randomUUID() }, // UUID v4 como PK
    name:          { type: String, required: true, trim: true },
    email:         { type: String, required: true, unique: true, lowercase: true, trim: true },
    birth_date:    { type: Date,   required: true },
    password_hash: { type: String, required: true },
    is_active:     { type: Boolean, required: true, default: true }
  },
  { collection: "sys_user", timestamps: false }
);

// índice único explícito (reforça unicidade no banco)
sysUserSchema.index({ email: 1 }, { unique: true });

export type SysUser = InferSchemaType<typeof sysUserSchema>;
export const SysUserModel = model<SysUser>("SysUser", sysUserSchema);