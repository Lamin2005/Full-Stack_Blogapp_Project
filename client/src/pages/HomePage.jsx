import React from "react";
import fakePost from "../utils/fakePost";
import PostItem from "../components/PostItem";
import { useState, useEffect } from "react";

function HomePage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  

  const getPosts = async () => {
    const response = await fetch(`${import.meta.env.VITE_URL}/posts`, {
      method: "GET",
      credentials: "include",
    });
    const data = await response.json();
    setPosts(data.result);
    setLoading(false);
  };

  useEffect(() => {
    getPosts();
  }, []);

  return (
    <>
      {loading && <p>Loading posts...</p>}
      {posts.length === 0 && !loading && <p>No posts available.</p>}
      {posts.length > 0 &&
        posts.map((post) => <PostItem key={post._id} post={post} />)}
    </>
  );
}

export default HomePage;
