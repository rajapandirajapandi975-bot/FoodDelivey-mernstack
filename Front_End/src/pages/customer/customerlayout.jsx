import { Link, Outlet } from "react-router-dom";

function Customerlayout() {
    return ( 
        <>
        <h1>Customer Panel</h1>
        <nav>
            <Link to="/customer/customerdashboard">Dashboard</Link>
            <Link to="/customer/cart"> Cart </Link>
            <Link to="/customer/checkout"> Checkout </Link>
            <Link to="/customer/customMeal"> CustomMeal </Link>
            <Link to="/customer/foodDetails"> FoodDetails </Link>
            <Link to="/customer/flashDeals"> FlashDeals </Link>
            <Link to="/customer/myOrders"> MyOrders </Link>
            <Link to="/customer/preferences"> Preferences </Link>
            <Link to="/customer/profile"> Profile </Link>
            <Link to="/customer/restaurantDetails"> RestaurantDetails </Link>
            <Link to="/customer/restaurants"> Restaurants </Link>
            
        </nav>
        <Outlet />
        </>
     );
}

export default Customerlayout;