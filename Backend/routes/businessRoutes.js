import express from "express";
import {
  createBusiness,
  getBusiness,
  getSingleBusiness,
  updateBusiness,
  deleteBusiness,
  searchBusiness,
  approveBusiness,
  rejectBusiness,
  getPendingBusiness
} from "../controllers/business.js";

import { upload } from "../middleware/upload.js";
import { protect } from "../middleware/auth.js";
import { isAdmin } from "../middleware/admin.js";

const router = express.Router();

router.post("/create", protect, upload.single("logo"), createBusiness);

router.get("/", getBusiness);
router.get("/search", searchBusiness);


router.get("/pending", protect, isAdmin, getPendingBusiness);

router.put("/approve/:id", protect, isAdmin, approveBusiness);

router.put("/reject/:id", protect, isAdmin, rejectBusiness);



router.get("/:id", getSingleBusiness);

router.put("/update/:id", protect, upload.single("logo"), updateBusiness);

router.delete("/delete/:id", protect, deleteBusiness);

export default router;