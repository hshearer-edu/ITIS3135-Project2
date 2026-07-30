import Header from "../Header/Header";
import Nav from "../Nav/Nav";
import Footer from "../Footer/Footer";
import "./Contact.css";

function Contact() {
  return (
    <div className="app">
      <Header />
      <Nav />
      <main className="contact">
        <h1>Contact</h1>
        <h4>Feel free to get in touch if you have any questions or suggestions, or just to talk!</h4>
        <form>
            <input type="text" placeholder="Name" />
            <input type="email" placeholder="Email" />
            <textarea placeholder="Message" />
            <button type="submit">Send</button>
        </form>
      </main>
      <Footer />
    </div>
  );
}

export default Contact;