await axios.post(
  "http://localhost:5000/api/directory/",
  formData,
  {
    headers: {
      "Content-Type": "multipart/form-data",
      Authorization: `Bearer ${localStorage.getItem("token")}`
    },
  }
);
