import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Card, Button, Spinner, Alert } from "react-bootstrap";
import { Typography } from "@mui/material";

const USER_PROFILE_URL = "http://localhost:8080/api/user/profile";
const ADMIN_DASHBOARD_URL = "http://localhost:8080/api/admin/dashboard";

function UserDashboard() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [responseData, setResponseData] = useState(null);

  const username = sessionStorage.getItem("user");
  const role = sessionStorage.getItem("role");
  const authToken = sessionStorage.getItem("auth");

  useEffect(() => {
    if (!username || !role) {
      console.log("No valid session found. Redirecting to login.");
      navigate("/", { replace: true });
    }
  }, [navigate, role, username]);

  const getAuthHeaders = () => ({
    headers: {
      Authorization: `Basic ${authToken || ""}`
    }
  });

  const handleGetProfile = async () => {
    setLoading(true);
    setError("");
    setResponseData(null);
    console.log("Calling USER profile API...");

    try {
      const response = await axios.get(USER_PROFILE_URL, getAuthHeaders());
      setResponseData(response.data);
      console.log("User profile API success:", response.data);
    } catch (apiError) {
      console.log("User profile API failed:", apiError);
      setError("Failed to fetch profile data. Please login again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGetAdminData = async () => {
    if (role !== "ADMIN") {
      setError("You are not authorized to call admin API.");
      return;
    }

    setLoading(true);
    setError("");
    setResponseData(null);
    console.log("Calling ADMIN dashboard API from user dashboard...");

    try {
      const response = await axios.get(ADMIN_DASHBOARD_URL, getAuthHeaders());
      setResponseData(response.data);
    } catch (apiError) {
      console.log("Admin API call failed:", apiError);
      setError("Admin API call failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    console.log("User dashboard logout triggered for:", username);
    sessionStorage.clear();
    navigate("/", { replace: true });
  };

  return (
    <Card className="shadow-sm mx-auto" style={{ maxWidth: "800px" }}>
      <Card.Body className="p-4">
        <Typography variant="h5" gutterBottom>
          User Dashboard
        </Typography>
        <p className="text-muted">Welcome, {username}</p>

        <div className="d-flex gap-2 flex-wrap mb-3">
          <Button variant="primary" onClick={handleGetProfile} disabled={loading}>
            {loading ? (
              <>
                <Spinner animation="border" size="sm" className="me-2" />
                Loading...
              </>
            ) : (
              "Get Profile"
            )}
          </Button>

          {role === "ADMIN" && (
            <Button variant="warning" onClick={handleGetAdminData} disabled={loading}>
              Get Admin Data
            </Button>
          )}

          <Button variant="outline-danger" onClick={handleLogout}>
            Logout
          </Button>
        </div>

        {error && <Alert variant="danger">{error}</Alert>}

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

export default UserDashboard;
