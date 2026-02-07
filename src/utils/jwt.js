import jwt from "jsonwebtoken";

export const generateToken = (payload) =>
  jwt.sign(payload, "jwt_secret", { expiresIn: "1h" });

export const verifyToken = (token) =>
  jwt.verify(token, "jwt_secret");
