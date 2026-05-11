import express, { Router } from 'express';
import { createJob, getSingleJob, getJob, searchJob, getPendingJob, approveJob, rejectJob, getApprovedJobs, getRejectedJobs, ExpiredJob, getExpiredJob, TotalJob, getTotalJob } from '../controllers/jobController.js';
import { protect } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';
import { isAdmin } from '../middleware/admin.js';

const router = express.Router();

router.post("/", protect, upload.fields([{ name: "coverImage", maxCount: 1 }]), createJob);
router.get("/admin/pending", protect, isAdmin, getPendingJob);

router.put("/admin/:id/approve", protect, isAdmin, approveJob);
router.put("/admin/:id/reject", protect, isAdmin, rejectJob);
router.put("/admin/:id/expire", protect, isAdmin, ExpiredJob);


router.get("/admin/approve", protect, isAdmin, getApprovedJobs);
router.get("/admin/reject", protect, isAdmin, getRejectedJobs);
router.get("/admin/expire", protect, isAdmin, getExpiredJob);
router.get("/admin/total",protect,isAdmin,getTotalJob);

export default router;