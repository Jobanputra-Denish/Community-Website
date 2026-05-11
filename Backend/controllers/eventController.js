import Event from "../models/EventDirectory.js";
import jwt from 'jsonwebtoken';

const generateToken = (id) => {
  return jwt.sign(
    { id },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  )
}


export const getEvent = async (req, res, next) => {
  try {
    const { skip, limit, page } = req.pagination;

    const events = await Event.find({
      status: "approved",
      isHidden: false
    })
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    const total = await Event.countDocuments({ status: "approved", isHidden: false });

    res.json({
      success: true,
      page,
      total,
      events
    });
  } catch (error) {
    next(error);
  }
};

export const searchEvent = async (req, res, next) => {
  try {
    const { q = "" } = req.query;

    if (!q.trim()) {
      return res.json({ success: true, events: [] });
    }

    const events = await Event.find({
      status: "approved",
      isHidden: false,
      $or: [
        { title: { $regex: q, $options: "i" } },
        { category: { $regex: q, $options: "i" } },
        { city: { $regex: q, $options: "i" } },
        { contactPhone: { $regex: q, $options: "i" } }
      ]
    });

    res.json({ success: true, events });
  } catch (error) {
    next(error);
  }
};

export const getSingleEvent = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    res.json({ success: true, event });
  } catch (error) {
    next(error);
  }
};
export const createEvent = async (req, res, next) => {
  try {
    const {
      title,
      category,
      city,
      description,
      contactPhone,
      address,
      contactEmail,
      eventDate
    } = req.body;

    const eventImage = req.files?.eventImage?.[0]?.filename || "";
   
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const event = await Event.create({title, category,city,description,contactPhone,address,contactEmail,eventDate,eventImage,user: req.user._id,status: "pending"});

    res.status(201).json({
      success: true,
      message: "Event Submitted for approval",
      event
    });

  } catch (error) {
    console.log(error); 
    next(error);
  }
};

export const getPendingEvent = async (req, res, next) => {
  try {
    const events = await Event.find({ status: "pending" })
      .sort({ createdAt: -1 })

    res.json({ success: true, events })
  } catch (error) {
    next(error)
  }
};

export const approveEvent = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ message: "Event Not Found" })
    }
    event.status = "approved";
    await event.save();

    res.json({ message: "Event Approved " })
  } catch (error) {
    next(error);
  }
}
export const rejectEvent = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ message: "Event Not Found" })
    }
    event.status = "rejected";
    await event.save();

    res.json({ message: "Event Rejected " })
  } catch (error) {
    next(error);
  }
}

export const getApprovedEvents = async (req,res,next) => {
  try {
    const events = await Event.find({status:"approved"})
    .sort({createdAt:-1});

    res.json({
      success:true,
      events
    })
  } catch (error) {
    next(error);
  }
}

export const getRejectedEvent = async (req,res,next) => {
  try {
    const events = await Event.find({status:"rejected"})
    .sort({createdAt:-1});

    res.json({
      success:true,
      events
    })
  } catch (error) {
    next(error);
  }
};

export const getUpcomingEvents = async (req, res, next) => {
  try {
    const today = new Date();
    today.setHours(0,0,0,0);

    const events = await Event.find({
      status: "approved",
      isHidden: false,
      eventDate: { $gte: today }
    }).sort({ eventDate: 1 });

    res.json({
      success: true,
      events
    });

  } catch (error) {
    next(error);
  }
};
export const getPastEvents = async (req, res, next) => {
  try {
    const today = new Date();
    today.setHours(0,0,0,0);

    const events = await Event.find({
      status: "approved",
      isHidden: false,
      eventDate: { $lt: today }
    }).sort({ eventDate: -1 });

    res.json({
      success: true,
      events
    });

  } catch (error) {
    next(error);
  }
};