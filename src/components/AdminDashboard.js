import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Card, Button, Spinner, Alert } from "react-bootstrap";
import { Typography } from "@mui/material";

const ADMIN_DASHBOARD_URL = "http://localhost:8080/api/admin/dashboard";
const USER_PROFILE_URL = "http://localhost:8080/api/user/profile";

function AdminDashboard() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [responseData, setResponseData] = useState(null);

  const username = sessionStorage.getItem("user");
  const role = sessionStorage.getItem("role");
  const authToken = sessionStorage.getItem("auth");

  useEffect(() => {
    if (!username || role !== "ADMIN") {
      console.log("Admin dashboard access denied.", { username, role });
      setError("Access Denied. Redirecting to login...");
      const timer = setTimeout(() => navigate("/", { replace: true }), 1200);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [navigate, role, username]);

  const getAuthHeaders = () => ({
    headers: {
      Authorization: `Basic ${authToken || ""}`
    }
  });

  const handleGetAdminData = async () => {
    setLoading(true);
    setError("");
    setResponseData(null);
    console.log("Calling ADMIN dashboard API...");

    try {
      const response = await axios.get(ADMIN_DASHBOARD_URL, getAuthHeaders());
      setResponseData(response.data);
      console.log("Admin API success:", response.data);
    } catch (apiError) {
      console.log("Admin API failed:", apiError);
      setError("Failed to fetch admin data. Please login again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGetProfile = async () => {
    setLoading(true);
    setError("");
    setResponseData(null);
    console.log("Calling USER profile API from admin dashboard...");

    try {
      const response = await axios.get(USER_PROFILE_URL, getAuthHeaders());
      setResponseData(response.data);
      console.log("User profile API success:", response.data);
    } catch (apiError) {
      console.log("User profile API failed:", apiError);
      setError("Failed to fetch user profile.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    console.log("Admin dashboard logout triggered for:", username);
    sessionStorage.clear();
    navigate("/", { replace: true });
  };

  return (
    <Card className="shadow-sm mx-auto" style={{ maxWidth: "800px" }}>
      <Card.Body className="p-4">
        <Typography variant="h5" gutterBottom>
          Admin Dashboard
        </Typography>
        <p className="text-muted">Welcome, {username}</p>

        {error && <Alert variant="danger">{error}</Alert>}

        <div className="d-flex gap-2 flex-wrap mb-3">
          <Button variant="danger" onClick={handleGetAdminData} disabled={loading || role !== "ADMIN"}>
            {loading ? (
              <>
                <Spinner animation="border" size="sm" className="me-2" />
                Loading...
              </>
            ) : (
              "Get Admin Data"
            )}
          </Button>

          <Button variant="primary" onClick={handleGetProfile} disabled={loading}>
            Get Profile
          </Button>

          <Button variant="outline-danger" onClick={handleLogout}>
            Logout
          </Button>
        </div>

        {responseData && (
          <Card bg="light">
            <Card.Body>
              <Card.Title>API Response</Card.Title>
              <pre className="mb-0">{JSON.stringify(responseData, null, 2)}</pre>
            </Card.Body>
          </Card>
        )}
      </Card.Body>
    </Card>
  );
}

export default AdminDashboard;
