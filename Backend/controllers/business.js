import Business from "../models/Business.js";
import jwt from "jsonwebtoken";

const generateToken = (id) => {
  return jwt.sign(
    { id },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );
};

export const getBusiness = async (req, res, next) => {
  try {

    const { skip, limit, page } = req.pagination;

    const business = await Business.find({ status: "approved" })
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    const total = await Business.countDocuments();

    res.json({
      success: true,
      page,
      total,
      business
    });

  } catch (error) {
    next(error);
  }
};



export const searchBusiness = async (req, res, next) => {
  try {

    const { q = "" } = req.query;

    if (!q.trim()) {
      return res.json({
        success: true,
        business: []
      });
    }

    const business = await Business.find({
      $or: [
        { businessName: { $regex: q, $options: "i" } },
        { category: { $regex: q, $options: "i" } },
        { city: { $regex: q, $options: "i" } },
        { phone: { $regex: q, $options: "i" } }
      ]
    });

    res.json({
      success: true,
      business
    });

  } catch (error) {
    next(error);
  }
};


export const getSingleBusiness = async (req, res, next) => {
  try {

    const business = await Business.findById(req.params.id);

    if (!business) {
      return res.status(404).json({
        success: false,
        message: "Business not found"
      });
    }

    res.json({
      success: true,
      business
    });

  } catch (error) {
    next(error);
  }
};



export const createBusiness = async (req, res, next) => {
  try {

    const { businessName, category, description, phone, email, address, city, website } = req.body;

    const logo = req.file ? req.file.filename : "";

    const business = await Business.create({ businessName, category, description, phone, email, address, city, website, logo, user: req.user._id });


    res.status(201).json({
      success: true,
      message: "Business created successfully",
      business
    });

  } catch (error) {
    next(error);
  }
};



export const updateBusiness = async (req, res, next) => {
  try {

    const business = await Business.findById(req.params.id);

    if (!business) {
      return res.status(404).json({
        success: false,
        message: "Business not found"
      });
    }
    const { businessName, category, description, phone, email, address, city, website } = req.body;

    business.businessName = businessName || business.businessName;
    business.category = category || business.category;
    business.description = description || business.description;
    business.phone = phone || business.phone;
    business.email = email || business.email;
    business.address = address || business.address;
    business.city = city || business.city;
    business.website = website || business.website;

    if (req.file) {
      business.logo = req.file.filename;
    }

    await business.save();

    res.json({
      success: true,
      message: "Business updated successfully",
      business
    });

  } catch (error) {
    next(error);
  }
};


export const deleteBusiness = async (req, res, next) => {
  try {

    const business = await Business.findById(req.params.id);

    if (!business) {
      return res.status(404).json({
        success: false,
        message: "Business not found"
      });
    }

    await business.deleteOne();

    res.json({
      success: true,
      message: "Business deleted successfully"
    });

  } catch (error) {
    next(error);
  }
};

export const approveBusiness = async (req, res, next) => {
  try {
    const business = await Business.findById(req.params.id);

    if (!business) {
      return res.status(404).json({ message: "Business Not Found" })
    }
    business.status = "approved";
    await business.save();

    res.json({ message: "Business Approved " })
  } catch (error) {
    next(error);
  }
}

export const rejectBusiness = async (req, res, next) => {
  try {
    const business = await Business.findById(req.params.id);

    if (!business) {
      return res.status(404).json({ message: "Business Not Found" })
    }
    business.status = "rejected";
    await business.save();

    res.json({ message: "Business Rejected " })
  } catch (error) {
    next(error);
  }
}

export const getPendingBusiness = async (req, res, next) => {
  try {

    const business = await Business.find({ status: "pending" })
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      business
    });

  } catch (error) {
    next(error);
  }
};