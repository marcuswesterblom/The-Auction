import { User, type UserType } from "../models/Users.mjs";
import bcrypt from "bcryptjs";

export const registerUser = async (user: UserType) => {
  const alreadyExistingUsername = await User.findOne({
    username: user.username,
  });

  const alreadyExistingEmail = await User.findOne({ email: user.email });

  if (alreadyExistingUsername) throw new Error("Username is already in use.");

  if (alreadyExistingEmail)
    throw new Error("This email is already registered.");

  const salt = await bcrypt.genSalt();
  const hash = await bcrypt.hash(user.password, salt);

  user.password = hash;

  return await User.create(user);
};
