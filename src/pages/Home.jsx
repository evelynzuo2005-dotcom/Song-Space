import { useState } from "react";
import { Link } from "react-router-dom";
import { signInWithPopup, signOut } from "firebase/auth";
import { auth, provider } from "../firebase/config";

function Home() {
  const [user, setUser] = useState(null);

  async function handleGoogleLogin() {
    try {
      const result = await signInWithPopup(auth, provider);
      setUser(result.user);
    } catch (error) {
      console.error("Login error:", error);
      alert("Google login failed.");
    }
  }

  async function handleLogout() {
    try {
      await signOut(auth);
      setUser(null);
    } catch (error) {
      console.error("Logout error:", error);
    }
  }

  return (
    <div style={styles.page}>
      <div style={styles.hero}>
        <p style={styles.eyebrow}>A small social space for music lovers</p>

        <h1 style={styles.title}>
          Song Space is where people share songs, moods, and music taste.
        </h1>

        <p style={styles.description}>
          Answer a few questions about your music preferences, post songs you
          love, and explore what other people are listening to.
        </p>

        <div style={styles.buttonRow}>
          <Link to="/quiz" style={styles.primaryButton}>
            Start the Quiz
          </Link>

          <Link to="/explore" style={styles.secondaryButton}>
            Explore Music
          </Link>
        </div>

        <div style={{ marginTop: "22px" }}>
          {!user ? (
            <button onClick={handleGoogleLogin} style={styles.loginButton}>
              Sign in with Google
            </button>
          ) : (
            <div>
              <p style={styles.userText}>Logged in as: {user.displayName}</p>
              <button onClick={handleLogout} style={styles.loginButton}>
                Log out
              </button>
            </div>
          )}
        </div>
      </div>

      <div style={styles.cards}>
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>Take the Quiz</h2>
          <p style={styles.cardText}>
            Choose your favorite genre and mood to generate a simple music vibe.
          </p>
        </div>

        <div style={styles.card}>
          <h2 style={styles.cardTitle}>Share a Song</h2>
          <p style={styles.cardText}>
            Post a track you love with a short note about why it matters to you.
          </p>
        </div>

        <div style={styles.card}>
          <h2 style={styles.cardTitle}>Join the Feed</h2>
          <p style={styles.cardText}>
            Browse community posts, discover new artists, and connect through music.
          </p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    padding: "50px 40px",
    background: "linear-gradient(to bottom, #fffaf2, #f7f1ff)",
  },
  hero: {
    maxWidth: "850px",
    marginBottom: "40px",
  },
  eyebrow: {
    fontSize: "14px",
    textTransform: "uppercase",
    letterSpacing: "1px",
    color: "#7a6f8f",
    marginBottom: "14px",
  },
  title: {
    fontSize: "52px",
    lineHeight: 1.1,
    margin: "0 0 18px 0",
    maxWidth: "900px",
  },
  description: {
    fontSize: "18px",
    lineHeight: 1.7,
    color: "#555",
    maxWidth: "700px",
    marginBottom: "28px",
  },
  buttonRow: {
    display: "flex",
    gap: "14px",
    flexWrap: "wrap",
  },
  primaryButton: {
    background: "#111",
    color: "white",
    padding: "14px 20px",
    borderRadius: "14px",
    textDecoration: "none",
  },
  secondaryButton: {
    background: "white",
    color: "#111",
    padding: "14px 20px",
    borderRadius: "14px",
    textDecoration: "none",
    border: "1px solid #ddd",
  },
  loginButton: {
    background: "#ffffff",
    border: "1px solid #ddd",
    borderRadius: "12px",
    padding: "12px 18px",
    cursor: "pointer",
    fontSize: "14px",
  },
  userText: {
    marginBottom: "10px",
    color: "#444",
  },
  cards: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "18px",
    marginTop: "30px",
  },
  card: {
    background: "rgba(255,255,255,0.75)",
    backdropFilter: "blur(8px)",
    borderRadius: "22px",
    padding: "22px",
    boxShadow: "0 8px 24px rgba(0,0,0,0.05)",
  },
  cardTitle: {
    marginTop: 0,
    marginBottom: "10px",
    fontSize: "22px",
  },
  cardText: {
    margin: 0,
    color: "#555",
    lineHeight: 1.6,
  },
};

export default Home;