import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Card, Form, Button, Spinner, Alert } from "react-bootstrap";
import { TextField } from "@mui/material";

const USER_PROFILE_URL = "http://localhost:8080/api/user/profile";

function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const existingUser = sessionStorage.getItem("user");
    const existingRole = sessionStorage.getItem("role");

    if (existingUser && existingRole) {
      console.log("Existing session found. Redirecting...", { existingUser, existingRole });
      navigate(existingRole === "ADMIN" ? "/admin" : "/user", { replace: true });
    }
  }, [navigate]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!username.trim() || !password.trim()) {
      setError("Username and password are required.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      console.log("Login attempt started:", username);

      await axios.get(USER_PROFILE_URL, {
        auth: {
          username,
          password
        }
      });

      const detectedRole = username.toLowerCase().includes("admin") ? "ADMIN" : "USER";
      console.log("Login success. Role detected:", detectedRole);

      sessionStorage.setItem("user", username);
      sessionStorage.setItem("role", detectedRole);
      sessionStorage.setItem("auth", btoa(`${username}:${password}`));

      navigate(detectedRole === "ADMIN" ? "/admin" : "/user", { replace: true });
    } catch (apiError) {
      console.log("Login failed:", apiError);
      setError("Invalid login. Please verify your username and password.");
      sessionStorage.clear();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="d-flex align-items-center justify-content-center" style={{ minHeight: "calc(100vh - 120px)" }}>
      <Card className="shadow-sm" style={{ width: "100%", maxWidth: "420px" }}>
        <Card.Body className="p-4">
          <h3 className="text-center mb-4">Sign In</h3>

          {error && <Alert variant="danger">{error}</Alert>}

          <Form onSubmit={handleSubmit}>
            <div className="mb-3">
              <TextField
                fullWidth
                label="Username"
                variant="outlined"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                autoComplete="username"
                disabled={loading}
              />
            </div>

            <div className="mb-3">
              <TextField
                fullWidth
                label="Password"
                type="password"
                variant="outlined"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
                disabled={loading}
              />
            </div>

            <Button type="submit" variant="primary" className="w-100" disabled={loading}>
              {loading ? (
                <>
                  <Spinner animation="border" size="sm" className="me-2" />
                  Signing in...
                </>
              ) : (
                "Login"
              )}
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </div>
  );
}

export default Login;
