
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../services/AuthContext";

function ProtectedRoute() {
    const { token } = useAuth();

    return token ? <Outlet /> : <Navigate to="/admin/login" />;
}

export default ProtectedRoute;
