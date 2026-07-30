import React, { useState } from "react";
import { useAuth } from "../Auth/AuthContext";
import Header from "../Header/Header";
import Nav from "../Nav/Nav";
import Footer from "../Footer/Footer";
import "./Login.css";

function Login() {
    const [userData, setUserData] = useState({
        username: '',
        password: ''
    })

    const {login} = useAuth()

    const onSubmit = (e) => {
        e.preventDefault();
        login(userData.username);
    }

    return (
        <div className='app'>
            <Header />
            <Nav />
            <main>
                <form className='login-form' onSubmit={onSubmit}>
                    <input placeholder='Username' value={userData.username} onChange={e => setUserData({...userData, username: e.target.value})} required />
                    <input type='password' placeholder='Password' value={userData.password} onChange={e => setUserData({...userData, password: e.target.value})} required />
                    <button type='submit'>Log in</button>
                </form>
            </main>
            <Footer />
        </div>
    )
}

export default Login