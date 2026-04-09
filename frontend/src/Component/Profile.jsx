import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navigation from "./Navigation";
import { API_BASE_URL, clearUserSession, getStoredUser } from "../utils/auth";

function Profile() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const storedUser = getStoredUser();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/${storedUser.id}`);
        setUser(response.data);
      } catch (err) {
        setError("Unable to load profile details.");
        if (err.response?.status === 404) {
          clearUserSession();
          navigate("/login", { replace: true });
        }
      } finally {
        setLoading(false);
      }
    };

    if (storedUser?.id) {
      fetchProfile();
    } else {
      clearUserSession();
      navigate("/login", { replace: true });
    }
  }, [storedUser?.id, navigate]);

  return (
    <div className="page-shell">
      <Navigation />
      <section className="content-card">
        <p className="eyebrow">Profile Data</p>
        <h1>Profile</h1>

        {loading ? <p className="form-message">Loading profile...</p> : null}
        {error ? <p className="form-message error">{error}</p> : null}

        {user ? (
          <div className="profile-grid">
            <div className="profile-item">
              <span>User ID</span>
              <strong>{user.id}</strong>
            </div>
            <div className="profile-item">
              <span>Username</span>
              <strong>{user.username}</strong>
            </div>
            <div className="profile-item">
              <span>Email</span>
              <strong>{user.email}</strong>
            </div>
          </div>
        ) : null}
      </section>
    </div>
  );
}

export default Profile;
