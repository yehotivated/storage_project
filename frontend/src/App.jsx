import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Upload from "./pages/Upload";
import Gallery from "./components/Gallery";
import { useState } from "react";

// ✅ Import UserProvider
import { UserProvider } from "./context/UserContext";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // ✅ Receive user info from login
  const handleLogin = (userData) => {
    setIsLoggedIn(true);
    if (userData?.username) {
      localStorage.setItem("username", userData.username); // optional fallback
    }
  };

  return (
    <UserProvider>
      <Router>
        <Routes>
          <Route
            path="/"
            element={isLoggedIn ? <Navigate to="/dashboard" /> : <Navigate to="/login" />}
          />
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route
            path="/dashboard"
            element={isLoggedIn ? <Dashboard /> : <Navigate to="/login" />}
          />
          <Route
            path="/upload"
            element={isLoggedIn ? <Upload /> : <Navigate to="/login" />}
          />
          <Route
            path="/gallery"
            element={isLoggedIn ? <Gallery /> : <Navigate to="/login" />}
          />
        </Routes>
      </Router>
    </UserProvider>
  );
}

export default App;