import React from "react";
import { Container, Navbar, Nav } from "react-bootstrap";
import { Routes, Route, useNavigate } from "react-router-dom";
import Login from "./components/Login";
import UserDashboard from "./components/UserDashboard";
import AdminDashboard from "./components/AdminDashboard";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  const navigate = useNavigate();
  const username = sessionStorage.getItem("user");
  const role = sessionStorage.getItem("role");

  const handleLogout = () => {
    console.log("Logging out user:", username);
    sessionStorage.clear();
    navigate("/", { replace: true });
  };

  return (
    <div className="min-vh-100 bg-light">
      <Navbar bg="dark" variant="dark" expand="lg">
        <Container>
          <Navbar.Brand>RBAC Frontend</Navbar.Brand>
          <Navbar.Toggle aria-controls="rbac-navbar-nav" />
          <Navbar.Collapse id="rbac-navbar-nav">
            <Nav className="me-auto">
              {!username && <Nav.Link onClick={() => navigate("/")}>Login</Nav.Link>}
              {role === "USER" && <Nav.Link onClick={() => navigate("/user")}>User Dashboard</Nav.Link>}
              {role === "ADMIN" && (
                <>
                  <Nav.Link onClick={() => navigate("/admin")}>Admin Dashboard</Nav.Link>
                  <Nav.Link onClick={() => navigate("/user")}>User Dashboard</Nav.Link>
                </>
              )}
            </Nav>
            {username && (
              <Nav>
                <Navbar.Text className="me-3">
                  Signed in as: <strong>{username}</strong> ({role})
                </Navbar.Text>
                <Nav.Link onClick={handleLogout}>Logout</Nav.Link>
              </Nav>
            )}
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Container className="py-4">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route
            path="/user"
            element={
              <ProtectedRoute allowedRole="USER">
                <UserDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRole="ADMIN" showDeniedMessage>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Login />} />
        </Routes>
      </Container>
    </div>
  );
}

export default App;
