import bcrypt from "bcrypt";
import CryptoJS from "crypto-js";

export const hashPassword = (password) =>
  bcrypt.hashSync(password, 8);

export const comparePassword = (plain, hashed) =>
  bcrypt.compareSync(plain, hashed);

export const encryptPhone = (phone) =>
  CryptoJS.AES.encrypt(phone, "secret_key").toString();
