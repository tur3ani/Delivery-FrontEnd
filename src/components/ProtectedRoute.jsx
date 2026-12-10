import { useContext} from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const ProtectedRoute = ({allowedRoles, children}) => {
    const {user} = useContext(AuthContext);


    if (!user) {
        return <Navigate to="/login" replace></Navigate>;
    }

    if(allowedRoles && !allowedRoles.includes(user.role)) {
        return <Navigate to="/login" replace></Navigate>;

    }

    return children


}; export default ProtectedRoute;