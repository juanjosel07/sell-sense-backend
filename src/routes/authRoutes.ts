import { Router } from "express";
import { check } from "express-validator";
import handleInputErrors from "@/middlewares/validation";
import { AuthController } from "@/controllers/AuthController";

const router: Router = Router();

router.post(
  "/create-account",
  check("name", "Name is required").notEmpty(),

  check("email", "Email is required").isEmail(),
  check("password", "Password is required")
    .notEmpty()
    .isLength({ min: 8 })
    .withMessage("Password must be at least 8 characters long"),

  check("passwordConfirmation", "Password confirmation is required")
    .notEmpty()
    .custom((value, { req }) => {
      if (value !== req.body.password) {
        throw new Error("Passwords do not match");
      }
      return true;
    }),
  handleInputErrors,
  AuthController.createAccount,
);

router.post(
  "/confirm-account",
  check("token", "Token is required").notEmpty(),
  handleInputErrors,
  AuthController.confirmAccount,
);

router.post(
  "/login",
  check("email", "Email is required").notEmpty(),
  check("password", "Password is required").notEmpty(),
  handleInputErrors,
  AuthController.login,
);

router.post(
  "/request-code",
  check("email", "Email is required").notEmpty(),
  handleInputErrors,
  AuthController.requestConfirmationCode,
);

router.post(
  "/forgot-password",
  check("email", "Email is required").notEmpty(),
  handleInputErrors,
  AuthController.forgotPassword,
);

router.post("/logout", AuthController.logout);

export default router;
