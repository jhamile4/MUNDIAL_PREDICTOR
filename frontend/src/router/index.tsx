import { useNavigate, useRoutes } from "react-router-dom";
import { useEffect } from "react";
import routes from "./config";

export function AppRoutes() {
  const element = useRoutes(routes);
  const navigate = useNavigate();
  useEffect(() => {
    (window as Window & { REACT_APP_NAVIGATE?: typeof navigate }).REACT_APP_NAVIGATE = navigate;
  });
  return element;
}