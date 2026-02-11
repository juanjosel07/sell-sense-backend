import type { NextFunction, Request, Response } from "express";
import User, { IUser } from "@/models/User";
import jwt from "jsonwebtoken";

declare global {
  namespace Express {
    interface Request {
      user?: IUser;
    }
  }
}

export const authenticate = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const token = req.cookies?.access_token;
  if (!token) {
    const error = new Error("Not authenticated");
    return res.status(401).json({ error: error.message });
  }

  try {
    const decode = jwt.verify(token, process.env.JWT_SECRET);
    if (typeof decode === "object" && decode.id) {
      const user = await User.findById(decode.id).select("_id name email");
      if (user) {
        req.user = user;
      } else {
        const error = new Error("Invalid token");
        return res.status(500).json({ error: error.message });
      }
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }

  next();
};
