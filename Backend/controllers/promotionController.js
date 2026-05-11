import Promotion from "../models/BusinessPromotion.js";

export const createPromotion = async (req,res,next)=>{
  try{

    const {businessId,plan} = req.body;

    const planPrices={
      normal:100,
      intermediate:300,
      premium:500
    }

    const planDuration={
      normal:7,
      intermediate:15,
      premium:30
    }

    if(!planPrices[plan]){
      return res.status(400).json({message:"Invalid plan"})
    }

    const startDate=new Date();
    const endDate=new Date();

    endDate.setDate(startDate.getDate()+planDuration[plan]);

    const promotion=await Promotion.create({

      businessId,
      user:req.user._id,
      plan,
      price:planPrices[plan],
      duration:planDuration[plan],
      startDate,
      endDate

    });

    res.status(201).json({
      success:true,
      promotion
    });

  }catch(error){
    next(error);
  }
}

export const getApprovedPromotions = async(req,res,next)=>{
  try{

    const promotions=await Promotion.find({
      status:"approved",
      paymentStatus:"paid"
    }).populate("businessId");

    res.json({
      success:true,
      promotions
    })

  }catch(error){
    next(error)
  }
}