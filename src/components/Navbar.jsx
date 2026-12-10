import { useContext } from "react";
import {Link, useNavigate} from "react-router-dom";
import {AuthContext} from "../context/AuthContext"


const NavBar = () => {
    const {user, logout} = useContext(AuthContext);
    const navigate = useNavigate();

    if(!user) {
        return null;
    }


    const handleLogout = () => {
        logout();
        navigate("/login");



    }

    return (
        <nav className="navbar">
      <div className="nav-left">
        <span className="nav-brand">SwiftTrack OMS</span>

        {user.role === "customer" && (
          <div className="nav-links">
            <Link to="/customer/orders">My Orders & Tracking</Link>
            <Link to="/customer/new-order">Place New Order</Link>
          </div>
        )}

        {user.role === "staff" && (
          <div className="nav-links">
            <Link to="/staff/orders">Orders & Create</Link>
            <Link to="/staff/customers">Customers & Reports</Link>
          </div>
        )}

        {user.role === "driver" && (
          <div className="nav-links">
            <Link to="/driver/deliveries">My Assigned Deliveries</Link>
          </div>
        )}
      </div>

      <div className="nav-right">
        <span className="role-badge">{user.role}</span>
        <span>{user.fullName}</span>
        <button onClick={handleLogout} className="btn-outline">
          Logout
        </button>
      </div>
    </nav>

    )

    


};

export default NavBar;