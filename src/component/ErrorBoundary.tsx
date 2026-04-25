import { Navigate } from "react-router-dom";

export const ErrorRedirect = () => {
  return <Navigate to="/" replace />;
};