import { useState, useContext } from "react";
import { redirect, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { mockUsers } from "../data/mockData";


const LoginPage =() => {
    const {login} = useContext(AuthContext);
    const navigate = useNavigate();

    const [isRegister, setIsRegister] = useState(false);
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("customer");
    const [error, setError] = useState("");

    const redirectByRole = (userRole) => {
        if (userRole === "customer") {
            navigate("/customers/orders");

        } else if (userRole === "staff") {
            navigate("/staff/orders");
        } else if(userRole === "driver") {
            navigate("/driver/deliveries");

        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setError("");


        if (!email.trim() || !password.trim()) {
            setError("please fill in the email and password");
            return;
        } 
         if (isRegister && !fullName.trim()) {
            setError("please enter the full name");
            return;
        } 

         if (password.length <6) {
            setError("password must be at least 6 characters");
            return;
        } 

         if (isRegister) {
            const existing = mockUsers.find((u) => u.email === email.trim());
            if (existing) {
            setError("An account with this email alreaady exist");
            return;
            }
             const newUser = {
            id: Date.now(),
            fullName: fullName.trim(),
            email: email.trim(),
            role,


        };
        login(newUser);
        redirectByRole(role);
        } else {
            const foundUser = mockUsers.find(
                (u) => u.email === email.trim() && u.password === password
            );

            if(!foundUser) {
                setError("invalid email or password");
                return;
            }

            login(foundUser);
            redirectByRole(foundUser.role);



        };
        
       



   

};

return (

     <div className="auth-container">
      <div className="auth-card">
        <div className="auth-tabs">
          <button
            type="button"
            className={!isRegister ? "active" : ""}
            onClick={() => {
              setIsRegister(false);
              setError("");
            }}
          >
            Sign In
          </button>
          <button
            type="button"
            className={isRegister ? "active" : ""}
            onClick={() => {
              setIsRegister(true);
              setError("");
            }}
          >
            Create Account
          </button>
        </div>

        <h2>{isRegister ? "Create Account" : "Sign In"}</h2>

        <form onSubmit={handleSubmit}>
          {isRegister && (
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Mohammad Turani"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            </div>
          )}

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {isRegister && (
            <div className="form-group">
              <label>Role</label>
              <select value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="customer">Customer</option>
                <option value="staff">Business Staff</option>
                <option value="driver">Delivery Personnel</option>
              </select>
            </div>
          )}

          {error && <p className="error-banner">{error}</p>}

          <button type="submit" className="btn-primary">
            {isRegister ? "Create Account" : "Sign In"}
          </button>
        </form>
      </div>
    </div>
);



};

export default LoginPage;