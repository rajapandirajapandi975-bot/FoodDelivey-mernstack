import { Navigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

function commonDashboard() {
    const token = localStorage.getItem("adminToken") ||
                  localStorage.getItem("customerToken") ||
                  localStorage.getItem("restaurantToken");

    if (!token) {
        return <Navigate to="/login" />;
    }

    try {
        const decoded = jwtDecode(token);
        if (decoded.role === "admin") {
            return <Navigate to="/admin/dashboard" />;
        }
        else if (decoded.role === "customer") {
            return <Navigate to="/" />;
        }
        else if (decoded.role === "restaurant") {
            return <Navigate to="/dashboard" />;
        }
        else {
            return <Navigate to="/login" />;
        }

    } catch (error) {
        return <Navigate to="/login" />;
    }
}

export default commonDashboard;