import { createContext} from "react";
import { useContext } from "react";
import { useState } from "react";


const AuthContext = createContext(null);

function AuthProvider({children}) {
    const [user, setUser] = useState(() => {
        try { 
            const saved = localStorage.getItem("user");
            return saved ? JSON.parse(saved) : null;

        } catch {
            return null;
        }


    });

    function login(userData) {
        setUser(userData);
        localStorage.setItem("user", JSON.stringify(userData));
    }

    function logout() {
        setUser(null);
        localStorage.removeItem("user");

    }
return(
    <AuthContext.Provider value={{ user, login ,logout}}>
        {children}

    </AuthContext.Provider>

);
}; export default AuthProvider;