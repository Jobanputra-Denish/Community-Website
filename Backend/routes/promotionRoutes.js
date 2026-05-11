import express from "express";
import {protect} from "../middleware/auth.js";
import {isAdmin} from "../middleware/admin.js";

import {
createPromotion
} from "../controllers/promotionController.js";

import {
createPaymentIntent,
confirmPayment,
approvePayment,
rejectPayment
} from "../controllers/stripeController.js";

const router=express.Router();

router.post("/",protect,createPromotion);

router.post("/payment-intent",protect,createPaymentIntent);

router.post("/confirm-payment",protect,confirmPayment);

router.put("/:id/approve",protect,isAdmin,approvePayment);

router.put("/:id/reject",protect,isAdmin,rejectPayment);

export default router;