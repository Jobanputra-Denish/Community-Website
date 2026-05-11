import express from "express";

import { pagination } from "../middleware/pagination.js";
import { protect } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";
import { isAdmin } from "../middleware/admin.js";
import { approveEvent, createEvent, getApprovedEvents, getEvent, getPendingEvent, getRejectedEvent, getSingleEvent, rejectEvent, searchEvent, getUpcomingEvents, getPastEvents } from "../controllers/eventController.js";

const router = express.Router();

router.get("/", pagination, getEvent);
router.get("/search", searchEvent);

router.post(
  "/",
  protect,
  upload.fields([
    { name: "eventImage", maxCount: 1 }
  ]),
  createEvent
);

router.get("/admin/pending", protect, isAdmin, getPendingEvent);
router.put("/admin/:id/approve", protect, isAdmin, approveEvent);
router.put("/admin/:id/reject", protect, isAdmin, rejectEvent);
router.get("/admin/upcoming", getUpcomingEvents);
router.get("/admin/past", getPastEvents);

router.get("/admin/approved", protect, isAdmin, getApprovedEvents);
router.get("/admin/rejected", protect, isAdmin, getRejectedEvent);

router.get("/:id", getSingleEvent);

export default router;