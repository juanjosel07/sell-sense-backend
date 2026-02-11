import { NextFunction, Request, Response } from "express";
import { validationResult } from "express-validator";

const handleInputErrors = (req: Request, res: Response, next: NextFunction) => {
  let errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ saved: false, errors: errors.array() });
  }
  next();
};

export default handleInputErrors;
