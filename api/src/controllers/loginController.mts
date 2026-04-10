import { User } from "../models/Users.mjs";
import bcrypt from "bcryptjs";

export const logIn = async (email: string, password: string) => {
  const user = await User.findOne({ email });

  if (!user) throw new Error(`Invalid email.`);

  const success = await bcrypt.compare(password, user.password);

  if (success) {
    return user;
  } else {
    throw Error("Invalid password.");
  }
};
