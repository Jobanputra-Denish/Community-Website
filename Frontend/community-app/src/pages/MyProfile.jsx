import React, { useEffect, useState } from "react";
import axios from "axios";

function MyProfile() {
    const token = localStorage.getItem("token");
    const [user, setUser] = useState({});
    const [editMode, setEditMode] = useState(false);
    const [image, setImage] = useState(null);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const { data } = await axios.get(
                    "http://localhost:5000/api/auth/profile",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );
                setUser(data.user);
            } catch (error) {
                console.log(error);
            }
        };

        fetchProfile();
    }, [token]);

    const handleChange = (e) => {
        setUser({ ...user, [e.target.name]: e.target.value });
    };

    const handleImageChange = (e) => {
        setImage(e.target.files[0]);
    };

    const handleUpdate = async () => {
        try {
            const formData = new FormData();

            formData.append("firstName", user.firstName);
            formData.append("middleName", user.middleName || "");
            formData.append("lastName", user.lastName);
            formData.append("email", user.email);
            formData.append("phone", user.phone || "");
            formData.append("bio", user.bio || "");

            if (image) {
                formData.append("profileImage", image);
            }

            await axios.put(
                "http://localhost:5000/api/auth/profile",
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "multipart/form-data",
                    },
                }
            );

            alert("Profile Updated Successfully");
            setEditMode(false);
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="container mt-5">
            <div
                className="card shadow-lg border-0 rounded-4 p-4"
                style={{
                    background: "linear-gradient(145deg, #f5f7fa, #e4e9f0)",
                    transition: "all 0.3s",
                }}
            >
                <div className="text-center mb-4">
                    <div
                        className="position-relative d-inline-block"
                        style={{ borderRadius: "50%", padding: "4px", background: "linear-gradient(135deg, #6a11cb, #2575fc)" }}
                    >
                        <img
                            src={
                                user.profileImage
                                    ? `http://localhost:5000/uploads/${user.profileImage}`
                                    : "https://via.placeholder.com/120"
                            }
                            alt="profile"
                            className="rounded-circle shadow"
                            width="120"
                            height="120"
                            style={{ objectFit: "cover" }}
                        />
                    </div>

                    {!editMode && (
                        <h4 className="mt-3 fw-bold text-dark">
                            {user.firstName} {user.middleName} {user.lastName}
                        </h4>
                    )}
                </div>

                {!editMode ? (
                    <div className="px-3">
                        <p>
                            <strong>Email:</strong> {user.email}
                        </p>
                        <p>
                            <strong>Phone:</strong> {user.phone || "Not Provided"}
                        </p>
                        <p>
                            <strong>Bio:</strong> {user.bio || "No bio added yet."}
                        </p>

                        <div className="text-center mt-4">
                            <button
                                className="btn text-white rounded-pill px-4"
                                style={{
                                    background: "linear-gradient(to right, #6a11cb, #2575fc)",
                                    transition: "0.3s",
                                }}
                                onMouseEnter={(e) =>
                                    (e.target.style.background =
                                        "linear-gradient(to right, #2575fc, #6a11cb)")
                                }
                                onMouseLeave={(e) =>
                                    (e.target.style.background =
                                        "linear-gradient(to right, #6a11cb, #2575fc)")
                                }
                                onClick={() => setEditMode(true)}
                            >
                                Edit Profile
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="row g-3">
                        <div className="col-12 text-center">
                            <input
                                type="file"
                                className="form-control"
                                onChange={handleImageChange}
                            />
                        </div>

                        <div className="col-md-4">
                            <label className="form-label fw-semibold">First Name</label>
                            <input
                                type="text"
                                name="firstName"
                                value={user.firstName || ""}
                                onChange={handleChange}
                                className="form-control shadow-sm"
                            />
                        </div>

                        <div className="col-md-4">
                            <label className="form-label fw-semibold">Middle Name</label>
                            <input
                                type="text"
                                name="middleName"
                                value={user.middleName || ""}
                                onChange={handleChange}
                                className="form-control shadow-sm"
                            />
                        </div>

                        <div className="col-md-4">
                            <label className="form-label fw-semibold">Last Name</label>
                            <input
                                type="text"
                                name="lastName"
                                value={user.lastName || ""}
                                onChange={handleChange}
                                className="form-control shadow-sm"
                            />
                        </div>

                        <div className="col-md-6">
                            <label className="form-label fw-semibold">Email</label>
                            <input
                                type="email"
                                name="email"
                                value={user.email || ""}
                                onChange={handleChange}
                                className="form-control shadow-sm"
                            />
                        </div>

                        <div className="col-md-6">
                            <label className="form-label fw-semibold">Phone</label>
                            <input
                                type="text"
                                name="phone"
                                value={user.phone || ""}
                                onChange={handleChange}
                                className="form-control shadow-sm"
                            />
                        </div>

                        <div className="col-12">
                            <label className="form-label fw-semibold">Bio</label>
                            <textarea
                                name="bio"
                                rows="3"
                                value={user.bio || ""}
                                onChange={handleChange}
                                className="form-control shadow-sm"
                            ></textarea>
                        </div>

                        <div className="col-12 text-center mt-3">
                            <button
                                className="btn text-white rounded-pill px-4 me-2"
                                style={{
                                    background: "linear-gradient(to right, #00b09b, #96c93d)",
                                }}
                                onClick={handleUpdate}
                            >
                                Save Changes
                            </button>

                            <button
                                className="btn btn-outline-secondary rounded-pill px-4"
                                onClick={() => setEditMode(false)}
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default MyProfile;