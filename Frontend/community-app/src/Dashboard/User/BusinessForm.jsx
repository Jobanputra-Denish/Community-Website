import React, { useState } from "react";
import axios from "axios";

function CreateBusiness() {

  const [businessName, setBusinessName] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [website, setWebsite] = useState("");
  const [logo, setLogo] = useState(null);
  const [preview, setPreview] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const formData = new FormData();

      formData.append("businessName", businessName);
      formData.append("category", category);
      formData.append("description", description);
      formData.append("phone", phone);
      formData.append("email", email);
      formData.append("address", address);
      formData.append("city", city);
      formData.append("website", website);
      formData.append("logo", logo);

      const res = await axios.post(
        "http://localhost:5000/api/business/create",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert(res.data.message);

    } catch (error) {
      console.error(error);
      alert("Error creating business");
    }
  };

  const handleLogoChange = (e) => {
    const file = e.target.files[0];
    setLogo(file);
    setPreview(URL.createObjectURL(file));
  };

  return (
    <div className="create-wrapper">

      <div className="create-card">

        <div className="form-header">
          <h2>Add Your Business</h2>
          <p>Fill in the details to list your business directory</p>
        </div>

        <form onSubmit={handleSubmit} className="form-grid">

          <input
            type="text"
            placeholder="Business Name"
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
          />

          <input
            type="text"
            placeholder="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />

          <input
            type="text"
            placeholder="Phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="text"
            placeholder="City"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />

          <input
            type="text"
            placeholder="Website"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />

          <textarea
            placeholder="Business Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <input
            type="text"
            placeholder="Business Address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />

          <div className="upload-box">
            <label>Upload Business Logo</label>

            <input
              type="file"
              onChange={handleLogoChange}
            />

            {preview && (
              <img
                src={preview}
                alt="preview"
                className="logo-preview"
              />
            )}
          </div>

          <button className="submit-btn">
            Create Business
          </button>

        </form>
      </div>


<style>{`

.create-wrapper{
  min-height:100vh;
  display:flex;
  align-items:center;
  justify-content:center;
  background:linear-gradient(135deg,#eef2ff,#f8fafc);
  padding:40px 20px;
  font-family:Inter, sans-serif;
}

.create-card{
  background:#fff;
  padding:40px;
  border-radius:18px;
  max-width:850px;
  width:100%;
  box-shadow:0 15px 40px rgba(0,0,0,0.08);
}

.form-header{
  text-align:center;
  margin-bottom:30px;
}

.form-header h2{
  font-weight:700;
  color:#0f172a;
}

.form-header p{
  color:#64748b;
  font-size:14px;
}

.form-grid{
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:18px;
}

.form-grid input,
.form-grid textarea{
  padding:12px 14px;
  border-radius:10px;
  border:1px solid #e2e8f0;
  font-size:14px;
  outline:none;
  transition:0.2s;
}

.form-grid input:focus,
.form-grid textarea:focus{
  border-color:#6366f1;
  box-shadow:0 0 0 3px rgba(99,102,241,0.15);
}

.form-grid textarea{
  grid-column:span 2;
  min-height:90px;
}

.upload-box{
  grid-column:span 2;
}

.upload-box label{
  display:block;
  margin-bottom:8px;
  font-weight:500;
}

.logo-preview{
  margin-top:10px;
  width:80px;
  height:80px;
  border-radius:10px;
  object-fit:cover;
}

.submit-btn{
  grid-column:span 2;
  margin-top:10px;
  padding:14px;
  border:none;
  background:#6366f1;
  color:#fff;
  border-radius:10px;
  font-weight:600;
  font-size:15px;
  cursor:pointer;
  transition:0.3s;
}

.submit-btn:hover{
  background:#4f46e5;
}

@media(max-width:768px){

.form-grid{
grid-template-columns:1fr;
}

textarea,
.upload-box,
.submit-btn{
grid-column:span 1;
}

.create-card{
padding:25px;
}

}

`}</style>

    </div>
  );
}

export default CreateBusiness;