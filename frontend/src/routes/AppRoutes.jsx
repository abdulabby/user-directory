import { Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import ListUsers from "../pages/ListUsers";
import AddUser from "../pages/AddUser";
import Login from "../pages/Login";
import PrivateRoute from "./PrivateRoute";   // ✅ IMPORT THIS

export default function AppRoutes() {
  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<Navigate to="/list" />} />

        <Route path="/list" element={<ListUsers />} />
        <Route path="/login" element={<Login />} />

        {/* 🔐 PROTECTED ADD USER PAGE */}
        <Route
          path="/add"
          element={
            <PrivateRoute>
              <AddUser />
            </PrivateRoute>
          }
        />
      </Routes>
    </MainLayout>
  );
}
