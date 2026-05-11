import express, { Router } from 'express';
import { protect } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';
import { isAdmin } from '../middleware/admin.js';
import { createNews,  getNews,  updateNewsStatus, searchNews ,getUpdateNewsStatus, publishedNews, getPublishedNews, draftNews, getDraftNews, archiveNews, getArchiveNews, unarchiveNews, likeNews,  addView } from '../controllers/newsController.js';

const router = express.Router();

router.post("/", protect, upload.fields([{ name: "image", maxCount: 1 }]), createNews);
router.get("/admin/published", protect, isAdmin, getNews);

router.get("/search", searchNews);

router.put("/admin/:id/update", protect, isAdmin, updateNewsStatus);
router.put("/admin/:id/publish",protect,isAdmin,publishedNews);
router.put("/admin/:id/draft",protect,isAdmin,draftNews);
router.put("/admin/:id/archive",protect,isAdmin,archiveNews);
router.put("/admin/:id/unarchive",protect,isAdmin,unarchiveNews);
router.put("/admin/:id/like",protect,isAdmin,likeNews);
router.put("/admin/:id/views",protect,isAdmin,addView);

router.get("/admin/publish",protect,isAdmin,getPublishedNews);
router.get("/admin/update", protect, isAdmin, getUpdateNewsStatus);
router.get("/admin/draft", protect, isAdmin, getDraftNews);
router.get("/admin/archive", protect, isAdmin, getArchiveNews);

export default router;