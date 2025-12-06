import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import TopNavbar from "./components/TopNavbar.jsx";
import { Home } from "./pages/Home.jsx";
import { Results } from "./pages/Results.jsx";
import { Flight } from "./pages/Flight.jsx";
import { Checkout } from "./pages/Checkout.jsx";
import Login from "./components/Login.jsx";
import MyBookings from "./pages/MyBookings.jsx";
import { useAuth } from "./context/AuthContext.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

export default function App() {
  const { isAuthenticated } = useAuth();

  return (
    <Router>
      <TopNavbar />

      <div className="container my-4">
        <Routes>

          {/* Redirect root */}
          <Route
            path="/"
            element={
              isAuthenticated ? <Navigate to="/home" /> : <Navigate to="/login" />
            }
          />

          {/* Public */}
          <Route path="/login" element={<Login />} />

          <Route path="/home" element={<Home />} />
          <Route path="/results" element={<Results />} />
          <Route path="/flight/:id" element={<Flight />} />

          {/* Protected */}
          <Route
            path="/checkout/:id"
            element={
              <ProtectedRoute>
                <Checkout />
              </ProtectedRoute>
            }
          />

          <Route
            path="/my-bookings"
            element={
              <ProtectedRoute>
                <MyBookings />
              </ProtectedRoute>
            }
          />

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/" />} />

        </Routes>
      </div>
    </Router>
  );
}
