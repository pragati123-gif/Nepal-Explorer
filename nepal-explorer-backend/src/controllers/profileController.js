import bcrypt from "bcryptjs";
import { AppError } from "../utils/AppError.js";
import {
  countAdmins,
  deleteUserById,
  findByEmail,
  setAvatar,
  updateProfile as updateProfileRecord,
} from "../models/userModel.js";
import { removeUpload } from "../utils/files.js";
import { validateProfileUpdate } from "../utils/validator.js";
import { COOKIE_NAME, clearCookieOptions } from "../utils/token.js";

export function getProfile(req, res) {
  res.json({ user: req.user });
}

export async function updateProfile(req, res) {
  const error = validateProfileUpdate(req.body);
  if (error) {
    throw new AppError(error, 400);
  }
  const name = req.body.name.trim();
  const email = req.body.email.trim().toLowerCase();
  const existing = await findByEmail(email);
  if (existing && existing.id !== req.user.id) {
    throw new AppError("Email already in use", 409);
  }
  const passwordHash = req.body.password
    ? await bcrypt.hash(req.body.password, 10)
    : null;
  const user = await updateProfileRecord(req.user.id, name, email, passwordHash);
  res.json({ message: "Profile updated", user });
}

export async function deleteProfile(req, res) {
  if (req.user.role === "admin") {
    const adminCount = await countAdmins();
    if (adminCount <= 1) {
      throw new AppError("Cannot delete the last admin account", 400);
    }
  }
  const deleted = await deleteUserById(req.user.id);
  if (!deleted) {
    throw new AppError("User not found", 404);
  }
  await removeUpload(deleted.avatar_path);
  res.clearCookie(COOKIE_NAME, clearCookieOptions);
  res.json({ message: "Account deleted" });
}

export async function updateAvatar(req, res) {
  if (!req.file) {
    throw new AppError("Choose an image to upload", 400);
  }
  const newPath = `avatars/${req.file.filename}`;
  const oldPath = req.user.avatar_path;
  try {
    const user = await setAvatar(req.user.id, newPath);
    await removeUpload(oldPath);
    res.json({ message: "Profile picture updated", user });
  } catch (error) {
    await removeUpload(newPath);
    throw error;
  }
}

export async function deleteAvatar(req, res) {
  if (req.user.role !== "admin") {
    throw new AppError(
      "Profile picture is mandatory for users. Upload a new picture to replace it.",
      400,
    );
  }
  const oldPath = req.user.avatar_path;
  const user = await setAvatar(req.user.id, null);
  await removeUpload(oldPath);
  res.json({ message: "Profile picture removed", user });
}
