import commentData from "./commentData";
import "./Comments.css";

function Comments({ comments }) {
  if (comments.length === 0) {
    return <p className="no-comments">No comments yet. Be the first to comment!</p>;
  }

  return (
    <div className="comments">
      {comments.map((comment) => (
        <div key={comment.id} className="comment">
          <h5>{comment.author}</h5>
          <p>{comment.content}</p>
        </div>
      ))}
    </div>
  );
}

export default Comments;