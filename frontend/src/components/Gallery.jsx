// src/components/Gallery.jsx
import { useEffect, useState } from "react";
import axios from "axios";
import "./Gallery.css";

function Gallery() {
  const [images, setImages] = useState([]);
  const [zoomedImage, setZoomedImage] = useState(null); // for click-to-zoom

  // load gallery
  const fetchImages = () => {
    axios.get("http://localhost:5000/api/gallery")
      .then(res => setImages(res.data));
  };

  useEffect(() => {
    fetchImages();
  }, []);

  // =========================
  // TOGGLE FAVORITE HEART
  // =========================
  const toggleFavorite = async (e, memoryId) => {
    e.stopPropagation();

    try {
      await axios.post("http://localhost:5000/api/favorite", {
        memoryId: memoryId
      });

      fetchImages();
    } catch (error) {
      console.error("Favorite update failed:", error);
    }
  };

  // =========================
  // DELETE MEMORY
  // =========================
  const deleteMemory = async (e, memoryId) => {

    e.stopPropagation();

    try {

      await axios.delete(`http://localhost:5000/api/delete/${memoryId}`);

      setImages(images.filter(img => img.id !== memoryId));

    } catch (error) {
      console.error("Delete failed:", error);
    }

  };

  return (
    <div className="gallery-container">
      <h2>Gallery</h2>

      <div className="gallery-grid">
        {images.map((img) => (
          <div
            key={img.id}
            className="gallery-item"
            onClick={() => setZoomedImage(img)}
          >

            <img
              src={img.url.startsWith("http") ? img.url : `http://localhost:5000${img.url}`}
              alt={img.title || "Memory"}
            />

            <div className="gallery-overlay">

              <span className="upload-time">
                {new Date(img.createdAt).toLocaleString()}
              </span>

              <div style={{display:"flex", gap:"10px"}}>

                {/* FAVORITE HEART */}
                <span
                  className="favorite-heart"
                  onClick={(e) => toggleFavorite(e, img.id)}
                  style={{
                    color: img.favorite ? "red" : "white"
                  }}
                >
                  {img.favorite ? "❤️" : "♡"}
                </span>

                {/* DELETE BUTTON */}
                <span
                  className="delete-icon"
                  onClick={(e) => deleteMemory(e, img.id)}
                >
                  🗑
                </span>

              </div>

            </div>
          </div>
        ))}
      </div>

      {/* Zoom overlay lightbox */}
      {zoomedImage && (
        <div className="zoom-overlay" onClick={() => setZoomedImage(null)}>
          <img
            src={zoomedImage.url.startsWith("http") ? zoomedImage.url : `http://localhost:5000${zoomedImage.url}`}
            alt={zoomedImage.title || "Memory"}
            className="zoomed-img"
          />
        </div>
      )}
    </div>
  );
}

export default Gallery;