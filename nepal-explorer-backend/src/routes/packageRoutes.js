import { Router } from "express";
import {
  listPackages,
  getPackage,
  createPackage,
  updatePackage,
  deletePackage,
  uploadItinerary,
  deleteItinerary,
  downloadItinerary,
  bookPackage,
  cancelBooking,
  listBookedUsers,
} from "../controllers/packageController.js";
import { authorize } from "../middleware/authMiddleware.js";
import { uploadPdf } from "../middleware/upload.js";
import { checkFileSignature } from "../middleware/checkFileSignature.js";

const router = Router();

router.get("/", listPackages);
router.get("/:id", getPackage);
router.post("/", authorize("admin"), createPackage);
router.put("/:id", authorize("admin"), updatePackage);
router.delete("/:id", authorize("admin"), deletePackage);
router.put(
  "/:id/itinerary",
  authorize("admin"),
  uploadPdf,
  checkFileSignature,
  uploadItinerary,
);
router.delete("/:id/itinerary", authorize("admin"), deleteItinerary);
router.get("/:id/itinerary", downloadItinerary);
router.post("/:id/book", authorize("user"), bookPackage);
router.delete("/:id/book", authorize("user"), cancelBooking);
router.get("/:id/bookings", authorize("admin"), listBookedUsers);

export default router;
