import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Home from "./pages/Home";
import Quiz from "./pages/Quiz";
import Share from "./pages/Share";
import Explore from "./pages/Explore";
import Navbar from "./components/Navbar";

function App() {
  const [posts, setPosts] = useState([
    {
      id: 1,
      song: "Cruel Summer",
      artist: "Taylor Swift",
      vibe: "Pop Party 🎉",
      note: "This song always gives me summer energy.",
      comments: ["Love this one!", "So catchy."],
    },
    {
      id: 2,
      song: "The Night We Met",
      artist: "Lord Huron",
      vibe: "Sad Vibes 💔",
      note: "It feels nostalgic and emotional.",
      comments: ["This hurts in a good way.", "Late night favorite."],
    },
  ]);

  function addPost(newPost) {
    const postWithId = {
      ...newPost,
      id: Date.now(),
      comments: [],
    };

    setPosts([postWithId, ...posts]);
  }

  function addComment(postId, text) {
    setPosts(
      posts.map((post) => {
        if (post.id === postId) {
          return {
            ...post,
            comments: [...post.comments, text],
          };
        }
        return post;
      })
    );
  }

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/share" element={<Share addPost={addPost} />} />
        <Route
          path="/explore"
          element={<Explore posts={posts} addComment={addComment} />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;