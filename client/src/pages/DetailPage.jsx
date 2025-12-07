import { formatISO9075 } from "date-fns";
import { useState, useEffect, useContext } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { UserContext } from "../context/UserContext.jsx";

function DetailPage() {
  let { postId } = useParams();
  let [post, setPost] = useState(null);
  let [loading, setLoading] = useState(true);
  let { _id, title, content, image, createdAt, author } = post || {};
  let { user } = useContext(UserContext) || {};
  const navigate = useNavigate();

  const getPost = async () => {
    const response = await fetch(
      `${import.meta.env.VITE_URL}/posts/${postId}`,
      {
        method: "GET",
        credentials: "include",
      }
    );
    const data = await response.json();
    setPost(data.result);
    setLoading(false);
  };

  useEffect(() => {
    getPost();
  }, []);

  const deletePost = async () => {
    const response = await fetch(
      `${import.meta.env.VITE_URL}/post-delete/${postId}`,
      {
        method: "DELETE",
        credentials: "include",
      }
    );
    if (response.ok) {
      alert("Post deleted successfully!");
      navigate("/");
    } else {
      console.error("Failed to delete post");
    }
  };

  return (
    <div className="post-card">
      {loading && (
        <div className="post-content-wrapper">
          {" "}
          <p style={{ color: "black" }}>Loading posts...</p>{" "}
        </div>
      )}
      {post && (
        <div className="post-content-wrapper">
          <h3 className="post-title">
            {title}
            <span className="post-timestamp">
              {formatISO9075(new Date(createdAt))}
            </span>
          </h3>

          <p className="post-body">{content}</p>

          <img src={image} alt={title} className="post-image" />

          <div className="buttons">
            <Link className="post-link" to={"/"}>
              <button
                style={{
                  marginTop: "1rem",
                  cursor: "pointer",
                  padding: "0.5rem 1rem",
                }}
              >
                Back
              </button>
            </Link>
            {user && user._id === author._id && (
              <div className="controls_buttons">
                <Link className="post-link" to={`/post-edit/${_id}`}>
                  <button
                    style={{
                      marginRight: "1rem",
                      padding: "0.5rem 1rem",
                      cursor: "pointer",
                    }}
                  >
                    Edit
                  </button>
                </Link>

                <button
                  style={{ padding: "0.5rem 1rem", cursor: "pointer" }}
                  onClick={deletePost}
                >
                  Delete
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default DetailPage;
