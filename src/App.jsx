import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./Home/Home";
import Contact from "./Contact/Contact";
import Blog from "./Blog/Blog";
import PostDetails from "./PostDetails/PostDetails";
import Login from "./Login/Login";
import { AuthProvider } from "./Auth/AuthProvider";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/posts/:postID" element={<PostDetails />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>

  );
}

export default App;