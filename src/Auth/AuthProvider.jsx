import { useNavigate } from "react-router";
import React, { useState } from "react";
import AuthContext from "./AuthContext";

export const AuthProvider = ({children}) => {
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    const login = (username) => {
        setUser({username});
        navigate("/blog");
    }

    const logout = () => {
        setUser(null);
    }

    return <AuthContext.Provider value={{user, login, logout}}>{children}</AuthContext.Provider>
}