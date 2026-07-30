import Header from "../Header/Header";
import Nav from "../Nav/Nav";
import Wrapper from "../Wrapper/Wrapper";
import Footer from "../Footer/Footer";
import "./Blog.css";

function Blog() {
  return (
    <div className="blog">
      <Header />
      <Nav />
      <main>
        <Wrapper />
      </main>
      <Footer />
    </div>
  );
}

export default Blog;