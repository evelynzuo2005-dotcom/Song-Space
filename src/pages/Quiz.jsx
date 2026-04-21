import { useState } from "react";

function Quiz() {
  const [genre, setGenre] = useState("");
  const [mood, setMood] = useState("");
  const [result, setResult] = useState(null);

  function handleGenerate() {
    let vibe = "";
    let description = "";
    let color = "";

    if (genre === "pop" && mood === "happy") {
      vibe = "Pop Party 🎉";
      description =
        "You probably like catchy songs, bright energy, and music that feels fun and expressive.";
      color = "#ffe0f0";
    } else if (genre === "rock") {
      vibe = "Rock Energy ⚡️";
      description =
        "You enjoy stronger sounds, emotional intensity, and music that feels bold and powerful.";
      color = "#ffe4d6";
    } else if (genre === "indie") {
      vibe = "Indie Chill 🌿";
      description =
        "You may like softer sounds, personal lyrics, and music that feels calm, thoughtful, or intimate.";
      color = "#e3f3df";
    } else if (mood === "sad") {
      vibe = "Sad Vibes 💔";
      description =
        "You are drawn to emotional songs that feel reflective, nostalgic, and quietly intense.";
      color = "#e6ecff";
    } else {
      vibe = "Mixed Taste 🎧";
      description =
        "Your music taste moves across moods and styles, which makes it flexible and open-ended.";
      color = "#f2e8ff";
    }

    setResult({ vibe, description, color });
  }

  return (
    <div style={styles.page}>
      <div style={styles.leftPanel}>
        <h1 style={styles.title}>Song Space Quiz</h1>
        <p style={styles.subtitle}>
          Answer a few simple questions and generate your music vibe.
        </p>

        <div style={styles.formCard}>
          <label style={styles.label}>
            Favorite Genre
            <select
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
              style={styles.input}
            >
              <option value="">-- Select --</option>
              <option value="pop">Pop</option>
              <option value="rock">Rock</option>
              <option value="indie">Indie</option>
            </select>
          </label>

          <label style={styles.label}>
            Current Mood
            <select
              value={mood}
              onChange={(e) => setMood(e.target.value)}
              style={styles.input}
            >
              <option value="">-- Select --</option>
              <option value="happy">Happy</option>
              <option value="sad">Sad</option>
              <option value="chill">Chill</option>
            </select>
          </label>

          <button style={styles.button} onClick={handleGenerate}>
            Generate My Vibe
          </button>
        </div>
      </div>

      <div style={styles.rightPanel}>
        {result ? (
          <div style={{ ...styles.resultCard, background: result.color }}>
            <p style={styles.smallLabel}>Your result</p>
            <h2 style={styles.resultTitle}>{result.vibe}</h2>
            <p style={styles.resultText}>{result.description}</p>
          </div>
        ) : (
          <div style={styles.placeholderCard}>
            <p style={styles.placeholderText}>
              Your music vibe card will appear here after you answer the quiz.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    minHeight: "calc(100vh - 80px)",
    background: "#fbf8f3",
  },
  leftPanel: {
    padding: "40px",
    borderRight: "1px solid #e5e5e5",
    background: "#fffdf9",
  },
  rightPanel: {
    padding: "40px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#f8f3ff",
  },
  title: {
    fontSize: "40px",
    marginBottom: "12px",
  },
  subtitle: {
    color: "#555",
    lineHeight: 1.7,
    maxWidth: "560px",
    marginBottom: "28px",
  },
  formCard: {
    background: "white",
    borderRadius: "20px",
    padding: "24px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.05)",
    maxWidth: "460px",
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
    borderRadius: "12px",
    border: "1px solid #ccc",
    fontSize: "14px",
  },
  button: {
    padding: "12px 18px",
    borderRadius: "12px",
    border: "none",
    background: "#111",
    color: "white",
    fontSize: "14px",
    cursor: "pointer",
    width: "180px",
  },
  resultCard: {
    width: "100%",
    maxWidth: "420px",
    borderRadius: "28px",
    padding: "30px",
    boxShadow: "0 12px 30px rgba(0,0,0,0.06)",
  },
  smallLabel: {
    textTransform: "uppercase",
    letterSpacing: "1px",
    fontSize: "12px",
    color: "#666",
    marginBottom: "10px",
  },
  resultTitle: {
    fontSize: "34px",
    margin: "0 0 16px 0",
  },
  resultText: {
    fontSize: "16px",
    lineHeight: 1.7,
    color: "#444",
    margin: 0,
  },
  placeholderCard: {
    width: "100%",
    maxWidth: "420px",
    borderRadius: "28px",
    padding: "30px",
    background: "rgba(255,255,255,0.7)",
    border: "1px dashed #ccc",
  },
  placeholderText: {
    color: "#666",
    lineHeight: 1.6,
    margin: 0,
  },
};

export default Quiz;