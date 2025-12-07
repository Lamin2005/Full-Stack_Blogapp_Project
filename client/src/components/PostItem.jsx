import { Link } from "react-router-dom";
import { formatISO9075 } from "date-fns";
import { useContext } from "react";
import { UserContext } from "../context/UserContext.jsx";

function PostItem({ post }) {
  
  const { _id, title, content, image, createdAt, author } = post;
  let { user } = useContext(UserContext) || null;

  return (
    <div className="post-card">
      <div className="post-content-wrapper">
        <Link to={`/posts/${_id}`} className="post-link">
          <h3 className="post-title">
            {title}{" "}
            <span style={{ color: "red" }}>
              {user && user._id === author._id && "(Me)"}
            </span>
            <span className="post-timestamp">
              {formatISO9075(new Date(createdAt))}
            </span>
          </h3>

          <p className="post-body">{content}</p>

          <img src={image} alt={title} className="post-image" />
        </Link>
      </div>
    </div>
  );
}

export default PostItem;
