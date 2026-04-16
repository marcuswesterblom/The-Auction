import { Blacklist } from "../models/Blacklist.mjs";

export const logout = async (token: string) => {
  await Blacklist.create({ token });
};
