import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={styles.nav}>
      <div style={styles.left}>
        <Link to="/" style={styles.logo}>
          Song Space 🎵
        </Link>
      </div>

      <div style={styles.right}>
        <Link to="/" style={styles.link}>
          Home
        </Link>
        <Link to="/quiz" style={styles.link}>
          Quiz
        </Link>
        <Link to="/share" style={styles.link}>
          Share
        </Link>
        <Link to="/explore" style={styles.link}>
          Explore
        </Link>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    height: "80px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 32px",
    background: "rgba(255,255,255,0.85)",
    backdropFilter: "blur(10px)",
    borderBottom: "1px solid #e8e8e8",
    position: "sticky",
    top: 0,
    zIndex: 100,
  },
  left: {
    display: "flex",
    alignItems: "center",
  },
  right: {
    display: "flex",
    gap: "22px",
    alignItems: "center",
  },
  logo: {
    textDecoration: "none",
    color: "#111",
    fontWeight: "700",
    fontSize: "22px",
  },
  link: {
    textDecoration: "none",
    color: "#333",
    fontSize: "15px",
  },
};

export default Navbar;