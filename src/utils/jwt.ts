import jwt from "jsonwebtoken";
import { Types } from "mongoose";

type userPayload = {
  id: Types.ObjectId;
};

export const createJWT = (payload: userPayload) => {
  const token = jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: "10d",
  });
  return token;
};
