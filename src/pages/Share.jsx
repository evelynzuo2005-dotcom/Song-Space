import { useState } from "react";

function Share({ addPost }) {
  const [song, setSong] = useState("");
  const [artist, setArtist] = useState("");
  const [vibe, setVibe] = useState("Pop Party 🎉");
  const [note, setNote] = useState("");

  function handleSubmit() {
    if (!song || !artist || !note) {
      alert("Please fill in all fields.");
      return;
    }

    const newPost = {
      song,
      artist,
      vibe,
      note,
    };

    addPost(newPost);

    setSong("");
    setArtist("");
    setVibe("Pop Party 🎉");
    setNote("");

    alert("Post added! Go to Explore to see it.");
  }

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>Share a Song</h1>
      <p style={styles.subtitle}>
        Post a song you love and tell people why it matters to you.
      </p>

      <div style={styles.formCard}>
        <label style={styles.label}>
          Song Title
          <input
            type="text"
            value={song}
            onChange={(e) => setSong(e.target.value)}
            style={styles.input}
            placeholder="Enter song title"
          />
        </label>

        <label style={styles.label}>
          Artist
          <input
            type="text"
            value={artist}
            onChange={(e) => setArtist(e.target.value)}
            style={styles.input}
            placeholder="Enter artist name"
          />
        </label>

        <label style={styles.label}>
          Vibe
          <select
            value={vibe}
            onChange={(e) => setVibe(e.target.value)}
            style={styles.input}
          >
            <option>Pop Party 🎉</option>
            <option>Sad Vibes 💔</option>
            <option>Indie Chill 🌿</option>
            <option>Rock Energy ⚡️</option>
            <option>Late Night Mood 🌙</option>
          </select>
        </label>

        <label style={styles.label}>
          Why do you like it?
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            style={styles.textarea}
            placeholder="Write a short note..."
          />
        </label>

        <button style={styles.button} onClick={handleSubmit}>
          Post
        </button>
      </div>
    </div>
  );
}

const styles = {
  page: {
    padding: "40px",
    minHeight: "100vh",
    background: "#fcf9f4",
  },
  title: {
    fontSize: "36px",
    marginBottom: "10px",
  },
  subtitle: {
    color: "#555",
    marginBottom: "30px",
    maxWidth: "650px",
  },
  formCard: {
    background: "white",
    borderRadius: "20px",
    padding: "24px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.06)",
    maxWidth: "620px",
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },
  label: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    fontSize: "14px",
  },
  input: {
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid #ccc",
    fontSize: "14px",
  },
  textarea: {
    minHeight: "110px",
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid #ccc",
    fontSize: "14px",
    resize: "vertical",
  },
  button: {
    padding: "12px 18px",
    borderRadius: "12px",
    border: "none",
    background: "#111",
    color: "white",
    fontSize: "14px",
    cursor: "pointer",
    width: "140px",
  },
};

export default Share;