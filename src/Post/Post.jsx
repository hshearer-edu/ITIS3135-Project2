import { Link } from "react-router";
import { useState } from "react";
import NewComment from "../NewComment/NewComment";
import Comments from "../Comments/Comments";
import commentData from "../Comments/commentData";
import "./Post.css";

function Post({ id, title, content, author, date }) {
  const initialComments = commentData.filter((c) => c.post === id);
  const [comments, setComments] = useState(initialComments);

  function addComment(newComment) {
    setComments((prev) => [...prev, newComment]);
  }

  return (
    <article className="post">
      <h1><Link to={`/posts/${id}`}>{title}</Link></h1>
      <p>{author} - {date}</p>
      <p>{content}</p>
      <NewComment postId={id} addComment={addComment} />
      <Comments comments={comments} />
    </article>
  );
}

export default Post;