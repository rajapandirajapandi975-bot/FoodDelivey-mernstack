import { useLocation, useNavigate } from "react-router-dom";

function RestaurantDetails() {

    const location = useLocation();
    const navigate = useNavigate();

    const restaurant = location.state;

    if (!restaurant) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">

                <h2 className="text-2xl font-bold text-red-500">
                    Restaurant Details Not Found
                </h2>

                <button
                    onClick={() => navigate("/customer/restaurants")}
                    className="mt-5 bg-orange-500 text-white px-6 py-3 rounded-lg"
                >
                    Back to Restaurants
                </button>

            </div>
        );
    }

    return (

        <div className="min-h-screen bg-gray-100 p-6">

            <div className="max-w-4xl mx-auto">

                <button
                    onClick={() => navigate("/customer/restaurants")}
                    className="mb-6 bg-gray-800 text-white px-5 py-2 rounded-lg hover:bg-gray-700"
                >
                    ← Back to Restaurants
                </button>

                <div className="bg-white rounded-2xl shadow-xl overflow-hidden">

                    <div className="bg-gradient-to-r from-orange-400 to-orange-600 p-12 text-center">

                        <h1 className="text-4xl font-extrabold text-white">
                            {restaurant.restaurantName}
                        </h1>

                        <p className="text-orange-100 mt-3 text-lg">
                            Welcome to {restaurant.restaurantName}
                        </p>

                    </div>

                    <div className="p-8">

                        <h2 className="text-2xl font-bold text-gray-800 mb-6">
                            Restaurant Information
                        </h2>

                        <div className="space-y-5">

                            <div className="border-b pb-4">
                                <p className="text-gray-500 text-sm">
                                    Restaurant Name
                                </p>

                                <p className="text-lg font-semibold text-gray-800">
                                    {restaurant.restaurantName}
                                </p>
                            </div>

                            <div className="border-b pb-4">
                                <p className="text-gray-500 text-sm">
                                    Owner Name
                                </p>

                                <p className="text-lg font-semibold text-gray-800">
                                    {restaurant.ownerName}
                                </p>
                            </div>

                            <div className="border-b pb-4">
                                <p className="text-gray-500 text-sm">
                                    Email Address
                                </p>

                                <p className="text-lg font-semibold text-gray-800">
                                    {restaurant.email}
                                </p>
                            </div>

                            <div className="border-b pb-4">
                                <p className="text-gray-500 text-sm">
                                    Phone Number
                                </p>

                                <p className="text-lg font-semibold text-gray-800">
                                    {restaurant.phone}
                                </p>
                            </div>

                            <div className="border-b pb-4">
                                <p className="text-gray-500 text-sm">
                                    Restaurant Address
                                </p>

                                <p className="text-lg font-semibold text-gray-800">
                                    {restaurant.address}
                                </p>
                            </div>

                        </div>

                        <button
                            onClick={() => navigate("/customer/restaurants")}
                            className="w-full mt-8 bg-orange-500 text-white py-3 rounded-lg font-bold hover:bg-orange-600 transition duration-300"
                        >
                            Explore More Restaurants
                        </button>

                    </div>

                </div>

            </div>

        </div>

    );
}

export default RestaurantDetails;