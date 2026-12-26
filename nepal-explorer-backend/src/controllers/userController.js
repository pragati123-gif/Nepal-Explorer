import bcrypt from "bcryptjs";
import { AppError } from "../utils/AppError.js";
import {
  adminCreateUser,
  adminUpdateUser,
  countAdmins,
  deleteUserById,
  findAllUsers,
  findByEmail,
  findById,
} from "../models/userModel.js";
import { removeUpload } from "../utils/files.js";
import { validateAdminUser } from "../utils/validator.js";

function parseId(value) {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1) {
    throw new AppError("Invalid user id", 400);
  }
  return id;
}

export async function listUsers(req, res) {
  res.json(await findAllUsers());
}

export async function getUser(req, res) {
  const user = await findById(parseId(req.params.id));
  if (!user) {
    throw new AppError("User not found", 404);
  }
  res.json(user);
}

export async function createUserByAdmin(req, res) {
  const newAvatar = req.file ? `avatars/${req.file.filename}` : null;
  try {
    const error = validateAdminUser(req.body, { requirePassword: true });
    if (error) {
      throw new AppError(error, 400);
    }
    const { role } = req.body;
    if (role === "user" && !newAvatar) {
      throw new AppError("Profile picture is mandatory for regular users", 400);
    }
    const name = req.body.name.trim();
    const email = req.body.email.trim().toLowerCase();
    const existing = await findByEmail(email);
    if (existing) {
      throw new AppError("Email already registered", 409);
    }
    const passwordHash = await bcrypt.hash(req.body.password, 10);
    const user = await adminCreateUser(name, email, passwordHash, role, newAvatar);
    res.status(201).json({ message: "User created", user });
  } catch (error) {
    await removeUpload(newAvatar);
    throw error;
  }
}

export async function updateUserByAdmin(req, res) {
  const newAvatar = req.file ? `avatars/${req.file.filename}` : undefined;
  try {
    const id = parseId(req.params.id);
    const existing = await findById(id);
    if (!existing) {
      throw new AppError("User not found", 404);
    }
    const error = validateAdminUser(req.body, { requirePassword: false });
    if (error) {
      throw new AppError(error, 400);
    }
    const { role } = req.body;
    if (existing.role === "admin" && role !== "admin") {
      const adminCount = await countAdmins();
      if (adminCount <= 1) {
        throw new AppError("Cannot demote the last admin", 400);
      }
    }
    const removeExistingAvatar = req.body.removeAvatar === "true";
    const finalAvatar =
      newAvatar !== undefined
        ? newAvatar
        : removeExistingAvatar
          ? null
          : existing.avatar_path;

    if (role === "user" && !finalAvatar) {
      throw new AppError("Profile picture is mandatory for regular users", 400);
    }

    const name = req.body.name.trim();
    const email = req.body.email.trim().toLowerCase();
    const byEmail = await findByEmail(email);
    if (byEmail && byEmail.id !== id) {
      throw new AppError("Email already in use", 409);
    }

    const passwordHash = req.body.password
      ? await bcrypt.hash(req.body.password, 10)
      : null;

    const updated = await adminUpdateUser(id, {
      name,
      email,
      role,
      passwordHash,
      avatarPath: newAvatar !== undefined ? newAvatar : removeExistingAvatar ? null : undefined,
    });

    if ((newAvatar !== undefined || removeExistingAvatar) && existing.avatar_path) {
      await removeUpload(existing.avatar_path);
    }
    res.json({ message: "User updated", user: updated });
  } catch (error) {
    await removeUpload(newAvatar);
    throw error;
  }
}

export async function deleteUserByAdmin(req, res) {
  const id = parseId(req.params.id);
  if (id === req.user.id) {
    throw new AppError("Use Profile settings to delete your own account", 400);
  }
  const existing = await findById(id);
  if (!existing) {
    throw new AppError("User not found", 404);
  }
  if (existing.role === "admin") {
    const adminCount = await countAdmins();
    if (adminCount <= 1) {
      throw new AppError("Cannot delete the last admin", 400);
    }
  }
  const deleted = await deleteUserById(id);
  await removeUpload(deleted.avatar_path);
  res.json({ message: "User deleted" });
}
