import { useState } from "react";

function Explore({ posts, addComment }) {
  return (
    <div style={styles.page}>
      <h1 style={styles.title}>Explore Music</h1>
      <p style={styles.subtitle}>
        See what other people are listening to and how they describe their music taste.
      </p>

      <div style={styles.grid}>
        {posts.map((post) => (
          <PostCard key={post.id} post={post} addComment={addComment} />
        ))}
      </div>
    </div>
  );
}

function PostCard({ post, addComment }) {
  const [input, setInput] = useState("");

  function handleComment() {
    if (!input.trim()) return;

    addComment(post.id, input);
    setInput("");
  }

  return (
    <div style={styles.card}>
      <h2 style={styles.song}>{post.song}</h2>
      <p style={styles.artist}>by {post.artist}</p>

      <div style={styles.tag}>{post.vibe}</div>

      <p style={styles.note}>{post.note}</p>

      <div style={styles.commentBox}>
        <p style={styles.commentTitle}>Comments</p>

        {post.comments.length > 0 ? (
          post.comments.map((comment, index) => (
            <p key={index} style={styles.comment}>
              - {comment}
            </p>
          ))
        ) : (
          <p style={styles.comment}>No comments yet.</p>
        )}

        <div style={styles.inputRow}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Add a comment..."
            style={styles.input}
          />
          <button onClick={handleComment} style={styles.btn}>
            Post
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    padding: "40px",
    background: "#faf7f2",
    minHeight: "100vh",
  },
  title: {
    fontSize: "36px",
    marginBottom: "10px",
  },
  subtitle: {
    fontSize: "16px",
    color: "#555",
    marginBottom: "30px",
    maxWidth: "700px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "20px",
  },
  card: {
    background: "white",
    borderRadius: "20px",
    padding: "22px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.06)",
  },
  song: {
    margin: "0 0 6px 0",
    fontSize: "24px",
  },
  artist: {
    margin: "0 0 14px 0",
    color: "#666",
  },
  tag: {
    display: "inline-block",
    padding: "8px 14px",
    borderRadius: "999px",
    background: "#f0e8ff",
    marginBottom: "16px",
    fontSize: "14px",
  },
  note: {
    lineHeight: 1.6,
    marginBottom: "18px",
  },
  commentBox: {
    background: "#f7f7f7",
    borderRadius: "14px",
    padding: "14px",
  },
  commentTitle: {
    fontWeight: "bold",
    marginBottom: "10px",
  },
  comment: {
    margin: "6px 0",
    color: "#444",
  },
  inputRow: {
    display: "flex",
    gap: "8px",
    marginTop: "12px",
  },
  input: {
    flex: 1,
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "14px",
  },
  btn: {
    padding: "10px 14px",
    borderRadius: "8px",
    border: "none",
    background: "#111",
    color: "white",
    cursor: "pointer",
    fontSize: "14px",
  },
};

export default Explore;