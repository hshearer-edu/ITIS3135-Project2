import { Link } from "react-router";
import Header from "../Header/Header";
import Nav from "../Nav/Nav";
import Footer from "../Footer/Footer";
import "./Home.css";

function Home() {
  return (
    <div className="home">
      <Header />
      <Nav />
      <main>
        <div className='terminal'>
          <pre>
{`| henry@uncc:~$ ./introduction
|
| -------------------------------------------------------------------------------------------------------------------------------------
| Welcome! This is a blog site for keeping track of all my thoughts. Feel free to look around!
| 
| I've been posting nonsense since 2026
| -------------------------------------------------------------------------------------------------------------------------------------
|
| henry@uncc:~$ _`}
                    </pre>
        </div>
        <h1>Welcome to my blog!</h1>

        <h3> Go ahead and sign in, or go check out my posts!</h3>

        <div className="buttons">
          <Link to="/login">Log In</Link>
          <Link to="/blog">Posts</Link>
          <Link to="/contact">Contact me</Link>
        </div>

            <p>I'm hoping to get around to posting more regularly. Expect to see a mix of random thoughts and things I've been working on!.
            </p>

      </main>
      <Footer />
    </div>
  );
}

export default Home;