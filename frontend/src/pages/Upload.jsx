import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Upload.css";

function Upload() {
  const [file, setFile] = useState(null);
  const navigate = useNavigate();

  const handleUpload = async () => {
  if (!file) return alert("Please select a file!");

  const formData = new FormData();
  formData.append("file", file);

  const userId = localStorage.getItem("userId");

  if (!userId) {
    alert("User not logged in.");
    return;
  }

  formData.append("userId", userId);

  try {
    const res = await axios.post("http://localhost:5000/api/upload", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    alert("Uploaded successfully!");

    navigate("/gallery");

  } catch (err) {
    console.error("Upload error:", err.response || err);
    alert("Upload failed. Please try again.");
  }
};

  return (
    <div className="upload-page-container">
      <div className="upload-card">
        <h2 className="upload-card-title">Store Memories</h2>

        <input
          type="file"
          className="upload-input"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <button className="upload-btn" onClick={handleUpload}>
          Upload
        </button>
      </div>
    </div>
  );
}

export default Upload;