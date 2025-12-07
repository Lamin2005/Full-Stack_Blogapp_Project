import { set } from "date-fns";
import { useEffect } from "react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function PostForm({ control }) {
  let [title, setTitle] = useState("");
  let [image, setImage] = useState("");
  let [content, setContent] = useState("");
  const navigate = useNavigate();
  const { postId } = useParams();
  let [editMode, setEditMode] = useState(control === "edit" ? true : false);

  const formHandler = async (e) => {
    e.preventDefault();
    const postData = { title, image, content };
    const url =
      control === "create"
        ? `${import.meta.env.VITE_URL}/upload`
        : `${import.meta.env.VITE_URL}/post-edit/${postId}`;
    const method = control === "create" ? "POST" : "PATCH";
    try {
      const response = await fetch(url, {
        method: method,
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(postData),
      });
      if (response.ok) {
        const data = await response.json();
        setTitle("");
        setImage("");
        setContent("");
        if (control === "edit") {
          setEditMode(false);
          alert("Post updated successfully!");
        } else {
          alert("Post created successfully!");
        }
        navigate("/");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  useEffect(() => {
    const fetchPostData = async () => {
      if (editMode) {
        const response = await fetch(
          `${import.meta.env.VITE_URL}/post-edit/${postId}`,
          {
            method: "GET",
            credentials: "include",
          }
        );

        if (response.ok) {
          const data = await response.json();
          setTitle(data.result.title);
          setImage(data.result.image);
          setContent(data.result.content);
        }
      }
    };

    fetchPostData();
  }, [editMode, postId]);

  return (
    <div className="form-container">
      <h2>{control === "create" ? "Create Your Post" : "Edit Your Post"}</h2>
     
        <form onSubmit={formHandler}>
          <div className="form-group">
            <label htmlFor="title">Title</label>
            <input
              type="text"
              id="title"
              name="title"
              placeholder="Your Post Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="images">Image</label>
            <input
              type="text"
              id="image"
              name="image"
              placeholder="Enter Your Image Url"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="content">Content</label>
            <textarea
              id="content"
              name="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Your Post Content"
              required
            />
          </div>

          <button type="submit" className="btn submit-btn">
            {control === "create" ? "Create" : "Update"}
          </button>
        </form>
      
    </div>
  );
}

export default PostForm;
