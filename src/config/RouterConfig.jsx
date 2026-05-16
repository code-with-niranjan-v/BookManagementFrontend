import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "../components/userComponents/Login";
import SignUp from "../components/userComponents/SignUp";
import Home from "../components/userComponents/Home";
import Landing from "../components/common/Landing";
import ProtectedRoute from "../utils/ProtectedRoute";
export default function RouterConfig() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<SignUp />} />
        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />
        <Route path="/" element={<Landing />} />
      </Routes>
    </BrowserRouter>
  );
}
