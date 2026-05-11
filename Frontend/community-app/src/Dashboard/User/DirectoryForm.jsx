import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function FormDirectory() {

    const [businessName, setbusinessName] = useState("");
    const [category, setCategory] = useState("");
    const [city, setCity] = useState("");
    const [description, setDescription] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");
    const [website, setWebsite] = useState("");
    const [logo, setLogo] = useState("");
    const [coverImage, setCoverImage] = useState("");

    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    const handleDirectory = async (e) => {
        e.preventDefault();

        const token = localStorage.getItem("token");
        if (!token) {
            alert("Please Login First");
            navigate("/signin");
            return;
        }

        if (!businessName || !category || !description || !city || !phone || !address || !website) {
            alert("Please Fill all required fields");
            return;
        }

        try {
           const formData = new FormData();

formData.append("businessName", businessName);
formData.append("category", category);
formData.append("city", city);
formData.append("description", description);
formData.append("phone", phone);
formData.append("address", address);
formData.append("website", website);

if (logo) {
  formData.append("logo", logo);
}

if (coverImage) {
  formData.append("coverImage", coverImage);
}
            await axios.post(
                "http://localhost:5000/api/auth/",
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );


            alert("Directory created Successfully");
            navigate("/");

        } catch (error) {
            alert(error.response?.data?.message || "Failed");
        }
    };

    return (
        <div
            className="container-fluid d-flex justify-content-center align-items-center py-5"
            style={{ minHeight: "100vh", background: "linear-gradient(135deg,#e3f2fd,#ffffff)" }}
        >
            <div className="card shadow-lg border-0 rounded-4 p-4 w-100"
                style={{ maxWidth: "600px" }}
            >
                <h3 className="text-center fw-bold mb-2">Business Directory</h3>
                <p className="text-center text-muted mb-4">
                    Enter your business details below
                </p>

                <form>
                    <div className="row">

                        <div className="col-md-6 mb-3">
                            <label className="form-label fw-semibold">Business Name</label>
                            <input
                                type="text"
                                className="form-control rounded-3"
                                placeholder="Enter business name"
                                value={businessName}
                                onChange={(e) => setbusinessName(e.target.value)}
                            />
                        </div>

                        <div className="col-md-6 mb-3">
                            <label className="form-label fw-semibold">Category</label>
                            <select
                                className="form-select rounded-3"
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                            >
                                <option value="">Select Category</option>
                                <option value="Technical">Technical</option>
                                <option value="Non-Technical">Non-Technical</option>
                            </select>

                        </div>

                        <div className="col-12 mb-3">
                            <label className="form-label fw-semibold">Description</label>
                            <textarea
                                className="form-control rounded-3"
                                rows="3"
                                placeholder="Enter description"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                            ></textarea>
                        </div>

                        <div className="col-md-6 mb-3">
                            <label className="form-label fw-semibold">Logo</label>
                            <input
                                type="file"
                                className="form-control rounded-3"
                                onChange={(e) => setLogo(e.target.files[0])}
                            />

                        </div>

                        <div className="col-md-6 mb-3">
                            <label className="form-label fw-semibold">Cover Image</label>
                            <input
                                type="file"
                                className="form-control rounded-3"
                                onChange={(e) => setCoverImage(e.target.files[0])}
                            />
                        </div>

                        <div className="col-md-6 mb-3">
                            <label className="form-label fw-semibold">City</label>
                            <select className="form-select rounded-3"
                                value={city}
                                onChange={(e) => setCity(e.target.value)}>
                                <option value="">Select City</option>
                                <option value="Rajkot">Rajkot</option>
                                <option value="Ahemdabad">Ahemdabad</option>
                            </select>
                        </div>

                        <div className="col-md-6 mb-3">
                            <label className="form-label fw-semibold">Phone</label>
                            <input
                                type="text"
                                className="form-control rounded-3"
                                placeholder="Enter phone number"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                            />
                        </div>

                        <div className="col-12 mb-3">
                            <label className="form-label fw-semibold">Address</label>
                            <input
                                type="text"
                                className="form-control rounded-3"
                                placeholder="Enter address"
                                value={address}
                                onChange={(e) => setAddress(e.target.value)}
                            />
                        </div>
                       
                        <div className="col-12 mb-4">
                            <label className="form-label fw-semibold">Website</label>
                            <input
                                type="text"
                                className="form-control rounded-3"
                                placeholder="Enter website URL"
                                value={website}
                                onChange={(e) => setWebsite(e.target.value)}
                            />
                        </div>

                        <div className="col-12">
                            <button className="btn btn-dark w-100 py-2 rounded-3 fw-semibold" onClick={handleDirectory}>
                                Submit
                            </button>
                        </div>

                    </div>
                </form>
            </div>
        </div>
    );
}

export default FormDirectory;
