import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { Request, Response } from "express";
import { User } from "../models/user";
import { logger } from "../middleware/logger";

const corporateDomains = ["company.com", "enterprise.com"]; // Add more as needed

function isCorporateEmail(email: string): boolean {
  return corporateDomains.some((domain) => email.endsWith(`@${domain}`));
}

export async function signup(req: Request, res: Response) {
  try {
    const { email, password, name } = req.body;
    if (!isCorporateEmail(email)) {
      return res.status(400).json({ error: "Corporate email required." });
    }
    const existingUser = await User.findByEmail(email);
    if (existingUser) {
      return res.status(409).json({ error: "User already exists." });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.createUser({
      email,
      password: hashedPassword,
      name,
    });
    logger.info(`User created: ${email}`);
    res.status(201).json({ message: "Signup successful." });
  } catch (err) {
    logger.error(err);
    res.status(500).json({ error: "Internal server error." });
  }
}

export async function login(req: Request, res: Response) {
  try {
    const { email, password } = req.body;
    const user = await User.findByEmail(email);
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ error: "Invalid credentials." });
    }
    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET || "", {
      expiresIn: "1d",
    });
    logger.info(`User logged in: ${email}`);
    res.json({ token });
  } catch (err) {
    logger.error(err);
    res.status(500).json({ error: "Internal server error." });
  }
}

export function logout(req: Request, res: Response) {
  // For JWT, logout is handled client-side by deleting the token
  res.json({ message: "Logged out." });
}
