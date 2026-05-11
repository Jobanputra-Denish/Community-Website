import Job from '../models/JobDirectory.js';
import jwt from 'jsonwebtoken'

const generateToken = (id) => {
    return jwt.sign(
        { id },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    )
}

export const getJob = async (req, res, next) => {
    try {
        const { skip, limit, page } = req.pagination;
        const jobs = await Job.find({
            status: "approved",
            isHidden: false
        })
            .skip(skip)
            .limit(limit)
            .sort({ createdAt: -1 })
        const total = await Directory.countDocuments({ status: "approved", isHidden: false });

        res.json({
            success: true,
            page,
            total,
            jobs
        })
    } catch (error) {
        next(error);
    }
};

export const searchJob = async (req, res, next) => {
    try {
        const { q = "" } = req.query;

        if (!q.trim()) {
            return res.json({ success: true, jobs: [] })
        }

        const jobs = await Job.find({
            status: "approved",
            isHidden: false,
            $or: [
                { companyName: { $regex: q, $options: "i" } },
                { jobtype: { $regex: q, $options: "i" } },
                { city: { $regex: q, $options: "i" } },
                { locationDetails: { $regex: q, $options: "i" } }
            ]
        });

        res.json({ success: true, jobs })
    } catch (error) {
        next(error);
    }
}

export const getSingleJob = async (req, res, next) => {
    try {
        const jobs = await Job.findById(req.params.id)

        if (!jobs) {
            return res.status(404).json({ message: "Jobs Not Found" })
        }
        res.json({ success: true, jobs })
    } catch (error) {
        next(error);
    }
}

export const createJob = async (req, res, next) => {
    try {
        const { jobTitle, jobType, description, companyName, city, locationDetails, education, skill, appDead, applyurl } = req.body;

        const coverImage = req.files.coverImage[0].filename;

        const jobs = await Job.create({ jobTitle, jobType, description, companyName, city, coverImage, locationDetails, education, skill, appDead, applyurl });

        res.status(201).json({
            success: true,
            message: "Jobs Submitted for approval",
            jobs
        })

    } catch (error) {
        next(error);
    }
}

export const getPendingJob = async (req, res, next) => {
    try {
        const jobs = await Job.find({ status: "pending" })
            .sort({ createdAt: -1 })

        res.json({ success: true, jobs })
    } catch (error) {
        next(error);
    }
}

export const approveJob = async (req, res, next) => {
    try {
        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({ message: "Jobs Not Found" })
        }

        job.status = "approve"
        await job.save();

        res.json({ message: "Jobs Approved" })
    } catch (error) {
        next(error);
    }
}

export const rejectJob = async (req, res, next) => {
    try {
        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({ message: "Jobs Not Found" })
        }

        job.status = "reject"
        await job.save();

        res.json({ message: "Jobs Rejected" })
    } catch (error) {
        next(error)
    }
}

export const getApprovedJobs = async (req, res, next) => {
    try {
        const jobs = await Job.find({ status: "approve" })
            .sort({ createdAt: -1 })

        res.json({
            success: true,
            jobs
        })
    } catch (error) {
        next(error)
    }
}

export const getRejectedJobs = async (req, res, next) => {
    try {
        const jobs = await Job.find({ status: "reject" })
            .sort({ createdAt: -1 })

        res.json({
            success: true,
            jobs
        })
    } catch (error) {
        next(error);
    }
}
export const ExpiredJob = async (req, res, next) => {
    try {
        const job = await Job.findByIdAndUpdate(
            req.params.id,
            { status: "expire" },
            { new: true }
        );

        if (!job) {
            return res.status(404).json({ message: "Job Not Found" });
        }

        res.json({ message: "Job Expired Successfully", job });

    } catch (error) {
        next(error);
    }
};

export const getExpiredJob = async (req, res, next) => {
    try {
        const jobs = await Job.find({ status: "expire" })
            .sort({ createdAt: -1 })

        res.json({
            success: true,
            jobs
        })
    } catch (error) {
        next(error)
    }
}

export const TotalJob = async (req, res, next) => {
    try {
        const jobs = await Job.find({ status: "approve" || "reject" || "expire" || "pending" });
        await jobs.save();
        res.json({
            success: true,
            jobs
        })
    } catch (error) {
        next(error);
    }
}

export const getTotalJob = async (req, res, next) => {
    try {
        const totalJobs = await Job.find({
            status:  "approve" || "reject" || "expire" || "pending" 
        })
        .sort({ createdAt: -1 });
        res.json({
            success: true,
            totalJobs
        });

    } catch (error) {
        next(error);
    }
}