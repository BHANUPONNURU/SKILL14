import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./Component/Home";
import Login from "./Component/Login";
import Profile from "./Component/Profile";
import Register from "./Component/Register";
import ProtectedRoute from "./Component/ProtectedRoute";
import { getStoredUser } from "./utils/auth";

function App() {
  const storedUser = getStoredUser();

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<Navigate to={storedUser ? "/home" : "/login"} replace />}
        />
        <Route
          path="/login"
          element={storedUser ? <Navigate to="/home" replace /> : <Login />}
        />
        <Route
          path="/register"
          element={storedUser ? <Navigate to="/home" replace /> : <Register />}
        />
        <Route element={<ProtectedRoute />}>
          <Route path="/home" element={<Home />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
        <Route
          path="*"
          element={<Navigate to={storedUser ? "/home" : "/login"} replace />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
