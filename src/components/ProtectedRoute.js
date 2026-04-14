import React, { useEffect } from "react";
import { Alert } from "@mui/material";
import { useNavigate } from "react-router-dom";

function ProtectedRoute({ children, allowedRole, showDeniedMessage = false }) {
  const navigate = useNavigate();
  const sessionRole = sessionStorage.getItem("role");
  const sessionUser = sessionStorage.getItem("user");
  const hasAccess = sessionUser && sessionRole === allowedRole;

  useEffect(() => {
    if (!hasAccess) {
      console.log("Protected route denied.", {
        expectedRole: allowedRole,
        currentRole: sessionRole,
        currentUser: sessionUser
      });

      const redirectTimer = setTimeout(() => {
        navigate("/", { replace: true });
      }, showDeniedMessage ? 1200 : 0);

      return () => clearTimeout(redirectTimer);
    }
    return undefined;
  }, [allowedRole, hasAccess, navigate, sessionRole, sessionUser, showDeniedMessage]);

  if (hasAccess) {
    return children;
  }

  if (showDeniedMessage) {
    return (
      <Alert severity="error" sx={{ mt: 4 }}>
        Access Denied. You are not authorized to view this page.
      </Alert>
    );
  }

  return null;
}

export default ProtectedRoute;
