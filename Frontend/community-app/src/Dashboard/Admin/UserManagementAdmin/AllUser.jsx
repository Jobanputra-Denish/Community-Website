import React, { useEffect, useState } from "react";
import axios from "axios";
import { Card, Button } from "react-bootstrap";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function AllUsers() {
  const [users, setUsers] = useState([]);
  const token = localStorage.getItem("token");

  const fetchUsers = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:5000/api/auth/admin/All-user",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setUsers(data.users);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to fetch users");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="container mt-5">
      <ToastContainer position="top-right" autoClose={1500} />

      <div className="row g-4">
        {users.length === 0 && (
          <div className="text-center py-5">
            <h5 className="text-muted">No Users Found</h5>
          </div>
        )}

        {users.map((user) => (
          <div className="col-12 col-md-6 col-lg-4" key={user._id}>
            <Card className="user-card border-0">

              <Card.Body className="text-center p-4">

                <div className="profile-wrapper mb-3">
                  <img
                    src={
                      user.profileImage
                        ? `http://localhost:5000/uploads/${user.profileImage}`
                        : "https://via.placeholder.com/120"
                    }
                    alt="profile"
                    className="profile-img"
                  />
                </div>

                <h5 className="fw-bold text-dark mb-1">
                  {user.firstName} {user.middleName} {user.lastName}
                </h5>

                <p className="text-muted small mb-1">{user.email}</p>

                <p className="text-muted small">
                  {user.phone || "No Phone Provided"}
                </p>

                <p className="bio-text">
                  {user.bio?.slice(0, 80) || "No bio added yet."}
                </p>

                <div className="d-flex gap-2 mt-3">
                  <Button className="w-50 rounded-pill btn-outline-custom">
                    View
                  </Button>
                  <Button className="w-50 rounded-pill btn-gradient-custom">
                    Message
                  </Button>
                </div>

              </Card.Body>

              <style>{`
                .user-card {
                  border-radius: 20px;
                  box-shadow: 0 12px 35px rgba(0,0,0,0.12);
                  transition: all 0.3s ease;
                  background: linear-gradient(145deg, #f5f7fa, #e4e9f0);
                }

                .user-card:hover {
                  transform: translateY(-8px);
                  box-shadow: 0 20px 45px rgba(0,0,0,0.18);
                }

                .profile-wrapper {
                  display: inline-block;
                  padding: 4px;
                  border-radius: 50%;
                  background: linear-gradient(135deg, #6a11cb, #2575fc);
                }

                .profile-img {
                  width: 110px;
                  height: 110px;
                  border-radius: 50%;
                  object-fit: cover;
                  background: #fff;
                  box-shadow: 0 4px 15px rgba(0,0,0,0.15);
                }

                .bio-text {
                  font-size: 0.85rem;
                  color: #6c757d;
                  min-height: 40px;
                }

                .btn-gradient-custom {
                  background: linear-gradient(to right, #6a11cb, #2575fc);
                  color: #fff;
                  border: none;
                  font-weight: 500;
                }

                .btn-gradient-custom:hover {
                  opacity: 0.9;
                }

                .btn-outline-custom {
                  border: 2px solid #6a11cb;
                  color: #6a11cb;
                  font-weight: 500;
                  background: transparent;
                }

                .btn-outline-custom:hover {
                  background: #6a11cb;
                  color: #fff;
                }

              `}</style>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AllUsers;