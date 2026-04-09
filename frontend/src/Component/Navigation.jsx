import { NavLink, useNavigate } from "react-router-dom";
import { clearUserSession, getStoredUser } from "../utils/auth";

function Navigation() {
  const navigate = useNavigate();
  const user = getStoredUser();

  const handleLogout = () => {
    clearUserSession();
    navigate("/login");
  };

  return (
    <header className="topbar">
      <div>
        <p className="eyebrow">Authentication App</p>
        <h2>Hello, {user?.username}</h2>
      </div>

      <nav className="nav-links">
        <NavLink to="/home">Home</NavLink>
        <NavLink to="/profile">Profile</NavLink>
        <button type="button" className="logout-button" onClick={handleLogout}>
          Logout
        </button>
      </nav>
    </header>
  );
}

export default Navigation;
