import { Link, Outlet, Navigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import { useEffect, useRef, useState } from "react";

function Adminlayout() {
    const [authorized, setAuthorized] = useState(null);
    const [redirect, setRedirect] = useState("/login");
    const alertShown = useRef(false);
    useEffect(() => {
        const customerToken = localStorage.getItem("customerToken");
        const restaurantToken = localStorage.getItem("restaurantToken");
        const adminToken = localStorage.getItem("adminToken");
        let token = adminToken || customerToken || restaurantToken;
        if (!token) {
            setAuthorized(false);
            setRedirect("/login");
            return;
        }
        try {
            const decoded = jwtDecode(token);
            if (!decoded.exp || decoded.exp * 1000 < Date.now()) {
                setAuthorized(false);
                setRedirect(
                    decoded.role === "restaurant" ? "/restaurantlogin" : "/login"
                );
                if (!alertShown.current) {
                    alertShown.current = true;
                    alert("Session expired! Please login again.");
                }
                return;
            }
            if (decoded.role === "admin") {
                setAuthorized(true);
            } else {
                setAuthorized(false);

                if (decoded.role === "restaurant") {
                    setRedirect("/restaurantlogin");
                } else {
                    setRedirect("/login");
                }
                if (!alertShown.current) {
                    alertShown.current = true;
                    alert("Access Denied! Only Admin can access this dashboard.");
                }
            }
        } catch (error) {
            setAuthorized(false);
            setRedirect("/login");
            if (!alertShown.current) {
                alertShown.current = true;
                alert("Invalid token! Please login again.");
            }
        }
    }, []);
    if (authorized === null) {
        return <h3>Checking authorization...</h3>;
    }
    if (!authorized) {
        return <Navigate to={redirect} replace />;
    }
    return (
        <div>
            <h1>Admin Panel</h1>
            <nav>
                <Link to="/admin/dashboard">Dashboard</Link>
                <Link to="/admin/customerDetails">CustomerDetails</Link>
                <Link to="/admin/settings">Settings</Link>
                <Link to="/admin/foodDetails">FoodDetails</Link>
                <Link to="/admin/orderDetails">OrderDetails</Link>
                <Link to="/admin/restaurantDetails">RestaurantDetails</Link>
                <Link to="/admin/reviews">Reviews</Link>
            </nav>
            <Outlet />
        </div>
    );
}

export default Adminlayout;