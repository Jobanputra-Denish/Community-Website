import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function FormJob() {

  const [jobTitle, setJobTitle] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [city, setCity] = useState("");
  const [locationDetails, setlocationDetails] = useState("");
  const [education, setEducation] = useState("");
  const [skill, setSkill] = useState("");
  const [appDead, setappDead] = useState("");
  const [applyurl, setapplyurl] = useState("");
  const [coverImage, setCoverImage] = useState(null);
  const [preview, setPreview] = useState(null);

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleImage = (e) => {
    const file = e.target.files[0];
    setCoverImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleJobSubmit = async (e) => {
    e.preventDefault();

    if (!jobTitle || !description || !type || !companyName || !city || !locationDetails || !education || !skill || !coverImage || !appDead || !applyurl) {
      alert("Please fill all required fields");
      return;
    }

    try {

      const formData = new FormData();
      formData.append("jobTitle", jobTitle);
      formData.append("description", description);
      formData.append("jobType", type);
      formData.append("companyName", companyName);
      formData.append("city", city);
      formData.append("locationDetails", locationDetails);
      formData.append("education", education);
      formData.append("skill", skill);
      formData.append("coverImage", coverImage);
      formData.append("appDead", appDead);
      formData.append("applyurl", applyurl);

      await axios.post(
        "http://localhost:5000/api/job/",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert("Job posted successfully!");
      navigate("/");

    } catch (error) {
      alert(error.response?.data?.message || "Failed to post job");
    }
  };

  return (
    <div className="job-wrapper">

      <div className="job-card">

        <div className="job-header">
          <h2>Post a New Job</h2>
          <p>Reach thousands of candidates by posting your job here</p>
        </div>

        <form onSubmit={handleJobSubmit} className="job-grid">

          <input
            type="text"
            placeholder="Job Title"
            value={jobTitle}
            onChange={(e) => setJobTitle(e.target.value)}
          />

          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="">Job Type</option>
            <option value="Full-Time">Full-Time</option>
            <option value="Part-Time">Part-Time</option>
            <option value="Internship">Internship</option>
            <option value="Contract">Contract</option>
          </select>

          <input
            type="text"
            placeholder="Company Name"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
          />

          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
          >
            <option value="">City</option>
            <option>Ahmedabad</option>
            <option>Rajkot</option>
            <option>Surat</option>
            <option>Vadodara</option>
          </select>

          <select
            value={locationDetails}
            onChange={(e) => setlocationDetails(e.target.value)}
          >
            <option value="">Location Type</option>
            <option>Onsite</option>
            <option>Remote</option>
            <option>Hybrid</option>
          </select>

          <input
            type="text"
            placeholder="Minimum Education"
            value={education}
            onChange={(e) => setEducation(e.target.value)}
          />

          <input
            type="text"
            placeholder="Required Skills"
            value={skill}
            onChange={(e) => setSkill(e.target.value)}
          />

          <input
            type="date"
            value={appDead}
            onChange={(e) => setappDead(e.target.value)}
          />

          <input
            type="text"
            placeholder="Apply URL"
            value={applyurl}
            onChange={(e) => setapplyurl(e.target.value)}
          />

          <textarea
            placeholder="Job Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <div className="upload-box">
            <label>Upload Cover Image</label>

            <input
              type="file"
              onChange={handleImage}
            />

            {preview && (
              <img src={preview} className="preview-img" alt="preview" />
            )}
          </div>

          <button className="submit-btn">
            Post Job
          </button>

        </form>

      </div>

<style>{`

.job-wrapper{
min-height:100vh;
display:flex;
justify-content:center;
align-items:center;
padding:40px 20px;
background:linear-gradient(135deg,#e0f2fe,#f8fafc);
font-family:Inter, sans-serif;
}

.job-card{
background:#ffffffcc;
backdrop-filter:blur(10px);
padding:40px;
border-radius:18px;
max-width:900px;
width:100%;
box-shadow:0 20px 40px rgba(0,0,0,0.08);
}

.job-header{
text-align:center;
margin-bottom:30px;
}

.job-header h2{
font-weight:700;
color:#0f172a;
}

.job-header p{
color:#64748b;
font-size:14px;
}

.job-grid{
display:grid;
grid-template-columns:1fr 1fr;
gap:18px;
}

.job-grid input,
.job-grid select,
.job-grid textarea{
padding:12px 14px;
border-radius:10px;
border:1px solid #e2e8f0;
font-size:14px;
outline:none;
transition:0.2s;
}

.job-grid input:focus,
.job-grid select:focus,
.job-grid textarea:focus{
border-color:#6366f1;
box-shadow:0 0 0 3px rgba(99,102,241,0.15);
}

.job-grid textarea{
grid-column:span 2;
min-height:100px;
}

.upload-box{
grid-column:span 2;
}

.upload-box label{
display:block;
margin-bottom:8px;
font-weight:500;
}

.preview-img{
margin-top:10px;
width:120px;
border-radius:10px;
}

.submit-btn{
grid-column:span 2;
padding:14px;
border:none;
border-radius:10px;
background:#6366f1;
color:#fff;
font-weight:600;
cursor:pointer;
transition:0.3s;
}

.submit-btn:hover{
background:#4f46e5;
}

@media(max-width:768px){

.job-grid{
grid-template-columns:1fr;
}

textarea,
.upload-box,
.submit-btn{
grid-column:span 1;
}

.job-card{
padding:25px;
}

}

`}</style>

    </div>
  );
}

export default FormJob;