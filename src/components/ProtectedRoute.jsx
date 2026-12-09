import {Children, useContext} from "react";
import { Navigate } from "react-router-dom";
import { AuthProvider } from "../context/AuthContext";

const ProtectedRoute = ({allowedRoles, Children}) => {
    const {user} = useContext(AuthContext);


    if (!user) {
        return <Navigate to="/login" replace></Navigate>;
    }

    if(allowedRoles && !allowedRoles.includes(user.role)) {
        return <Navigate to="/login" replace></Navigate>;

    }

    return Children


}; export default ProtectedRoute;