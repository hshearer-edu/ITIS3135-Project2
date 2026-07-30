import { useState } from "react";
import { Link } from "react-router";
import { useAuth } from "../Auth/AuthContext";
import "./NewComment.css";

function NewComment({ postId, addComment}) {
  const [comment, setComment] = useState("");

  const {user} = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();

    addComment({
      post: postId,
      author: user.username,
      content: comment,
    });

    setComment("");
  };

  if (!user) {
    return (
      <div className="comment-box">
        <p>Please log in to leave a comment.</p>
        <Link to="/login">Login</Link>
      </div>
    );
  }

  return (
    <form className="comment-box" onSubmit={handleSubmit}>
      <textarea placeholder="Write here!" value={comment} onChange={(e) => setComment(e.target.value)} />
      <button type="submit">Comment!</button>
    </form>
  );
}

export default NewComment;