import type { RouteObject } from "react-router-dom";
import NotFound from "../pages/NotFound.tsx";
import Home from "../pages/home/page";
import MiSala from "../pages/mi-sala/page";
import MisPredicciones from "../pages/mis-predicciones/page";
import Predecir from "../pages/predecir/page";
import Ranking from "../pages/ranking/page";
import Perfil from "../pages/perfil/page";
import Login from "../pages/login/page";
import Registro from "../pages/registro/page";
import CrearSala from "../pages/crear-sala/page";

const routes: RouteObject[] = [
  { path: "/", element: <Home /> },
  { path: "/mi-sala", element: <MiSala /> },
  { path: "/crear-sala", element: <CrearSala /> },
  { path: "/mis-predicciones", element: <MisPredicciones /> },
  { path: "/predecir", element: <Predecir /> },
  { path: "/ranking", element: <Ranking /> },
  { path: "/perfil", element: <Perfil /> },
  { path: "/login", element: <Login /> },
  { path: "/registro", element: <Registro /> },
  { path: "*", element: <NotFound /> },
];

export default routes;