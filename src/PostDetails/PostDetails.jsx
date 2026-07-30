import { useParams } from "react-router";
import Header from "../Header/Header";
import Nav from "../Nav/Nav";
import Footer from "../Footer/Footer";
import posts from "../Post/postData";
import Post from "../Post/Post";
import "./PostDetails.css";

function PostDetails() {
    const { postID } = useParams();
    const post = posts.find(post => post.id === Number(postID));
  
  return (
    <div className="app">
      <Header />
      <Nav />
      <main className="postDetails">
        <Post {...post} />
      </main>
      <Footer />
    </div>
  );
}

export default PostDetails;