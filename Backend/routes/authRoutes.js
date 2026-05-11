import express from "express";
import { signup, signin, forgotPassword , getMyProfile , updateMyProfile, getAllUser} from "../controllers/authController.js";

import { getDirectory, searchDirectory, getSingleDirectory, createDirectory,  getPendingDirectories, approveDiretory, rejectDirectory,  getApprovedDirectories, getRejectedDirectories , toggleVisibility , getHiddenDirectory } from "../controllers/businessDirectory.js";

import { pagination } from "../middleware/pagination.js";
import { protect } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";
import { isAdmin } from "../middleware/admin.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/signin", signin);
router.post("/forgot-password", forgotPassword);
router.get("/profile", protect, getMyProfile);

router.put(
  "/profile",
  protect,
  upload.single("profileImage"),
  updateMyProfile
);

router.get("/", pagination, getDirectory);
router.get("/search", searchDirectory);
router.get("/admin/All-user",getAllUser)

router.post(
  "/",
  protect,
  upload.fields([
    { name: "logo", maxCount: 1 },
    { name: "coverImage", maxCount: 1 }
  ]),
  createDirectory
);

router.get("/admin/pending", protect, isAdmin, getPendingDirectories);
router.put("/admin/:id/approve", protect, isAdmin, approveDiretory);
router.put("/admin/:id/reject", protect, isAdmin, rejectDirectory);


router.put("/admin/:id/toggle-visibility", protect,isAdmin,toggleVisibility);
router.get("/admin/hidden",protect,isAdmin,getHiddenDirectory);

router.get("/admin/approved",protect,isAdmin, getApprovedDirectories);
router.get("/admin/rejected",protect,isAdmin, getRejectedDirectories);

router.get("/:id", getSingleDirectory);

export default router;