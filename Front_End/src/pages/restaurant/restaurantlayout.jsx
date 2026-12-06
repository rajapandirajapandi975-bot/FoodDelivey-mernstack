import { Link, Outlet } from "react-router-dom";

function Restaurantlayout() {
    return ( 
        <>
        <h1>Restaurant Layout</h1>

        <nav>
            <Link to="/restaurant/restaurantDashboard">Dashboard</Link>
            <Link to="/restaurant/addFood">Add Food</Link>
            <Link to="/restaurant/customRequests">Custom Request</Link>
            <Link to="/restaurant/kitchenCapacity">Kitchen Capacity</Link>
            <Link to="/restaurant/manageFood">Manage Food</Link>
            <Link to="/restaurant/manageOrders">Manage Orders</Link>
            <Link to="/restaurant/restaurantProfile">Profile</Link>
            <Link to="/restaurant/reviews">Reviews</Link>
        </nav>
        <Outlet />

        </>
     );
}
export default Restaurantlayout;