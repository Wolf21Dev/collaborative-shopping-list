import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Lists from "../pages/Lists";
import Items from "../pages/Items";
import PrivateRoute from "./PrivateRoute";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/lists"
          element={
            <PrivateRoute>
              <Lists />
            </PrivateRoute>
          }
        />

        <Route
          path="/lists/:listId"
          element={
            <PrivateRoute>
              <Items />
            </PrivateRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
