import { Router } from "express";
import {
  listUsers,
  getUser,
  createUserByAdmin,
  updateUserByAdmin,
  deleteUserByAdmin,
} from "../controllers/userController.js";
import { uploadAvatar } from "../middleware/upload.js";
import { checkFileSignature } from "../middleware/checkFileSignature.js";

const router = Router();

router.get("/", listUsers);
router.get("/:id", getUser);
router.post("/", uploadAvatar, checkFileSignature, createUserByAdmin);
router.put("/:id", uploadAvatar, checkFileSignature, updateUserByAdmin);
router.delete("/:id", deleteUserByAdmin);

export default router;
