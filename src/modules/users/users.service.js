import User from "../../DB/models/user.model.js";
import { hashPassword, comparePassword, encryptPhone } from "../../utils/crypto.js";
import { generateToken } from "../../utils/jwt.js";

export const signup = async (req, res) => {
  const { email, password, phone } = req.body;

  if (await User.findOne({ email }))
    return res.json({ message: "Email already exists" });

  req.body.password = hashPassword(password);
  req.body.phone = encryptPhone(phone);

  await User.create(req.body);
  res.json({ message: "User added successfully" });
};

export const login = async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  if (!user || !comparePassword(req.body.password, user.password))
    return res.json({ message: "Invalid email or password" });

  const token = generateToken({ userId: user._id });
  res.json({ message: "Login successfully", token });
};

export const updateUser = async (req, res) => {
  if (req.body.email) {
    const exists = await User.findOne({
      email: req.body.email,
      _id: { $ne: req.userId }
    });
    if (exists) return res.json({ message: "Email already exists" });
  }

  const user = await User.findByIdAndUpdate(req.userId, req.body, { new: true });
  if (!user) return res.json({ message: "User not found" });

  res.json({ message: "User updated", user });
};

export const deleteUser = async (req, res) => {
  const user = await User.findByIdAndDelete(req.userId);
  if (!user) return res.json({ message: "User not found" });

  res.json({ message: "User deleted" });
};

export const getUser = async (req, res) => {
  const user = await User.findById(req.userId);
  if (!user) return res.json({ message: "User not found" });

  res.json({ message: "Done", user });
};
