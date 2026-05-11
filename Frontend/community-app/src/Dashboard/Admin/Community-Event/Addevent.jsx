import React, { useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function EventForm({ onCreated }) {
  const token = localStorage.getItem("token");

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Business");
  const [eventDate, setEventDate] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [city, setCity] = useState("Rajkot");
  const [address, setAddress] = useState("");
  const [eventImage, setEventImage] = useState(null);

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !title ||
      !description ||
      !category ||
      !eventDate ||
      !contactEmail ||
      !contactPhone ||
      !city ||
      !address ||
      !eventImage
    ) {
      toast.error("Please fill all required fields!");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("category", category);
    formData.append("eventDate", eventDate);
    formData.append("contactEmail", contactEmail);
    formData.append("contactPhone", contactPhone);
    formData.append("city", city);
    formData.append("address", address);
    formData.append("eventImage", eventImage); 

    try {
      setLoading(true);

      const { data } = await axios.post(
        "http://localhost:5000/api/event/",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      toast.success("Event Submitted for Approval!");

      setTitle("");
      setDescription("");
      setCategory("Business");
      setEventDate("");
      setContactEmail("");
      setContactPhone("");
      setCity("Rajkot");
      setAddress("");
      setEventImage(null);

      if (onCreated) onCreated(data.event);

    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create event");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-4">
      <ToastContainer position="top-right" autoClose={2000} />
      <h3>Create Event</h3>

      <form onSubmit={handleSubmit} className="d-flex flex-column gap-3">

        <input
          type="text"
          placeholder="Event Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="form-control"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="form-control"
        >
          <option value="Business">Business</option>
          <option value="Education">Education</option>
          <option value="Tech">Tech</option>
        </select>

        <input
          type="date"
          value={eventDate}
          onChange={(e) => setEventDate(e.target.value)}
          required
          className="form-control"
        />

        <input
          type="email"
          placeholder="Contact Email"
          value={contactEmail}
          onChange={(e) => setContactEmail(e.target.value)}
          required
          className="form-control"
        />

        <input
          type="text"
          placeholder="Contact Phone"
          value={contactPhone}
          onChange={(e) => setContactPhone(e.target.value)}
          required
          className="form-control"
        />
         <textarea
          placeholder="Event Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          className="form-control"
          rows={3}
        />

        <select
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="form-control"
        >
          <option value="Rajkot">Rajkot</option>
          <option value="Ahmedabad">Ahmedabad</option>
        </select>

        <textarea
          placeholder="Event Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          required
          className="form-control"
          rows={3}
        />

        <input
          type="file"
          onChange={(e) => setEventImage(e.target.files[0])}
          accept="image/*"
          required
          className="form-control"
        />

        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? "Submitting..." : "Create Event"}
        </button>

      </form>
    </div>
  );
}

export default EventForm;