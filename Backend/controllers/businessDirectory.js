import Directory from "../models/BusinessDirectory.js";
import jwt from 'jsonwebtoken';

const generateToken = (id) => {
  return jwt.sign(
    { id },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  )
}

export const getDirectory = async (req, res, next) => {
  try {
    const { skip, limit, page } = req.pagination;

    const directories = await Directory.find({
      status: "approved",
      isHidden: false
    })
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    const total = await Directory.countDocuments({ status: "approved", isHidden: false });

    res.json({
      success: true,
      page,
      total,
      directories
    });
  } catch (error) {
    next(error);
  }
};

export const searchDirectory = async (req, res, next) => {
  try {
    const { q = "" } = req.query;

    if (!q.trim()) {
      return res.json({ success: true, directories: [] });
    }

    const directories = await Directory.find({
      status: "approved",
      isHidden: false,
      $or: [
        { businessName: { $regex: q, $options: "i" } },
        { category: { $regex: q, $options: "i" } },
        { city: { $regex: q, $options: "i" } },
        { phone: { $regex: q, $options: "i" } }
      ]
    });

    res.json({ success: true, directories });
  } catch (error) {
    next(error);
  }
};

export const getSingleDirectory = async (req, res, next) => {
  try {
    const directory = await Directory.findById(req.params.id);

    if (!directory) {
      return res.status(404).json({ message: "Directory not found" });
    }

    res.json({ success: true, directory });
  } catch (error) {
    next(error);
  }
};
export const createDirectory = async (req, res, next) => {
  console.log("BODY:", req.body);
  try {
    const {
      businessName,
      category,
      city,
      description,
      phone,
      address,
      website
    } = req.body;

    let logo, coverImage;

    if (req.body.logo && req.body.coverImage) {
      logo = req.body.logo;
      coverImage = req.body.coverImage;
    }

    else if (req.files && req.files.logo && req.files.coverImage) {
      logo = req.files.logo[0].filename;
      coverImage = req.files.coverImage[0].filename;
    }

    if (!logo || !coverImage) {
      return res.status(400).json({
        success: false,
        message: "Logo and Cover Image are required"
      });
    }

    const directory = await Directory.create({
      businessName,
      category,
      city,
      description,
      phone,
      address,
      website,
      logo,
      coverImage,
      user: req.user._id,
      status: "pending"
    });

    res.status(201).json({
      success: true,
      message: "Directory Submitted for approval",
      directory
    });

  } catch (error) {
    next(error);
  }
};
export const toggleVisibility = async (req, res, next) => {
  try {
    const directory = await Directory.findById(req.params.id);
    if (!directory) return res.status(404).json({ message: "Directory Not Found" });
    directory.isHidden = !directory.isHidden;
    await directory.save();


    res.json({
      success: true,
      message: directory.isHidden ? "Directory hidden" : "Directory visible",
      isHidden: directory.isHidden
    });
  } catch (error) {
    next(error);
  }
}

export const getPendingDirectories = async (req, res, next) => {
  try {
    const directories = await Directory.find({ status: "pending" })
      .sort({ createdAt: -1 })

    res.json({ success: true, directories })
  } catch (error) {
    next(error)
  }
};

export const approveDiretory = async (req, res, next) => {
  try {
    const directory = await Directory.findById(req.params.id);

    if (!directory) {
      return res.status(404).json({ message: "Directory Not Found" })
    }
    directory.status = "approved";
    await directory.save();

    res.json({ message: "Directory Approved " })
  } catch (error) {
    next(error);
  }
}
export const rejectDirectory = async (req, res, next) => {
  try {
    const directory = await Directory.findById(req.params.id);

    if (!directory) {
      return res.status(404).json({ message: "Directory Not Found" })
    }
    directory.status = "rejected";
    await directory.save();

    res.json({ message: "Directory Rejected " })
  } catch (error) {
    next(error);
  }
}

export const getApprovedDirectories = async (req, res, next) => {
  try {
    const directories = await Directory.find({ status: "approved" })
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      directories
    })
  } catch (error) {
    next(error);
  }
}

export const getRejectedDirectories = async (req, res, next) => {
  try {
    const directories = await Directory.find({ status: "rejected" })
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      directories
    })
  } catch (error) {
    next(error);
  }
}

export const getHiddenDirectory = async (req, res, next) => {
  try {
    const directories = await Directory.find({ isHidden: true })

    res.json({
      success: true,
      directories
    })

  } catch (error) {
    next(error);
  }
}