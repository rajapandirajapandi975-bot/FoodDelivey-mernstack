import { Link, Outlet } from "react-router-dom";

function Adminlayout() {
    return (
        <div>
            <h1>Admin Panel</h1>

            <nav>
                <Link to="/admin/dashboard">Dashboard </Link>
                <Link to="/admin/customerDetails">  CustomerDetails  </Link>
                <Link to="/admin/settings">   Settings </Link>
                <Link to="/admin/foodDetails">   FoodDetails  </Link>
                <Link to="/admin/orderDetails">   OrderDetails </Link>
                <Link to="/admin/restaurantDetails">   RestaurantDetails </Link>
                <Link to="/admin/reviews">   Reviews</Link>
            
            </nav>

            <Outlet />
        </div>
    );
}

export default Adminlayout;