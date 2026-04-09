import Navigation from "./Navigation";
import { getStoredUser } from "../utils/auth";

function Home() {
  const user = getStoredUser();

  return (
    <div className="page-shell">
      <Navigation />
      <section className="content-card">
        <p className="eyebrow">Protected Page</p>
        <h1>Home</h1>
        <p className="lead">
          You are logged in as <strong>{user?.username}</strong>. This page is available only when
          a user session exists in local storage.
        </p>
        <div className="info-grid">
          <article>
            <h3>Session Saved</h3>
            <p>The application stores your user id and username after a successful login.</p>
          </article>
          <article>
            <h3>Profile Ready</h3>
            <p>The Profile page uses that stored id to fetch your full details from the backend.</p>
          </article>
        </div>
      </section>
    </div>
  );
}

export default Home;
