import Promotion from "../models/BusinessPromotion.js";
import stripe from "../config/stripe.js";

export const createPaymentIntent = async (req,res,next)=>{
  try{

    const {promotionId}=req.body;

    const promotion=await Promotion.findById(promotionId);

    if(!promotion){
      return res.status(404).json({message:"Promotion not found"})
    }

    const paymentIntent=await stripe.paymentIntents.create({

      amount:promotion.price*100,
      currency:"inr",
      metadata:{
        promotionId:promotion._id.toString()
      }

    });

    res.json({
      clientSecret:paymentIntent.client_secret
    });

  }catch(error){
    next(error);
  }
}

export const confirmPayment = async (req,res,next)=>{
  try{

    const {promotionId,paymentId}=req.body;

    const promotion=await Promotion.findById(promotionId);

    promotion.paymentStatus="paid";
    promotion.paymentId=paymentId;

    await promotion.save();

    res.json({
      success:true,
      promotion
    })

  }catch(error){
    next(error);
  }
}

export const approvePayment = async (req,res,next)=>{
  try{

    const promotion=await Promotion.findById(req.params.id);

    promotion.status="approved";

    await promotion.save();

    res.json({
      success:true,
      promotion
    })

  }catch(error){
    next(error);
  }
}

export const rejectPayment = async (req,res,next)=>{
  try{

    const promotion=await Promotion.findById(req.params.id);

    promotion.status="rejected";

    await promotion.save();

    res.json({
      success:true,
      promotion
    })

  }catch(error){
    next(error);
  }
}