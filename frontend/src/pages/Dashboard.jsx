// pages/Dashboard.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const [userData, setUserData] = useState({
    favoriteMemories: [],
  });

  // Fetch dashboard data with userId
  const fetchDashboardData = async () => {
    try {
      const userId = localStorage.getItem("userId"); // must be set at login
      if (!userId) return;

      const response = await fetch(`http://localhost:5000/api/dashboard?userId=${userId}`);
      const data = await response.json();

      setUserData({
        favoriteMemories: data.favoriteMemories || [],
      });
    } catch (error) {
      console.error("Failed to fetch dashboard data:", error);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  return (
    <div className="dashboard-container">
      <aside className="sidebar">
        <h3>MENU</h3>
        <nav>
          <ul>
            <li>
              <Link to="/dashboard" className="active-link">Dashboard</Link>
            </li>
            <li>
              <Link to="/upload">Store Memories (Upload)</Link>
            </li>
            <li>
              <Link to="/gallery">Gallery</Link>
            </li>
          </ul>
        </nav>
      </aside>

      <main className="dashboard-main">
        <div className="dashboard-content">

          {/* Favorite Memories Section */}
          <section className="favorite-memories">
            <h3>Favorite Memories</h3>

            <div className="memories-grid">
              {userData.favoriteMemories.length === 0 ? (
                <p>No favorite memories yet.</p>
              ) : (
                userData.favoriteMemories.map((memory) => (
                  <img
                    key={memory.id}
                    src={memory.url.startsWith("http") 
                      ? memory.url 
                      : `http://localhost:5000/${memory.url}`}
                    alt={memory.title || "Favorite Memory"}
                  />
                ))
              )}
            </div>

          </section>

        </div>
      </main>
    </div>
  );
}

export default Dashboard;