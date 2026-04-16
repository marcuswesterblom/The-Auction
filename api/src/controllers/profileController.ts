import type { Request, Response } from "express";
import { User } from "../models/User.mjs";
import jwt from "jsonwebtoken";
import type { UserDTO } from "../models/UserDTO.mjs";

export const getProfile = async (id: string) => {
  return await User.findById(id);
};
