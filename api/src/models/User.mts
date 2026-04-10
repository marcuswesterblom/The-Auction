import {
  model,
  Schema,
  type HydratedDocument,
  type InferSchemaType,
} from "mongoose";
import type { UserDTO } from "./UserDTO.mjs";

const userSchema = new Schema(
  {
    username: { type: String, required: true, unique: true, minlength: 3 },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true, minlength: 6 },
  },
  { timestamps: true },
);

export const User = model("User", userSchema);

export type UserType = InferSchemaType<typeof userSchema>;

export const convertDbToUserDTO = (
  user: HydratedDocument<UserType>,
): UserDTO => {
  return { id: user.id, username: user.username, email: user.email };
};
