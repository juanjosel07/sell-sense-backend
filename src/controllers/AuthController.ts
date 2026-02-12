import { AuthEmail } from "@/emails/AuthEmails";
import Token from "@/models/Token";
import User from "@/models/User";
import { comparePassword, hashPassword } from "@/utils/auth";
import { createJWT } from "@/utils/jwt";
import { generateToken } from "@/utils/token";
import { Request, Response } from "express";

export class AuthController {
  static createAccount = async (req: Request, res: Response) => {
    try {
      const { password, email } = req.body;
      const userExists = await User.findOne({ email });
      if (userExists) {
        const error = new Error("User already exists");
        return res.status(409).json({ saved: false, msg: error.message });
      }
      const user = new User(req.body);

      user.password = await hashPassword(password);
      const token = new Token();

      token.token = generateToken();
      token.user = user._id;

      AuthEmail.sendConfirmationEmail({
        email: user.email,
        name: user.name,
        token: token.token,
      });

      await Promise.allSettled([user.save(), token.save()]);
      return res
        .status(201)
        .json(
          "Account created successfully, check your email to confirm your account",
        );
    } catch (error) {
      res.status(500).json({ error: "There was an error" });
    }
  };

  static confirmAccount = async (req: Request, res: Response) => {
    try {
      const { token } = req.body;
      const tokenExists = await Token.findOne({ token });
      if (!tokenExists) {
        const error = new Error("Invalid token");
        return res.status(404).json({ error: error.message });
      }

      const user = await User.findById(tokenExists.user);
      if (!user) {
        const error = new Error("User not found");
        return res.status(404).json({ error: error.message });
      }
      user.confirmed = true;
      await Promise.allSettled([user.save(), tokenExists.deleteOne()]);
      res.send("Account confirmed successfully");
    } catch (error) {
      res.status(500).json({ error: "There was an error" });
    }
  };

  static login = async (req: Request, res: Response) => {
    try {
      const { email, password } = req.body;
      const user = await User.findOne({ email });
      if (!user) {
        const error = new Error("Invalid email or password");
        return res.status(401).json({ error: error.message });
      }
      if (!user.confirmed) {
        const token = new Token();
        token.user = user._id;
        token.token = generateToken();
        await token.save();

        AuthEmail.sendConfirmationEmail({
          email: user.email,
          name: user.name,
          token: token.token,
        });

        const error = new Error(
          "Account not confirmed, check your email to confirm your account",
        );
        return res.status(401).json({ error: error.message });
      }

      const validPassword = await comparePassword(password, user.password);
      if (!validPassword) {
        const error = new Error("Invalid email or password");
        return res.status(401).json({ error: error.message });
      }
      const tokenJwt = createJWT({ id: user._id });
      res.cookie("access_token", tokenJwt, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 1000 * 60 * 60 * 24 * 10,
      });

      return res.send("Login successful");
    } catch (error) {
      res.status(500).json({ error: "There was an error" });
    }
  };

  static logout = async (req: Request, res: Response) => {
    try {
      res.clearCookie("access_token", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
      });
      return res.json({ ok: true, msg: "Logout successful" });
    } catch (error) {
      res.status(500).json({ error: "There was an error" });
    }
  };
  static requestConfirmationCode = async (req: Request, res: Response) => {
    try {
      const { email } = req.body;
      const user = await User.findOne({ email });
      if (!user) {
        const error = new Error("User not found");
        return res.status(404).json({ error: error.message });
      }

      if (user.confirmed) {
        const error = new Error("Account already confirmed");
        return res.status(409).json({ error: error.message });
      }

      const token = new Token();
      token.token = generateToken();
      token.user = user._id;

      AuthEmail.sendConfirmationEmail({
        email: user.email,
        name: user.name,
        token: generateToken(),
      });

      await token.save();

      res.send("New confirmation code sent successfully");
    } catch (error) {
      res.status(500).json({ error: "There was an error" });
    }
  };

  static forgotPassword = async (req: Request, res: Response) => {
    try {
      const { email } = req.body;

      const user = await User.findOne({ email });
      if (!user) {
        const error = new Error("User not found");
        return res.status(404).json({ error: error.message });
      }

      const token = new Token();
      token.token = generateToken();
      token.user = user._id;

      await token.save();

      AuthEmail.sendForgotPasswordEmail({
        email: user.email,
        name: user.name,
        token: token.token,
      });

      res.send("Check your email to reset your password");
    } catch (error) {
      res.status(500).json({ error: "There was an error" });
    }
  };

  static validateToken = async (req: Request, res: Response) => {
    try {
      const { token } = req.body;
      const tokenExists = await Token.findOne({ token });
      if (!tokenExists) {
        const error = new Error("Invalid token");
        return res.status(404).json({ error: error.message });
      }
      res.send("Token is valid, you can reset your password");
    } catch (error) {
      res.status(500).json({ error: "There was an error" });
    }
  };
}
