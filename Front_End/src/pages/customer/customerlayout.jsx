import { Link, Outlet } from "react-router-dom";

function Customerlayout() {

    return (
        <div className="min-h-screen bg-gray-100">
            <header className="bg-orange-500 text-white p-5 flex justify-between">
                <h1 className="text-2xl font-bold">FOODLY</h1>
                <h2 className="font-semibold">Customer Panel</h2>
            </header>
            <nav className="bg-gray-800 p-4">
                <div className="flex flex-wrap gap-3 justify-center">
                    <Link to="/customer/customerDashboard" className="text-white p-2 hover:bg-orange-500 rounded">Dashboard</Link>
                    <Link to="/customer/cart" className="text-white p-2 hover:bg-orange-500 rounded">Cart</Link>
                    <Link to="/customer/checkout" className="text-white p-2 hover:bg-orange-500 rounded">Checkout</Link>
                    <Link to="/customer/customMeal" className="text-white p-2 hover:bg-orange-500 rounded">Custom Meal</Link>
                    <Link to="/customer/foodDetails" className="text-white p-2 hover:bg-orange-500 rounded">Food Details</Link>
                    <Link to="/customer/flashDeals" className="text-white p-2 hover:bg-orange-500 rounded">Flash Deals</Link>
                    <Link to="/customer/myOrders" className="text-white p-2 hover:bg-orange-500 rounded">My Orders</Link>
                    <Link to="/customer/preferences" className="text-white p-2 hover:bg-orange-500 rounded">Preferences</Link>
                    <Link to="/customer/profile" className="text-white p-2 hover:bg-orange-500 rounded">Profile</Link>
                    <Link to="/customer/restaurantDetails" className="text-white p-2 hover:bg-orange-500 rounded">Restaurant Details</Link>
                    <Link to="/customer/restaurants" className="text-white p-2 hover:bg-orange-500 rounded">Restaurants</Link>
                </div>
            </nav>
            <main className="p-6">
                <div className="bg-white p-6 rounded-lg shadow">
                    <Outlet />
                </div>
            </main>

            <footer className="bg-gray-800 text-white text-center p-4">
                © 2026 Foodly. All rights reserved.
            </footer>
        </div>
    );
}

export default Customerlayout;