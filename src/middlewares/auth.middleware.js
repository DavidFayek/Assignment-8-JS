import { verifyToken } from "../utils/jwt.js";

export const auth = (req, res, next) => {
  const token = req.headers.token;
  if (!token) return res.json({ message: "Token required" });

  try {
    const decoded = verifyToken(token);
    req.userId = decoded.userId;
    next();
  } catch {
    res.json({ message: "Invalid token" });
  }
};
