import { User } from "../models/User.mjs";

export const getProfile = async (id: string) => {
  return await User.findById(id);
};
