import News from "../models/NewsDirectory.js";
import jwt from "jsonwebtoken";

const generateToken = (id) => {
    return jwt.sign(
        { id },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
    )
}

export const getNews = async (req, res, next) => {
    try {
        const news = await News.find({ status: "published" })
            .populate("createdBy", "name email")
            .sort({ createdAt: -1 });

        res.json({
            success: true,
            news
        });

    } catch (error) {
        next(error);
    }
};

export const createNews = async (req, res, next) => {
    try {
        const { title, slug, description, content, category } = req.body;

        const image = req.files?.image?.[0]?.filename || null;

        const news = await News.create({
            title, slug, description, content, category, image, createdBy: req.user._id,
            status: "draft"
        });

        res.status(201).json({
            success: true,
            message: "News Submitted as Draft",
            news
        });

    } catch (error) {
        next(error);
    }
};

export const searchNews = async (req, res, next) => {
    try {
        const { q = "" } = req.query;

        if (!q.trim()) {
            return res.json({ success: true, news: [] });
        }

        const news = await News.find({
            status: "published",
            $or: [
                { title: { $regex: q, $options: "i" } },
                { category: { $regex: q, $options: "i" } },
                { content: { $regex: q, $options: "i" } },
                { slug: { $regex: q, $options: "i" } }
            ]
        });

        res.json({ success: true, news });

    } catch (error) {
        next(error);
    }
};

export const getSingleNews = async (req, res, next) => {
    try {
        const news = await News.findById(req.params.id)
            .populate("createdBy", "name email");

        if (!news) {
            return res.status(404).json({ message: "News not found" });
        }

        news.views += 1;
        await news.save();

        res.json({ success: true, news });

    } catch (error) {
        next(error);
    }
};

export const updateNewsStatus = async (req, res, next) => {
    try {
        const { status } = req.body;

        const news = await News.findById(req.params.id);

        if (!news) {
            return res.status(404).json({ message: "News Not Found" });
        }

        news.status = status;
        await news.save();

        res.json({ message: `News ${status} successfully` });

    } catch (error) {
        next(error);
    }
};
export const getUpdateNewsStatus = async (req, res, next) => {
    try {
        const news = await News.find({
            status: { $in: ["published", "draft"] }
        }).sort({ createdAt: -1 });

        res.json({
            success: true,
            news
        });

    } catch (error) {
        next(error);
    }
};

export const publishedNews = async (req, res, next) => {
    try {
        const news = await News.findById(req.params.id);


        if (!news) {
            return res.status(404).json({
                message: "News Not Found"
            })
        }
        news.status = "published";
        await news.save();

        res.json({ message: "News Published " })
    } catch (error) {
        next(error)
    }
}

export const getPublishedNews = async (req, res, next) => {
    try {
        const news = await News.find({ status: "published" })
            .sort({ createdAt: -1 })

        res.json({
            success: true,
            news
        })
    } catch (error) {
        next(error);
    }
}

export const draftNews = async (req, res, next) => {
    try {
        const news = await News.findById(req.params.id);


        if (!news) {
            return res.status(404).json({
                message: "News Not Found"
            })
        }
        news.status = "draft";
        await news.save();

        res.json({ message: "News Draft " })
    } catch (error) {
        next(error)
    }
}

export const getDraftNews = async (req, res, next) => {
    try {
        const news = await News.find({ status: "draft" })
            .sort({ createdAt: -1 })

        res.json({
            success: true,
            news
        })
    } catch (error) {
        next(error);
    }
}

export const archiveNews = async (req, res, next) => {
    try {
        const news = await News.findByIdAndUpdate(
            req.params.id,
            { status: "archived" },
            { new: true }
        );

        if (!news) {
            return res.status(404).json({
                success: false,
                message: "News not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "News archived successfully",
            news
        });

    } catch (error) {
        next(error);
    }
};
export const getArchiveNews = async (req, res, next) => {
    try {
        const news = await News.find({ status: "archived" })
            .sort({ createdAt: -1 })

        res.json({
            success: true,
            news
        })
    } catch (error) {
        next(error);
    }
}
export const unarchiveNews = async (req, res, next) => {
    try {
        const news = await News.findByIdAndUpdate(
            req.params.id,
            { status: "draft" },
            { new: true }
        );

        if (!news) {
            return res.status(404).json({ message: "News not found" });
        }

        res.json({ message: "News unarchived successfully" });
    } catch (error) {
        next(error);
    }
};

export const likeNews = async (req, res, next) => {
    try {
        const news = await News.findById(req.params.id);
        if (!news) return res.status(404).json({ message: "News Not Found" });

        const userId = req.params._id;
        if (news.likes.includes(userId)) {
            news.likes.pull(userId);
        } else {
            news.likes.push(userId);
        }

        await news.save();

        res.json({ success: true, likes: news.likes });
    } catch (error) {
        next(error)
    }

}

export const addView = async (req, res) => {
  try {
    const news = await News.findById(req.params.id);
    if (!news) return res.status(404).json({ message: "News not found" });

    const userId = req.user ? req.user._id : null;

    if (userId && !news.viewsBy.includes(userId)) {
      news.views += 1;
      news.viewsBy.push(userId);
      await news.save();
    }

    res.status(200).json({ views: news.views });
  } catch (err) {
    res.status(500).json({ message: "Failed to update view" });
  }
};