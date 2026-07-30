import posts from "../Post/postData";
import Post from "../Post/Post";
import "./Wrapper.css";

function Wrapper() {
  return (
    <div className="wrapper">
      {posts.map((post) => (
        <Post key={post.id} {...post} />
      ))}
    </div>
  );
}

export default Wrapper;