import React, { useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function NewsForm({ onCreated }) {
  const token = localStorage.getItem("token");

  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("Business");
  const [image, setImage] = useState(null);
  const [isBreaking, setIsBreaking] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !description || !content) {
      toast.error("Please fill all required fields!");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("slug", slug || title.toLowerCase().replace(/\s+/g, "-"));
    formData.append("description", description);
    formData.append("content", content);
    formData.append("category", category);
    formData.append("isBreaking", isBreaking);
    if (image) formData.append("image", image);

    try {
      setLoading(true);
      const { data } = await axios.post(
        "http://localhost:5000/api/news",
        formData,
        { headers: { Authorization: `Bearer ${token}`, "Content-Type": "multipart/form-data" } }
      );

      toast.success("News Created Successfully!");
      // Clear form
      setTitle(""); setSlug(""); setDescription(""); setContent(""); setImage(null); setIsBreaking(false);
      if (onCreated) onCreated(data.news);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create news");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-4">
      <ToastContainer position="top-right" autoClose={2000} />
      <h3>Create News</h3>
      <form onSubmit={handleSubmit} className="d-flex flex-column gap-3">

        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="form-control"
        />

        <input
          type="text"
          placeholder="Slug (optional)"
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
          className="form-control"
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          className="form-control"
          rows={2}
        />

        <textarea
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
          className="form-control"
          rows={4}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="form-control"
        >
          <option value="Business">Business</option>
          <option value="Technology">Technology</option>
          <option value="Sport">Sport</option>
          <option value="Politics">Politics</option>
          <option value="Education">Education</option>
          <option value="Local">Local</option>
        </select>

        <input
          type="file"
          onChange={(e) => setImage(e.target.files[0])}
          accept="image/*"
          className="form-control"
        />

        <div className="form-check">
          <input
            type="checkbox"
            id="breaking"
            checked={isBreaking}
            onChange={(e) => setIsBreaking(e.target.checked)}
            className="form-check-input"
          />
          <label htmlFor="breaking" className="form-check-label">Mark as Breaking</label>
        </div>

        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? "Creating..." : "Create News"}
        </button>
      </form>
    </div>
  );
}

export default NewsForm;